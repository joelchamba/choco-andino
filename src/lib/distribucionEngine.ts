// src/lib/distribucionEngine.ts
// Motor de distribución potencial bioclimática basado en relieve real (NASA SRTM 90m)
// y gradientes ecológicos de la Reserva de Biosfera del Chocó Andino (Pichincha, Ecuador).

import * as turf from '@turf/turf';
import relieveData from '../data/chocoAndinoRelieve.json';
import type {
  DistribucionPotencialData,
  RegistroPresencia,
  ZonaIdoneidad,
} from '../data/distribucionPotencial';

interface RelievePoint {
  lat: number;
  lng: number;
  elev: number;
}

export interface EspecieGeoInput {
  nombre: string;
  nombreCientifico: string;
  categoria?: string;
  rangoAltitudinal?: string;
  rangoOptimo?: string;
  habitat?: string;
  distribucionGeografica?: string;
  comportamientoHabitos?: string;
  condicionesCrecimiento?: string;
}

const RELIEVE_POINTS: RelievePoint[] = (relieveData as any).points || [];

// Precalcular índice de relieve local (pendiente/cañón) por coordenada
const ELEV_MAP = new Map<string, number>();
for (const p of RELIEVE_POINTS) {
  ELEV_MAP.set(`${p.lat.toFixed(3)},${p.lng.toFixed(3)}`, p.elev);
}

function getLocalRelief(lat: number, lng: number, elev: number): number {
  const step = 0.025;
  const neighbors = [
    ELEV_MAP.get(`${(lat + step).toFixed(3)},${lng.toFixed(3)}`),
    ELEV_MAP.get(`${(lat - step).toFixed(3)},${lng.toFixed(3)}`),
    ELEV_MAP.get(`${lat.toFixed(3)},${(lng + step).toFixed(3)}`),
    ELEV_MAP.get(`${lat.toFixed(3)},${(lng - step).toFixed(3)}`),
  ].filter((v): v is number => typeof v === 'number');

  if (neighbors.length === 0) return 0;
  let maxDiff = 0;
  for (const n of neighbors) {
    const diff = Math.abs(elev - n);
    if (diff > maxDiff) maxDiff = diff;
  }
  return maxDiff;
}

/**
 * Extrae rangos altitudinales (mínimo, máximo y óptimo) de texto libre en español.
 */
export function parseAltitudinalRange(
  rangoText?: string,
  rangoOptimoText?: string
): {
  altMin: number;
  altMax: number;
  altOptMin: number;
  altOptMax: number;
  hasExplicitAlt: boolean;
} {
  const extractNums = (txt?: string): number[] => {
    if (!txt) return [];
    // Normalizar separadores de miles: 1.400 -> 1400, 2,200 -> 2200
    const normalized = txt.replace(/(\d)[.,](\d{3})\b/g, '$1$2');
    const matches = normalized.match(/\b\d{3,4}\b/g);
    if (!matches) return [];
    return matches
      .map((m) => parseInt(m, 10))
      .filter((n) => !isNaN(n) && n >= 100 && n <= 5500);
  };

  const mainNums = extractNums(rangoText);
  const optNums = extractNums(rangoOptimoText);

  if (mainNums.length === 0 && optNums.length === 0) {
    return {
      altMin: 1000,
      altMax: 2200,
      altOptMin: 1200,
      altOptMax: 2000,
      hasExplicitAlt: false,
    };
  }

  let altMin: number;
  let altMax: number;
  let altOptMin: number;
  let altOptMax: number;

  if (mainNums.length >= 4) {
    // Ej: "500 a 2.400 msnm, con mayor abundancia entre los 1.000 y 1.800 msnm"
    altMin = Math.min(mainNums[0], mainNums[1]);
    altMax = Math.max(mainNums[0], mainNums[1]);
    altOptMin = Math.max(altMin, Math.min(mainNums[2], mainNums[3]));
    altOptMax = Math.min(altMax, Math.max(mainNums[2], mainNums[3]));
  } else if (mainNums.length >= 2) {
    altMin = Math.min(mainNums[0], mainNums[1]);
    altMax = Math.max(mainNums[0], mainNums[1]);
    const span = altMax - altMin;
    altOptMin = Math.round(altMin + span * 0.18);
    altOptMax = Math.round(altMax - span * 0.18);
  } else if (mainNums.length === 1) {
    const val = mainNums[0];
    const low = (rangoText || '').toLowerCase();
    if (low.includes('hasta') || low.includes('menor')) {
      altMin = Math.max(300, val - 900);
      altMax = val;
    } else if (low.includes('desde') || low.includes('mayor') || low.includes('sobre')) {
      altMin = val;
      altMax = Math.min(3800, val + 900);
    } else {
      altMin = Math.max(300, val - 450);
      altMax = Math.min(3800, val + 450);
    }
    const span = altMax - altMin;
    altOptMin = Math.round(altMin + span * 0.2);
    altOptMax = Math.round(altMax - span * 0.2);
  } else {
    altMin = Math.min(...optNums);
    altMax = Math.max(...optNums);
    if (altMin === altMax) {
      altMin = Math.max(300, altMin - 400);
      altMax = Math.min(3800, altMax + 400);
    }
    altOptMin = altMin;
    altOptMax = altMax;
  }

  // Si se pasó un rangoOptimo explícito aparte, refinar óptimo
  if (optNums.length >= 2) {
    const oMin = Math.min(optNums[0], optNums[1]);
    const oMax = Math.max(optNums[0], optNums[1]);
    altOptMin = oMin;
    altOptMax = oMax;
    altMin = Math.min(altMin, oMin - 200);
    altMax = Math.max(altMax, oMax + 200);
  }

  return {
    altMin,
    altMax,
    altOptMin,
    altOptMax,
    hasExplicitAlt: true,
  };
}

// Sectores geográficos de referencia en el Chocó Andino para ponderación regional
const SECTORES_CHOCO: { keys: string[]; lat: number; lng: number }[] = [
  { keys: ['mindo'], lat: 0.052, lng: -78.775 },
  { keys: ['mashpi', 'pacto', 'pachijal'], lat: 0.165, lng: -78.875 },
  { keys: ['maquipucuna', 'nanegalito', 'nanegal', 'alambi'], lat: 0.115, lng: -78.645 },
  { keys: ['tandayapa', 'bellavista'], lat: -0.008, lng: -78.685 },
  { keys: ['pululahua', 'calacali', 'calacalí'], lat: 0.035, lng: -78.495 },
  { keys: ['nono', 'yanacocha'], lat: -0.095, lng: -78.585 },
  { keys: ['lloa', 'atacazo', 'pichincha'], lat: -0.175, lng: -78.605 },
  { keys: ['gualea'], lat: 0.115, lng: -78.745 },
];

function estimateClimateByElevation(altMin: number, altMax: number) {
  const meanElev = (altMin + altMax) / 2;
  // Gradiente térmico andino ecuatoriano (~27°C a 0m, -0.55°C cada 100m)
  const tempMean = 27 - 0.0055 * meanElev;
  const tempLow = Math.max(4, Math.round(tempMean - 3));
  const tempHigh = Math.min(28, Math.round(tempMean + 3));

  let precip = '2.200 - 3.600 mm';
  if (meanElev < 1100) precip = '2.800 - 4.400 mm';
  else if (meanElev > 2500) precip = '1.500 - 2.600 mm';

  return {
    temperaturaMedia: `${tempLow} - ${tempHigh} °C`,
    precipitacionAnual: precip,
  };
}

/**
 * Genera polígonos geográficos reales (irregulares) de distribución potencial
 * usando el relieve NASA SRTM 90m del Chocó Andino y Turf.js isobands.
 */
export function generarZonasTopograficas(input: EspecieGeoInput): {
  zonas: ZonaIdoneidad[];
  centroMapa: [number, number];
  zoomInicial: number;
  rangoOptimoCalculado: string;
  precipitacionEstimada: string;
  temperaturaEstimada: string;
  datosInsuficientes: boolean;
} {
  const { altMin, altMax, altOptMin, altOptMax, hasExplicitAlt } = parseAltitudinalRange(
    input.rangoAltitudinal,
    input.rangoOptimo
  );

  const textoEco = [
    input.habitat || '',
    input.distribucionGeografica || '',
    input.comportamientoHabitos || '',
    input.condicionesCrecimiento || '',
    input.categoria || '',
  ]
    .join(' ')
    .toLowerCase();

  const hasHabitatInfo = (input.habitat || '').trim().length >= 5;
  const datosInsuficientes = !hasExplicitAlt && !hasHabitatInfo;

  const esRipario =
    textoEco.includes('ripario') ||
    textoEco.includes('quebrada') ||
    textoEco.includes('río') ||
    textoEco.includes('rio') ||
    textoEco.includes('riachuelo') ||
    textoEco.includes('arroyo') ||
    textoEco.includes('cascada') ||
    textoEco.includes('anfibios') ||
    textoEco.includes('humedal');

  const toleraSeco =
    textoEco.includes('seco') ||
    textoEco.includes('interandino') ||
    textoEco.includes('matorral') ||
    textoEco.includes('urbano');

  const sectoresMencionados = SECTORES_CHOCO.filter((s) =>
    s.keys.some((k) => textoEco.includes(k))
  );

  const features = RELIEVE_POINTS.map((p) => {
    const elev = p.elev;

    // 1. Idoneidad altitudinal continua
    let sAlt = 0.05;
    if (elev >= altOptMin && elev <= altOptMax) {
      sAlt = 1.0;
    } else if (elev >= altMin && elev < altOptMin) {
      const denom = Math.max(1, altOptMin - altMin);
      sAlt = 0.58 + 0.34 * ((elev - altMin) / denom);
    } else if (elev > altOptMax && elev <= altMax) {
      const denom = Math.max(1, altMax - altOptMax);
      sAlt = 0.58 + 0.34 * ((altMax - elev) / denom);
    } else if (elev >= altMin - 350 && elev < altMin) {
      sAlt = 0.24 + 0.32 * ((elev - (altMin - 350)) / 350);
    } else if (elev > altMax && elev <= altMax + 350) {
      sAlt = 0.24 + 0.32 * ((altMax + 350 - elev) / 350);
    }

    // 2. Factor bioclimático de vertiente húmeda vs. sombra de lluvia interandina
    let sEco = 1.0;
    if (!toleraSeco) {
      if (p.lng > -78.50 && elev < 2700) {
        sEco = 0.42; // Valle interandino seco (Pomasqui / San Antonio / Quito)
      } else if (p.lng > -78.53 && elev < 2500) {
        sEco = 0.72; // Zona de transición hacia la cresta oriental
      }
    }

    // 3. Relieve local para especies riparias / de cañones
    if (esRipario) {
      const relief = getLocalRelief(p.lat, p.lng, elev);
      if (relief >= 180) {
        sEco *= 1.08;
      } else if (relief < 70 && elev < 1800) {
        sEco *= 0.88;
      }
    }

    // 4. Afinidad por sectores geográficos documentados en la ficha
    if (sectoresMencionados.length > 0) {
      let minDist = Infinity;
      for (const sec of sectoresMencionados) {
        const d = Math.hypot(p.lat - sec.lat, p.lng - sec.lng);
        if (d < minDist) minDist = d;
      }
      // Si está dentro de ~18 km de un sector mencionado, ligero refuerzo; si está muy lejos, leve atenuación
      if (minDist < 0.14) {
        sEco *= 1.06;
      } else if (minDist > 0.28) {
        sEco *= 0.86;
      }
    }

    const suitability = Math.max(0, Math.min(1, sAlt * sEco));
    return turf.point([p.lng, p.lat], {
      suitability: Number(suitability.toFixed(3)),
    });
  });

  const grid = turf.featureCollection(features);
  const bands = turf.isobands(grid, [0.22, 0.45, 0.70, 1.05], {
    zProperty: 'suitability',
  });

  const zonas: ZonaIdoneidad[] = [];

  const bandMeta: Record<
    string,
    {
      nivel: 'alta' | 'media' | 'baja';
      nombre: string;
      descripcion: string;
      color: string;
      opacidad: number;
      borde: string;
    }
  > = {
    '0.7-1.05': {
      nivel: 'alta',
      nombre: 'Condición Favorable (Alta Idoneidad)',
      descripcion:
        'Zonas del Chocó Andino donde el relieve real (SRTM 90m), el piso altitudinal y el gradiente húmedo de la vertiente occidental son óptimos para la especie.',
      color: '#2e7d32',
      opacidad: 0.45,
      borde: '#1b5e20',
    },
    '0.45-0.7': {
      nivel: 'media',
      nombre: 'Condición Intermedia (Zona de Transición)',
      descripcion:
        'Ecotonos altitudinales, bordes de bosque y corredores donde algunas condiciones ambientales son compatibles con la especie.',
      color: '#f59e0b',
      opacidad: 0.35,
      borde: '#b45309',
    },
    '0.22-0.45': {
      nivel: 'baja',
      nombre: 'Poco Favorable (Idoneidad Marginal)',
      descripcion:
        'Límites marginales de tolerancia altitudinal o sectores con menor compatibilidad bioclimática.',
      color: '#dc2626',
      opacidad: 0.25,
      borde: '#991b1b',
    },
  };

  let sumLat = 0;
  let sumLng = 0;
  let countPts = 0;

  for (const feat of bands.features) {
    const key = String(feat.properties?.suitability || '');
    const meta = bandMeta[key];
    if (!meta || !feat.geometry) continue;

    const polys =
      feat.geometry.type === 'MultiPolygon'
        ? feat.geometry.coordinates
        : feat.geometry.type === 'Polygon'
          ? [feat.geometry.coordinates]
          : [];

    for (const polyCoords of polys) {
      // Convertir de GeoJSON [lng, lat] a Leaflet [lat, lng] preservando anillos y huecos
      const leafletRings: [number, number][][] = polyCoords
        .map((ring) =>
          ring.map(([lng, lat]) => [Number(lat.toFixed(5)), Number(lng.toFixed(5))] as [number, number])
        )
        .filter((ring) => ring.length >= 4);

      if (leafletRings.length === 0) continue;

      if (meta.nivel === 'alta') {
        for (const [lat, lng] of leafletRings[0]) {
          sumLat += lat;
          sumLng += lng;
          countPts++;
        }
      }

      zonas.push({
        nivel: meta.nivel,
        nombre: meta.nombre,
        descripcion: meta.descripcion,
        color: meta.color,
        opacidad: meta.opacidad,
        borde: meta.borde,
        coordenadas: leafletRings,
      });
    }
  }

  const centroMapa: [number, number] =
    countPts > 0
      ? [Number((sumLat / countPts).toFixed(4)), Number((sumLng / countPts).toFixed(4))]
      : [0.065, -78.71];

  const climate = estimateClimateByElevation(altMin, altMax);

  return {
    zonas,
    centroMapa,
    zoomInicial: 10,
    rangoOptimoCalculado:
      input.rangoOptimo?.trim() ||
      input.rangoAltitudinal?.trim() ||
      `${altOptMin.toLocaleString('es-EC')} - ${altOptMax.toLocaleString('es-EC')} m s.n.m.`,
    precipitacionEstimada: climate.precipitacionAnual,
    temperaturaEstimada: climate.temperaturaMedia,
    datosInsuficientes,
  };
}

/**
 * Completa o recalcula la distribución potencial de una especie conservando
 * sus registros de presencia confirmada y metadatos existentes.
 */
export function buildOrRepairDistribucion(
  existing: Partial<DistribucionPotencialData> | undefined,
  especie: EspecieGeoInput,
  options?: { forceRecalculateZones?: boolean }
): DistribucionPotencialData {
  const hasZones = Array.isArray(existing?.zonas) && existing!.zonas.length > 0;
  const shouldGenerateZones = !hasZones || options?.forceRecalculateZones === true;

  const registrosPresencia: RegistroPresencia[] = Array.isArray(existing?.registrosPresencia)
    ? existing!.registrosPresencia
    : [];

  let zonas: ZonaIdoneidad[] = hasZones ? (existing!.zonas as ZonaIdoneidad[]) : [];
  let centroMapa: [number, number] = existing?.centroMapa || [0.065, -78.71];
  let zoomInicial = existing?.zoomInicial || 10;
  let rangoOptimo = existing?.rangoOptimo || especie.rangoAltitudinal || '1.200 - 2.200 m s.n.m.';
  let precipitacionAnual = existing?.precipitacionAnual;
  let temperaturaMedia = existing?.temperaturaMedia;
  let datosInsuficientes = false;

  if (shouldGenerateZones) {
    const gen = generarZonasTopograficas({
      ...especie,
      rangoOptimo: existing?.rangoOptimo || especie.rangoOptimo,
    });
    zonas = gen.zonas;
    datosInsuficientes = gen.datosInsuficientes;

    if (!existing?.centroMapa) {
      centroMapa =
        registrosPresencia.length > 0
          ? [registrosPresencia[0].lat, registrosPresencia[0].lng]
          : gen.centroMapa;
    }
    if (!existing?.zoomInicial) {
      zoomInicial = gen.zoomInicial;
    }
    if (!precipitacionAnual) precipitacionAnual = gen.precipitacionEstimada;
    if (!temperaturaMedia) temperaturaMedia = gen.temperaturaEstimada;
    if (!existing?.rangoOptimo) rangoOptimo = gen.rangoOptimoCalculado;
  }

  const estadoValidacion: DistribucionPotencialData['estadoValidacion'] = datosInsuficientes
    ? 'pendiente'
    : existing?.estadoValidacion || 'en_evaluacion';

  const notaBase = datosInsuficientes
    ? 'ADVERTENCIA: No existen datos altitudinales ni de hábitat suficientes para modelar con precisión esta especie. Los polígonos mostrados corresponden a una estimación preliminar genérica en espera de datos ecológicos y registros de campo.'
    : 'Estimación potencial generada mediante modelado topográfico y bioclimático sobre datos reales de elevación NASA SRTM 90m (OpenTopoData) y gradientes húmedos de la vertiente occidental del Chocó Andino, combinada con el rango altitudinal y hábitat reportados. Los marcadores GPS representan registros de presencia documentados de forma independiente.';

  return {
    disponible: true,
    estadoValidacion,
    rangoOptimo,
    ecosistemasClave:
      Array.isArray(existing?.ecosistemasClave) && existing!.ecosistemasClave.length > 0
        ? existing!.ecosistemasClave
        : [
            especie.habitat || 'Bosque Nublado del Chocó Andino',
            'Vertiente occidental de Pichincha',
          ],
    precipitacionAnual: precipitacionAnual || '2.200 - 3.600 mm',
    temperaturaMedia: temperaturaMedia || '14 - 20 °C',
    resumenDistribucion:
      existing?.resumenDistribucion ||
      especie.distribucionGeografica ||
      `Distribución potencial estimada en el gradiente altitudinal del Chocó Andino de Pichincha para ${especie.nombre} (${especie.nombreCientifico}).`,
    explicacionHabitat:
      existing?.explicacionHabitat ||
      `Asociada a ${especie.habitat || 'ecosistemas de bosque nublado montano'} en el rango ${rangoOptimo}.`,
    centroMapa,
    zoomInicial,
    zonas,
    registrosPresencia,
    notaMetodologica: existing?.notaMetodologica || notaBase,
  };
}
