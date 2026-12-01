import aves from './species.en.aves.json';
import mamiferos from './species.en.mamiferos.json';
import anfibios from './species.en.anfibios.json';
import insectos from './species.en.insectos.json';
import flora from './species.en.flora.json';

export interface SpeciesTranslation {
  nombre?: string;
  estadoConservacion?: string;
  habitat?: string;
  alimentacion?: string;
  descripcion?: string;
  caracteristicasFisicas?: string;
  tamanoPeso?: string;
  rasgosIdentificacion?: string;
  distribucionGeografica?: string;
  rangoAltitudinal?: string;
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
}

export const speciesEn: Record<string, SpeciesTranslation> = {
  ...aves,
  ...mamiferos,
  ...anfibios,
  ...insectos,
  ...flora,
};
