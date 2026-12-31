import { getDb, hasDb } from './connection';
import { especies as especiesIniciales, type Especie, type EspecieData } from '../data/especies';
import {
  getDistribucionPorSlug,
  regenerarDistribucionConZonas,
  type DistribucionPotencialData,
} from '../data/distribucionPotencial';

export interface SpeciesInput {
  id?: string;
  slug?: string;
  nombre: string;
  nombreCientifico: string;
  categoria: 'Aves' | 'Mamíferos' | 'Anfibios' | 'Insectos' | 'Flora';
  estadoConservacion: string;
  estadoTono?: 'ok' | 'alerta' | 'riesgo' | 'neutro';
  habitat: string;
  alimentacion: string;
  imagen: string;
  altImagen?: string;
  imagenesAdicionales?: string[];
  descripcion: string;
  clasificacion?: {
    reino?: string;
    filo?: string;
    clase?: string;
    orden?: string;
    familia?: string;
    genero?: string;
  };
  caracteristicasFisicas?: string;
  tamanoPeso?: string;
  rasgosIdentificacion?: string;
  distribucionGeografica?: string;
  rangoAltitudinal?: string;
  distribucionPotencial?: DistribucionPotencialData;
  comportamientoHabitos?: string;
  reproduccionCiclo?: string;
  funcionEcologica?: string;
  importanciaChocoAndino?: string;
  amenazasPrincipales?: string;
  medidasProteccion?: string;
  familiaBotanica?: string;
  caracteristicasBotanicas?: {
    hojas?: string;
    flores?: string;
    frutosSemillas?: string;
    troncoRaices?: string;
  };
  condicionesCrecimiento?: string;
  relacionOrganismos?: string;
  datosCuriosos?: string[];
  fuentes?: { titulo: string; enlace?: string }[];
}

export function slugify(text: string): string {
  return (
    text
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'especie-' + Date.now()
  );
}

/**
 * Neon devuelve JSONB como objetos JS nativos; protege contra strings si vienen serializados.
 */
function safeJson<T>(value: any, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  return value as unknown as T;
}

export function rowToEspecie(row: any): Especie {
  const clasificacion = safeJson(row.clasificacion, {
    reino: row.categoria === 'Flora' ? 'Plantae' : 'Animalia',
    filo: row.categoria === 'Flora' ? 'Tracheophyta' : 'Chordata',
    clase: '',
    orden: '',
    familia: '',
    genero: '',
  });

  const caracteristicasBotanicas = row.caracteristicas_botanicas
    ? safeJson(row.caracteristicas_botanicas, undefined)
    : undefined;

  let distribucionPotencial: DistribucionPotencialData | undefined = undefined;
  if (row.distribucion_potencial) {
    distribucionPotencial = safeJson<DistribucionPotencialData | undefined>(
      row.distribucion_potencial,
      undefined
    );
  }
  const geoInput = {
    nombre: row.nombre,
    nombreCientifico: row.nombre_cientifico,
    categoria: row.categoria,
    rangoAltitudinal: row.rango_altitudinal,
    habitat: row.habitat,
    distribucionGeografica: row.distribucion_geografica,
  };
  if (!distribucionPotencial) {
    distribucionPotencial = getDistribucionPorSlug(row.slug || row.id, geoInput);
  } else if (!Array.isArray(distribucionPotencial.zonas) || distribucionPotencial.zonas.length === 0) {
    // Repara registros guardados sin zonas conservando sus puntos GPS y centroMapa
    distribucionPotencial = regenerarDistribucionConZonas(distribucionPotencial, geoInput, true);
  }

  const data: EspecieData & {
    imagenesAdicionales?: string[];
    createdAt?: string;
    updatedAt?: string;
  } = {
    nombre: row.nombre,
    nombreCientifico: row.nombre_cientifico,
    categoria: row.categoria,
    estadoConservacion: row.estado_conservacion,
    estadoTono: row.estado_tono || 'ok',
    habitat: row.habitat || 'Bosque Nublado del Chocó Andino',
    alimentacion: row.alimentacion || 'No especificada',
    imagen: row.imagen,
    altImagen: row.alt_imagen || row.nombre,
    imagenesAdicionales: safeJson<string[]>(row.imagenes_adicionales, []),
    descripcion: row.descripcion,
    clasificacion,
    caracteristicasFisicas: row.caracteristicas_fisicas || '',
    tamanoPeso: row.tamano_peso || '',
    rasgosIdentificacion: row.rasgos_identificacion || '',
    distribucionGeografica: row.distribucion_geografica || 'Chocó Andino de Pichincha, Ecuador',
    rangoAltitudinal: row.rango_altitudinal || '500 - 2.800 m s.n.m.',
    distribucionPotencial,
    comportamientoHabitos: row.comportamiento_habitos || '',
    reproduccionCiclo: row.reproduccion_ciclo || '',
    funcionEcologica: row.funcion_ecologica || '',
    importanciaChocoAndino: row.importancia_choco_andino || '',
    amenazasPrincipales: row.amenazas_principales || '',
    medidasProteccion: row.medidas_proteccion || '',
    familiaBotanica: row.familia_botanica || undefined,
    caracteristicasBotanicas,
    condicionesCrecimiento: row.condiciones_crecimiento || undefined,
    relacionOrganismos: row.relacion_organismos || undefined,
    datosCuriosos: safeJson<string[]>(row.datos_curiosos, []),
    fuentes: safeJson<{ titulo: string; enlace?: string }[]>(row.fuentes, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };

  return { id: row.slug || row.id, data };
}

// ---------------------------------------------------------------------------
// Fallback en memoria si la BD aún no tiene registros o no está disponible
// ---------------------------------------------------------------------------

function filterFallbackEspecies(options?: { category?: string; search?: string }): Especie[] {
  let list = [...especiesIniciales];

  if (options?.category && options.category !== 'Todas') {
    list = list.filter((e) => e.data.categoria === options.category);
  }

  if (options?.search && options.search.trim()) {
    const q = options.search.trim().toLowerCase();
    list = list.filter(
      (e) =>
        e.data.nombre.toLowerCase().includes(q) ||
        e.data.nombreCientifico.toLowerCase().includes(q) ||
        e.data.descripcion.toLowerCase().includes(q)
    );
  }

  return list;
}

// ---------------------------------------------------------------------------
// Consultas Principales
// ---------------------------------------------------------------------------

export async function getAllSpecies(options?: {
  category?: string;
  search?: string;
}): Promise<Especie[]> {
  if (!hasDb()) {
    return filterFallbackEspecies(options);
  }

  try {
    const sql = getDb();
    const hasCategory = !!(options?.category && options.category !== 'Todas');
    const hasSearch = !!(options?.search?.trim());

    let rows: any[] = [];

    if (hasCategory && hasSearch) {
      const q = `%${options!.search!.trim().toLowerCase()}%`;
      rows = await sql`
        SELECT * FROM especies
        WHERE categoria = ${options!.category}
          AND (LOWER(nombre) LIKE ${q} OR LOWER(nombre_cientifico) LIKE ${q} OR LOWER(descripcion) LIKE ${q})
        ORDER BY created_at ASC
      `;
    } else if (hasCategory) {
      rows = await sql`
        SELECT * FROM especies
        WHERE categoria = ${options!.category}
        ORDER BY created_at ASC
      `;
    } else if (hasSearch) {
      const q = `%${options!.search!.trim().toLowerCase()}%`;
      rows = await sql`
        SELECT * FROM especies
        WHERE LOWER(nombre) LIKE ${q} OR LOWER(nombre_cientifico) LIKE ${q} OR LOWER(descripcion) LIKE ${q}
        ORDER BY created_at ASC
      `;
    } else {
      rows = await sql`SELECT * FROM especies ORDER BY created_at ASC`;
    }

    if (!rows || rows.length === 0) {
      // Si la base de datos aún no tiene registros sembrados, usamos las 40 especies predeterminadas
      return filterFallbackEspecies(options);
    }

    return rows.map(rowToEspecie);
  } catch (err: any) {
    console.warn('Advertencia en getAllSpecies (usando catálogo base de respaldo):', err?.message || err);
    return filterFallbackEspecies(options);
  }
}

export async function getSpeciesBySlug(slug: string): Promise<Especie | null> {
  if (hasDb()) {
    try {
      const sql = getDb();
      const rows = await sql`
        SELECT * FROM especies WHERE slug = ${slug} OR id = ${slug} LIMIT 1
      `;
      if (rows && rows[0]) {
        return rowToEspecie(rows[0]);
      }
    } catch (err: any) {
      console.warn(`Advertencia al buscar especie por slug "${slug}":`, err?.message || err);
    }
  }

  // Búsqueda en catálogo base estático
  const match = especiesIniciales.find((e) => e.id === slug);
  if (!match) return null;
  const geoInput = {
    nombre: match.data.nombre,
    nombreCientifico: match.data.nombreCientifico,
    categoria: match.data.categoria,
    rangoAltitudinal: match.data.rangoAltitudinal,
    habitat: match.data.habitat,
    distribucionGeografica: match.data.distribucionGeografica,
  };
  if (!match.data.distribucionPotencial) {
    return {
      ...match,
      data: {
        ...match.data,
        distribucionPotencial: getDistribucionPorSlug(match.id, geoInput),
      },
    };
  }
  if (
    !Array.isArray(match.data.distribucionPotencial.zonas) ||
    match.data.distribucionPotencial.zonas.length === 0
  ) {
    return {
      ...match,
      data: {
        ...match.data,
        distribucionPotencial: regenerarDistribucionConZonas(
          match.data.distribucionPotencial,
          geoInput,
          true
        ),
      },
    };
  }
  return match;
}

export async function getSpeciesById(id: string): Promise<Especie | null> {
  return getSpeciesBySlug(id);
}

export async function getAdjacentSpecies(
  currentSlug: string
): Promise<{ prevEspecie: Especie; nextEspecie: Especie }> {
  const all = await getAllSpecies();
  if (all.length === 0) {
    throw new Error('No hay especies en el catálogo');
  }

  const idx = all.findIndex((e) => e.id === currentSlug);
  if (idx === -1) {
    return { prevEspecie: all[0], nextEspecie: all[all.length - 1] };
  }

  const prevEspecie = all[(idx - 1 + all.length) % all.length];
  const nextEspecie = all[(idx + 1) % all.length];
  return { prevEspecie, nextEspecie };
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {
    Aves: 0,
    'Mamíferos': 0,
    Anfibios: 0,
    Insectos: 0,
    Flora: 0,
    Total: 0,
  };

  if (hasDb()) {
    try {
      const sql = getDb();
      const rows = await sql`
        SELECT categoria, COUNT(*)::int AS count FROM especies GROUP BY categoria
      `;
      if (rows && rows.length > 0) {
        let total = 0;
        for (const r of rows as any[]) {
          counts[r.categoria] = r.count;
          total += r.count;
        }
        counts.Total = total;
        return counts;
      }
    } catch (err: any) {
      console.warn('Advertencia en getCategoryCounts (usando catálogo base):', err?.message || err);
    }
  }

  // Recuento desde el catálogo base
  for (const esp of especiesIniciales) {
    const cat = esp.data.categoria;
    if (counts[cat] !== undefined) counts[cat]++;
    counts.Total++;
  }
  return counts;
}

export function determineEstadoTono(
  estadoConservacion: string
): 'ok' | 'alerta' | 'riesgo' | 'neutro' {
  const s = estadoConservacion.toLowerCase();
  if (s.includes('vulnerable') || s.includes('peligro') || s.includes('(vu)') || s.includes('(en)') || s.includes('(cr)')) return 'riesgo';
  if (s.includes('casi amenazad') || s.includes('(nt)') || s.includes('alerta')) return 'alerta';
  if (s.includes('menor') || s.includes('(lc)') || s.includes('estable')) return 'ok';
  return 'neutro';
}

export async function createSpecies(input: SpeciesInput): Promise<Especie> {
  const sql = getDb();
  const slug = input.slug ? slugify(input.slug) : slugify(input.nombre);
  const id = input.id || slug;

  const existing = await sql`
    SELECT id FROM especies
    WHERE slug = ${slug} OR LOWER(nombre_cientifico) = LOWER(${input.nombreCientifico})
    LIMIT 1
  `;
  if (existing.length > 0) {
    throw new Error(
      `Ya existe una especie registrada con el identificador "${slug}" o nombre científico "${input.nombreCientifico}"`
    );
  }

  const estadoTono = input.estadoTono || determineEstadoTono(input.estadoConservacion);
  const distribucionFinal = regenerarDistribucionConZonas(
    input.distribucionPotencial,
    {
      nombre: input.nombre.trim(),
      nombreCientifico: input.nombreCientifico.trim(),
      categoria: input.categoria,
      rangoAltitudinal: input.rangoAltitudinal?.trim(),
      habitat: input.habitat.trim(),
      distribucionGeografica: input.distribucionGeografica?.trim(),
    },
    true
  );

  await sql`
    INSERT INTO especies (
      id, slug, nombre, nombre_cientifico, categoria, estado_conservacion, estado_tono,
      habitat, alimentacion, imagen, alt_imagen, imagenes_adicionales, descripcion,
      clasificacion, caracteristicas_fisicas, tamano_peso, rasgos_identificacion,
      distribucion_geografica, rango_altitudinal, comportamiento_habitos, reproduccion_ciclo,
      funcion_ecologica, importancia_choco_andino, amenazas_principales, medidas_proteccion,
      familia_botanica, caracteristicas_botanicas, condiciones_crecimiento, relacion_organismos,
      datos_curiosos, fuentes, distribucion_potencial
    ) VALUES (
      ${id},
      ${slug},
      ${input.nombre.trim()},
      ${input.nombreCientifico.trim()},
      ${input.categoria},
      ${input.estadoConservacion.trim()},
      ${estadoTono},
      ${input.habitat.trim()},
      ${input.alimentacion.trim()},
      ${input.imagen.trim()},
      ${(input.altImagen || input.nombre).trim()},
      ${JSON.stringify(input.imagenesAdicionales || [])},
      ${input.descripcion.trim()},
      ${JSON.stringify(input.clasificacion || {})},
      ${input.caracteristicasFisicas?.trim() ?? ''},
      ${input.tamanoPeso?.trim() ?? ''},
      ${input.rasgosIdentificacion?.trim() ?? ''},
      ${input.distribucionGeografica?.trim() ?? 'Chocó Andino de Pichincha, Ecuador'},
      ${input.rangoAltitudinal?.trim() ?? '500 - 2.800 m s.n.m.'},
      ${input.comportamientoHabitos?.trim() ?? ''},
      ${input.reproduccionCiclo?.trim() ?? ''},
      ${input.funcionEcologica?.trim() ?? ''},
      ${input.importanciaChocoAndino?.trim() ?? ''},
      ${input.amenazasPrincipales?.trim() ?? ''},
      ${input.medidasProteccion?.trim() ?? ''},
      ${input.familiaBotanica?.trim() ?? null},
      ${input.caracteristicasBotanicas ? JSON.stringify(input.caracteristicasBotanicas) : null},
      ${input.condicionesCrecimiento?.trim() ?? null},
      ${input.relacionOrganismos?.trim() ?? null},
      ${JSON.stringify(input.datosCuriosos || [])},
      ${JSON.stringify(input.fuentes || [])},
      ${JSON.stringify(distribucionFinal)}
    )
  `;

  const created = await getSpeciesBySlug(slug);
  if (!created) throw new Error('Error al recuperar la especie recién creada');
  return created;
}

export async function updateSpecies(
  idOrSlug: string,
  input: Partial<SpeciesInput>
): Promise<Especie> {
  const sql = getDb();
  const current = await getSpeciesBySlug(idOrSlug);
  if (!current) throw new Error(`Especie con id o slug "${idOrSlug}" no encontrada`);

  const d = current.data;
  const nombre                   = input.nombre                   !== undefined ? input.nombre.trim()                   : d.nombre;
  const nombreCientifico         = input.nombreCientifico         !== undefined ? input.nombreCientifico.trim()         : d.nombreCientifico;
  const categoria                = input.categoria                || d.categoria;
  const estadoConservacion       = input.estadoConservacion       !== undefined ? input.estadoConservacion.trim()       : d.estadoConservacion;
  const estadoTono               = input.estadoTono               || determineEstadoTono(estadoConservacion);
  const habitat                  = input.habitat                  !== undefined ? input.habitat.trim()                  : d.habitat;
  const alimentacion             = input.alimentacion             !== undefined ? input.alimentacion.trim()             : d.alimentacion;
  const imagen                   = input.imagen                   !== undefined ? input.imagen.trim()                   : d.imagen;
  const altImagen                = input.altImagen                !== undefined ? input.altImagen.trim()                : d.altImagen;
  const imagenesAdicionales      = input.imagenesAdicionales      !== undefined ? input.imagenesAdicionales             : (d as any).imagenesAdicionales || [];
  const descripcion              = input.descripcion              !== undefined ? input.descripcion.trim()              : d.descripcion;
  const clasificacion            = input.clasificacion            !== undefined ? input.clasificacion                   : d.clasificacion;
  const caracteristicasFisicas   = input.caracteristicasFisicas   !== undefined ? input.caracteristicasFisicas.trim()   : d.caracteristicasFisicas;
  const tamanoPeso               = input.tamanoPeso               !== undefined ? input.tamanoPeso.trim()               : d.tamanoPeso;
  const rasgosIdentificacion     = input.rasgosIdentificacion     !== undefined ? input.rasgosIdentificacion.trim()     : d.rasgosIdentificacion;
  const distribucionGeografica   = input.distribucionGeografica   !== undefined ? input.distribucionGeografica.trim()   : d.distribucionGeografica;
  const rangoAltitudinal         = input.rangoAltitudinal         !== undefined ? input.rangoAltitudinal.trim()         : d.rangoAltitudinal;
  const comportamientoHabitos    = input.comportamientoHabitos    !== undefined ? input.comportamientoHabitos.trim()    : d.comportamientoHabitos;
  const reproduccionCiclo        = input.reproduccionCiclo        !== undefined ? input.reproduccionCiclo.trim()        : d.reproduccionCiclo;
  const funcionEcologica         = input.funcionEcologica         !== undefined ? input.funcionEcologica.trim()         : d.funcionEcologica;
  const importanciaChocoAndino   = input.importanciaChocoAndino   !== undefined ? input.importanciaChocoAndino.trim()   : d.importanciaChocoAndino;
  const amenazasPrincipales      = input.amenazasPrincipales      !== undefined ? input.amenazasPrincipales.trim()      : d.amenazasPrincipales;
  const medidasProteccion        = input.medidasProteccion        !== undefined ? input.medidasProteccion.trim()        : d.medidasProteccion;
  const familiaBotanica          = input.familiaBotanica          !== undefined ? input.familiaBotanica.trim()          : d.familiaBotanica;
  const caracteristicasBotanicas = input.caracteristicasBotanicas !== undefined ? input.caracteristicasBotanicas        : d.caracteristicasBotanicas;
  const condicionesCrecimiento   = input.condicionesCrecimiento   !== undefined ? input.condicionesCrecimiento.trim()   : d.condicionesCrecimiento;
  const relacionOrganismos       = input.relacionOrganismos       !== undefined ? input.relacionOrganismos.trim()       : d.relacionOrganismos;
  const datosCuriosos            = input.datosCuriosos            !== undefined ? input.datosCuriosos                   : d.datosCuriosos;
  const fuentes                  = input.fuentes                  !== undefined ? input.fuentes                         : d.fuentes;

  const ecoChanged =
    (input.rangoAltitudinal !== undefined && input.rangoAltitudinal.trim() !== (d.rangoAltitudinal || '').trim()) ||
    (input.habitat !== undefined && input.habitat.trim() !== (d.habitat || '').trim()) ||
    (input.distribucionGeografica !== undefined && input.distribucionGeografica.trim() !== (d.distribucionGeografica || '').trim());

  const incomingDist = input.distribucionPotencial as (Partial<DistribucionPotencialData> & { recalcularZonas?: boolean }) | undefined;
  const baseDist = incomingDist !== undefined
    ? { ...(d.distribucionPotencial || {}), ...incomingDist }
    : (d.distribucionPotencial as Partial<DistribucionPotencialData> | undefined);

  const forceRecalc =
    incomingDist?.recalcularZonas === true ||
    ecoChanged ||
    !baseDist?.zonas ||
    baseDist.zonas.length === 0;

  const distribucionPotencial = regenerarDistribucionConZonas(
    baseDist,
    {
      nombre,
      nombreCientifico,
      categoria,
      rangoAltitudinal,
      rangoOptimo: baseDist?.rangoOptimo,
      habitat,
      distribucionGeografica,
      comportamientoHabitos,
      condicionesCrecimiento,
    },
    forceRecalc
  );

  await sql`
    UPDATE especies SET
      nombre                   = ${nombre},
      nombre_cientifico        = ${nombreCientifico},
      categoria                = ${categoria},
      estado_conservacion      = ${estadoConservacion},
      estado_tono              = ${estadoTono},
      habitat                  = ${habitat},
      alimentacion             = ${alimentacion},
      imagen                   = ${imagen},
      alt_imagen               = ${altImagen},
      imagenes_adicionales     = ${JSON.stringify(imagenesAdicionales)},
      descripcion              = ${descripcion},
      clasificacion            = ${JSON.stringify(clasificacion)},
      caracteristicas_fisicas  = ${caracteristicasFisicas},
      tamano_peso              = ${tamanoPeso},
      rasgos_identificacion    = ${rasgosIdentificacion},
      distribucion_geografica  = ${distribucionGeografica},
      rango_altitudinal        = ${rangoAltitudinal},
      comportamiento_habitos   = ${comportamientoHabitos},
      reproduccion_ciclo       = ${reproduccionCiclo},
      funcion_ecologica        = ${funcionEcologica},
      importancia_choco_andino = ${importanciaChocoAndino},
      amenazas_principales     = ${amenazasPrincipales},
      medidas_proteccion       = ${medidasProteccion},
      familia_botanica         = ${familiaBotanica ?? null},
      caracteristicas_botanicas = ${caracteristicasBotanicas ? JSON.stringify(caracteristicasBotanicas) : null},
      condiciones_crecimiento  = ${condicionesCrecimiento ?? null},
      relacion_organismos      = ${relacionOrganismos ?? null},
      datos_curiosos           = ${JSON.stringify(datosCuriosos)},
      fuentes                  = ${JSON.stringify(fuentes)},
      distribucion_potencial   = ${JSON.stringify(distribucionPotencial)},
      updated_at               = NOW()
    WHERE slug = ${current.id} OR id = ${current.id}
  `;

  return (await getSpeciesBySlug(current.id))!;
}

export async function deleteSpecies(idOrSlug: string): Promise<boolean> {
  const sql = getDb();
  const rows = await sql`
    DELETE FROM especies WHERE slug = ${idOrSlug} OR id = ${idOrSlug}
    RETURNING id
  `;
  return rows.length > 0;
}
