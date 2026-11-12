export interface EspecieData {
  nombre: string;
  nombreCientifico: string;
  categoria: 'Aves' | 'Mamíferos' | 'Anfibios' | 'Insectos' | 'Flora';
  estadoConservacion: string;
  estadoTono: 'ok' | 'alerta' | 'riesgo' | 'neutro';
  habitat: string;
  alimentacion: string;
  imagen: string;
  altImagen: string;
  descripcion: string;

  // Taxonomía y clasificación
  clasificacion: {
    reino: string;
    filo: string;
    clase: string;
    orden: string;
    familia: string;
    genero: string;
  };

  // Morfología y rasgos de identificación
  caracteristicasFisicas: string;
  tamanoPeso: string;
  rasgosIdentificacion: string;

  // Distribución y ecología
  distribucionGeografica: string;
  rangoAltitudinal: string;
  comportamientoHabitos: string;
  reproduccionCiclo: string;
  funcionEcologica: string;
  importanciaChocoAndino: string;

  // Conservación
  amenazasPrincipales: string;
  medidasProteccion: string;

  // Aspectos botánicos (Flora)
  familiaBotanica?: string;
  caracteristicasBotanicas?: {
    hojas?: string;
    flores?: string;
    frutosSemillas?: string;
    troncoRaices?: string;
  };
  condicionesCrecimiento?: string;
  relacionOrganismos?: string;

  // Enriquecimiento pedagógico
  datosCuriosos: string[];
  fuentes: { titulo: string; enlace?: string }[];
}

export interface Especie {
  id: string;
  data: EspecieData;
}

export const especies: Especie[] = [
  // ==========================================
  // 1. AVES (4 especies)
  // ==========================================
  {
    id: 'gallo-de-la-pena',
    data: {
      nombre: 'Gallo de la Peña Andino',
      nombreCientifico: 'Rupicola peruvianus sanguinolentus',
      categoria: 'Aves',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Cañadas húmedas, barrancos rocosos y bosques nublados',
      alimentacion: 'Frugívoro (consume frutos silvestres de lauráceas y rubiáceas)',
      imagen: '/images/especies/gallo-de-la-pena.jpg',
      altImagen: 'Gallo de la Peña macho con cresta naranja brillante en rama del Chocó Andino',
      descripcion: 'Ave emblemática de los bosques nublados andinos, famosa por el extraordinario color rojo-anaranjado de los machos y sus rituales de cortejo grupal en arenas comunitarias o leks.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Aves',
        orden: 'Passeriformes',
        familia: 'Cotingidae',
        genero: 'Rupicola'
      },
      caracteristicasFisicas: 'Marcado dimorfismo sexual. El macho ostenta un plumaje rojo-anaranjado encendido que cubre casi todo el cuerpo, con alas y cola negras, y plumas escapulares gris claro. Posee una prominente cresta en forma de disco que cubre casi por completo el pico. La hembra es de tonos marrón rojizo oscuro u oliva apagado con una cresta mucho más reducida para camuflarse en el nido.',
      tamanoPeso: '30 a 35 cm de longitud; peso aproximado entre 220 y 300 gramos.',
      rasgosIdentificacion: 'Cresta discoidal en forma de abanico sobre la cabeza; plumaje naranja incandescente en machos; vuelo ondulante y vocalizaciones estridentes en grupo parecidas al gruñido de un cerdo silvestre.',
      distribucionGeografica: 'Vertiente occidental de los Andes en el noroccidente de Pichincha (Mindo, Nanegalito, Pacto, Reserva Maquipucuna y Refugio Paz de las Aves).',
      rangoAltitudinal: '500 a 2.400 msnm, con mayor abundancia entre los 1.000 y 1.800 msnm.',
      comportamientoHabitos: 'Diurno y esquivo fuera del lek. En las primeras horas de la mañana, varios machos se reúnen en un sector específico del bosque para competir por las hembras mediante sacudidas de cabeza, aleteos y chasquidos con el pico.',
      reproduccionCiclo: 'Polígamos. La hembra asume en solitario la construcción del nido (elaborado con barro, saliva y fibras vegetales en paredes rocosas protegidas de la lluvia), la incubación de 2 huevos durante 27 a 28 días y la crianza.',
      funcionEcologica: 'Dispersor primario de semillas de gran tamaño en el bosque nublado, facilitando la regeneración de árboles nativos en claros y laderas pronunciadas.',
      importanciaChocoAndino: 'Especie paraguas e ícono del ecoturismo y aviturismo internacional en Mindo y el Chocó Andino, dinamizando la economía sostenible de las comunidades locales.',
      amenazasPrincipales: 'Deforestación por tala comercial, fragmentación del bosque por tendidos eléctricos y carreteras, y captura ilegal ocasional para tráfico de fauna.',
      medidasProteccion: 'Conservación estricta de cañones y quebradas en reservas comunitarias y privadas; corredores ecológicos que conectan áreas protegidas en la Mancomunidad del Chocó Andino.',
      datosCuriosos: [
        'La cresta discoidal del macho es tan densa que cubre el pico por completo cuando se mira de frente.',
        'Los sitios de exhibición o leks pueden mantenerse activos en el mismo lugar exacto del bosque durante décadas.',
        'A diferencia de la mayoría de aves, anidan exclusivamente en paredes verticales de roca sombreadas para protegerse de depredadores terrestres.'
      ],
      fuentes: [
        { titulo: 'BirdLife International - Rupicola peruvianus', enlace: 'https://www.birdlife.org' },
        { titulo: 'Aves del Ecuador - Guía de Campo (Freile & Restall, 2018)' },
        { titulo: 'INABIO - Instituto Nacional de Biodiversidad de Ecuador', enlace: 'https://inabio.biodiversidad.gob.ec' }
      ]
    }
  },
  {
    id: 'tucan-andino',
    data: {
      nombre: 'Tucán Andino Piquiverde',
      nombreCientifico: 'Andigena laminirostris',
      categoria: 'Aves',
      estadoConservacion: 'Casi Amenazado (NT)',
      estadoTono: 'alerta',
      habitat: 'Bosques montanos húmedos de niebla con abundante carga de musgos y epífitas',
      alimentacion: 'Frugívoro e insectívoro facultativo (frutos de higuerones, cecropias y pequeños vertebrados)',
      imagen: '/images/especies/tucan-andino.jpg',
      altImagen: 'Tucán Andino Piquiverde posado sobre rama con musgo en Tandayapa, Chocó Andino',
      descripcion: 'Uno de los tucanes de montaña más hermosos y amenazados de Sudamérica, endémico de la franja biogeográfica del Chocó Andino en el noroccidente de Ecuador y suroccidente de Colombia.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Aves',
        orden: 'Piciformes',
        familia: 'Ramphastidae',
        genero: 'Andigena'
      },
      caracteristicasFisicas: 'Posee un plumaje extraordinario: manto superior marrón oliváceo, coronilla y nuca negras, pecho y vientre azul grisáceo iridiscente, rabadilla amarillo brillante y muslos marrón castaño. Su pico es macizo con una placa basal córnea de color marfil amarillento y tonos negros y salmón.',
      tamanoPeso: '46 a 51 cm de largo total; peso entre 275 y 355 gramos.',
      rasgosIdentificacion: 'Pico con placa elevada marfil sobre fondo negro en la mandíbula superior; plumaje corporal azul pizarra contrastado con rabadilla amarilla dorada; llamadas potentes en dúo que recuerdan a un ladrido agudo.',
      distribucionGeografica: 'Franja altitudinal de la vertiente occidental andina de Pichincha: cuencas de Tandayapa, Nanegal, Mindo, Mashpi y volcán Pichincha.',
      rangoAltitudinal: '1.200 a 3.200 msnm, concentrándose principalmente entre 1.600 y 2.600 msnm.',
      comportamientoHabitos: 'Habita en parejas o pequeños grupos familiares de 3 a 6 individuos. Se desplazan saltando activamente entre el dosel y subdosel del bosque nublado. Realizan llamados a dúo al amanecer para defender su territorio.',
      reproduccionCiclo: 'Anida en cavidades naturales de troncos de árboles añosos o nidos viejos de pájaros carpinteros a alturas de 10 a 25 metros. La hembra pone 2 a 3 huevos que son incubados por ambos progenitores.',
      funcionEcologica: 'Dispersor clave de semillas de árboles de gran talla del dosel andino (como palmas de cera y lauráceas), vital para el mantenimiento de la estructura forestal.',
      importanciaChocoAndino: 'Símbolo bioindicador de la madurez y salud de los bosques montanos de la Reserva de Biosfera del Chocó Andino.',
      amenazasPrincipales: 'Deforestación y fragmentación del bosque nublado primario, escasez de árboles viejos con oquedades para anidación y cambio climático que desplaza su piso altitudinal.',
      medidasProteccion: 'Protección de árboles centenarios en reservas de conservación comunitaria; instalación de cajas nido artificiales en zonas en recuperación.',
      datosCuriosos: [
        'La placa dura y elevada sobre su pico da origen a su nombre científico: laminirostris significa "pico con lámina".',
        'A diferencia de los tucanes de tierras bajas tropicales, tolera temperaturas cercanas a 5 °C gracias a su plumaje denso y plumón aislante.',
        'Las parejas cantan a dúo de forma tan sincrónica que parece el sonido emitido por una sola ave.'
      ],
      fuentes: [
        { titulo: 'UICN Red List - Andigena laminirostris', enlace: 'https://www.iucnredlist.org' },
        { titulo: 'Fundación Jocotoco - Proyectos de conservación Chocó Andino' },
        { titulo: 'Birds of the World (Cornell Lab of Ornithology)' }
      ]
    }
  },
  {
    id: 'colibri-raqueta',
    data: {
      nombre: 'Colibrí Raqueta de Botas Blancas',
      nombreCientifico: 'Ocreatus underwoodii melanantherus',
      categoria: 'Aves',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Bordes de bosque nublado, claros arbustivos y jardines ricos en néctar',
      alimentacion: 'Nectarívoro e insectívoro (néctar de bromelias, ericáceas y pequeños insectos al vuelo)',
      imagen: '/images/especies/colibri-raqueta.jpg',
      altImagen: 'Colibrí Raqueta de Botas Blancas macho en vuelo mostrando sus dos raquetas caudales en Chocó Andino',
      descripcion: 'Uno de los colibríes más fascinantes de la cordillera occidental ecuatoriana, inconfundible por los mechones blancos como motas de algodón en sus patas y las largas plumas caudales que terminan en dos discos aplanados parecidos a raquetas.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Aves',
        orden: 'Apodiformes',
        familia: 'Trochilidae',
        genero: 'Ocreatus'
      },
      caracteristicasFisicas: 'El macho luce un plumaje verde esmeralda resplandeciente con garganta irisada verde luminoso. Las patas están envueltas por densas "botas" de plumón blanco puro. Las dos plumas exteriores de su cola son extremadamente largas, curvas y rematadas en espatulillas azul oscuro violáceo.',
      tamanoPeso: '11 a 15 cm (incluyendo las plumas de la cola en machos); peso ligero de apenas 2,8 a 3,3 gramos.',
      rasgosIdentificacion: 'Dos largas raquetas caudales que flamean en el aire durante el vuelo; llamativas "botas" de plumón blanco en los tarsos; vuelo acrobático rápido y sostenido.',
      distribucionGeografica: 'Laderas occidentales de Pichincha: Mindo, Tandayapa, Nanegalito, Reserva Bellavista y Maquipucuna.',
      rangoAltitudinal: '900 a 2.500 msnm en bosques montanos húmedos.',
      comportamientoHabitos: 'Muy activo, territorial y veloz. Durante el cortejo, el macho vuela frente a la hembra moviendo rítmicamente las raquetas de su cola como péndulos y emitiendo zumbidos finos.',
      reproduccionCiclo: 'La hembra construye un diminuto nido en forma de copa con pelusa vegetal, musgo y telas de araña sobre una horqueta fina. Pone 2 huevos minúsculos que incuba durante 16 a 17 días.',
      funcionEcologica: 'Polinizador imprescindible de docenas de especies de plantas nativas con flores tubulares de corola estrecha en el bosque nublado.',
      importanciaChocoAndino: 'Constituye uno de los mayores atractivos en los comederos y jardines de colibríes de la Mancomunidad del Chocó Andino, apoyando la economía ecoturística.',
      amenazasPrincipales: 'Uso de pesticidas agrícolas en los valles interandinos y pérdida de arbustos nativos melíferos por urbanización y pastizales.',
      medidasProteccion: 'Mantenimiento de jardines botánicos comunitarios, siembra de plantas nativas nectaríferas y protección de reservas privadas.',
      datosCuriosos: [
        'Las "botitas" de plumón blanco ayudan a mantener calientes las extremidades en las frías mañanas del bosque nublado.',
        'Puede batir sus alas entre 50 y 80 veces por segundo, consumiendo diariamente más de la mitad de su peso en néctar.',
        'La subespecie melanantherus es característica de la vertiente occidental de Ecuador.'
      ],
      fuentes: [
        { titulo: 'Guía de Colibríes de Ecuador - INABIO' },
        { titulo: 'eBird Ecuador - Ocreatus underwoodii' },
        { titulo: 'Neotropical Birds Online (Cornell Lab of Ornithology)' }
      ]
    }
  },
  {
    id: 'barbudo-tucan',
    data: {
      nombre: 'Barbudo Tucán (Yumbo)',
      nombreCientifico: 'Semnornis ramphastinus',
      categoria: 'Aves',
      estadoConservacion: 'Casi Amenazado (NT)',
      estadoTono: 'alerta',
      habitat: 'Bosques montanos nublados primarios y secundarios avanzados con epífitas',
      alimentacion: 'Frugívoro (frutos e higos silvestres) y complementariamente insectos y néctar',
      imagen: '/images/especies/barbudo-tucan.jpg',
      altImagen: 'Barbudo Tucán o Yumbo con su pico robusto amarillo y plumaje multicolor en Chocó Andino',
      descripcion: 'Ave casi endémica del Chocó biogeográfico, célebre por su extraordinaria combinación de colores vivos, su pico bicolor robusto y su canto sincronizado a dúo que resuena por los cañones de niebla de la reserva.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Aves',
        orden: 'Piciformes',
        familia: 'Semnornithidae',
        genero: 'Semnornis'
      },
      caracteristicasFisicas: 'Cuerpo compacto con cabeza grande y robusta. Coronilla y nuca negras con un penacho nucal alargado; franja ocular negra; máscara facial gris y pecho amarillo anaranjado brillante con abdomen rojizo. Su pico es grueso, amarillo verdoso con la punta negra.',
      tamanoPeso: '19 a 22 cm de longitud; peso aproximado de 80 a 115 gramos.',
      rasgosIdentificacion: 'Pico robusto cónico amarillo con punta negra; penacho de plumas negras en la nuca; pecho amarillo encendido con mancha rojiza; potente canto antifonal "cloc-cloc-cloc".',
      distribucionGeografica: 'Restringida al Chocó Andino de Ecuador y suroeste de Colombia. En Pichincha habita en Mindo, Mashpi, Pacto, Nanegalito y Santa Lucía.',
      rangoAltitudinal: '1.000 a 2.400 msnm en el flanco occidental de los Andes.',
      comportamientoHabitos: 'Ave muy sociable que suele moverse en grupos familiares. Tienen un sistema de anidación cooperativa donde los hijos de camadas anteriores ayudan a alimentar a los nuevos pichones.',
      reproduccionCiclo: 'Excavan cavidades en troncos muertos de árboles blandos utilizando su pico fuerte. Ponen de 2 a 3 huevos que son incubados durante 15 días tanto por la pareja como por los ayudantes del grupo.',
      funcionEcologica: 'Dispersor de semillas de especies pioneras del bosque nublado y creador de cavidades secundarias que luego son reutilizadas por otras aves y mamíferos pequeños.',
      importanciaChocoAndino: 'Especie insignia de la identidad natural del Chocó Andino; conocida localmente como "Yumbo" en honor a los antiguos pobladores indígenas de la región.',
      amenazasPrincipales: 'Tala de árboles secos o senescentes donde anida, pérdida de conectividad entre parches de bosque y tráfico ilegal como ave de jaula en el pasado.',
      medidasProteccion: 'Conservación de árboles muertos en pie dentro de fincas y reservas, protección comunitaria y monitoreo de nidos en reservas locales.',
      datosCuriosos: [
        'Hasta 16 individuos pueden dormir juntos dentro de una sola cavidad de árbol en las noches frías para conservar calor.',
        'Pertenece a una familia única de aves (Semnornithidae) que solo contiene dos especies en todo el planeta.',
        'El canto es un dúo sincrónico perfecto entre macho y hembra con frecuencias complementarias.'
      ],
      fuentes: [
        { titulo: 'BirdLife International - Semnornis ramphastinus' },
        { titulo: 'Libro Rojo de las Aves del Ecuador (Granizo et al.)' },
        { titulo: 'Fundación Maquipucuna - Biodiversidad del Chocó Andino' }
      ]
    }
  },

  // ==========================================
  // 2. MAMÍFEROS (4 especies)
  // ==========================================
  {
    id: 'oso-de-anteojos',
    data: {
      nombre: 'Oso de Anteojos (Oso Andino)',
      nombreCientifico: 'Tremarctos ornatus',
      categoria: 'Mamíferos',
      estadoConservacion: 'Vulnerable (VU)',
      estadoTono: 'riesgo',
      habitat: 'Bosques nublados andinos, estribaciones montañosas y páramos',
      alimentacion: 'Omnívoro predominantemente vegetariano (bromelias epífitas, frutos de palmas, brotes y carroña ocasional)',
      imagen: '/images/especies/oso-de-anteojos.jpg',
      altImagen: 'Oso de anteojos andino con manchas claras en rostro en bosque nublado del Chocó Andino',
      descripcion: 'El único oso nativo de Sudamérica y la especie paraguas por excelencia del Chocó Andino. Su presencia garantiza la conservación de miles de otras especies de flora y fauna en la cuenca de Pichincha.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Mammalia',
        orden: 'Carnivora',
        familia: 'Ursidae',
        genero: 'Tremarctos'
      },
      caracteristicasFisicas: 'Pelaje grueso y áspero de color negro profundo o marrón oscuro. Su rasgo más distintivo son las marcas blanquecinas o amarillentas en forma de círculos o parches alrededor de los ojos, hocico, cuello y pecho, las cuales son únicas e irrepetibles en cada individuo (como una huella dactilar humana). Garras largas no retráctiles adaptadas para trepar árboles gigantes.',
      tamanoPeso: 'Longitud corporal de 1,30 a 1,90 metros; machos pesan entre 100 y 175 kg; hembras entre 60 y 85 kg.',
      rasgosIdentificacion: 'Parches faciales blanco-amarillentos variables alrededor de los ojos; contextura robusta y musculosa; senderos trillados y ramas dobladas formando plataformas o nidos en copas de árboles.',
      distribucionGeografica: 'Corredores biológicos de la Mancomunidad del Chocó Andino: Nanegal, Calacalí, Nono, San José de Minas y Pacto.',
      rangoAltitudinal: '800 a 4.200 msnm; en el Chocó Andino se desplaza estacionalmente siguiendo la maduración de frutos silvestres entre 1.400 y 2.600 msnm.',
      comportamientoHabitos: 'Solitario y predominantemente diurno y crepuscular. Pasa gran parte del tiempo en las copas de los árboles alimentándose de bromelias y construyendo plataformas de descanso con ramas dobladas.',
      reproduccionCiclo: 'Gestación de 6 a 8 meses (con implantación diferida). La hembra pare 1 a 2 crías en una cueva protegida, a las que cuida con extrema dedicación durante casi dos años.',
      funcionEcologica: 'Gran arquitecto del bosque: al subir a las copas quiebra ramas y abre claros de luz en el dosel que activan la germinación de plantas del sotobosque; además es un formidable dispersor de semillas a grandes distancias.',
      importanciaChocoAndino: 'Especie bandera del noroccidente de Quito; el Municipio del Distrito Metropolitano de Quito declaró el "Corredor Ecológico del Oso Andino" para garantizar su tránsito genético y protección legal.',
      amenazasPrincipales: 'Fragmentación de hábitat por carreteras, expansión agrícola y ganadera no planificada, cacería en represalia por conflictos con ganado o cultivos, y proyectos mineros.',
      medidasProteccion: 'Cámaras trampa para censo individual, vallas eléctricas para ganadería preventiva, educación ambiental comunitaria y el Corredor del Oso Andino de Quito.',
      datosCuriosos: [
        'No hiberna a lo largo del año debido a la disponibilidad constante de alimento en los bosques tropicales andinos.',
        'Las manchas de su cara son tan únicas que los biólogos las utilizan para identificar a cada oso con nombre y código.',
        'Construye nidos de ramas en las copas de árboles de más de 20 metros de altura para dormir plácidamente sin riesgo de depredadores.'
      ],
      fuentes: [
        { titulo: 'UICN Red List - Tremarctos ornatus', enlace: 'https://www.iucnredlist.org' },
        { titulo: 'Plan de Conservación del Oso Andino en el DMQ - Secretaría de Ambiente de Quito' },
        { titulo: 'Fundación Oso Andino Ecuador', enlace: 'https://www.osoandino.org' }
      ]
    }
  },
  {
    id: 'puma-andino',
    data: {
      nombre: 'Puma Andino',
      nombreCientifico: 'Puma concolor',
      categoria: 'Mamíferos',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Bosques montanos nublados, cañones rocosos, matorrales y páramos andinos',
      alimentacion: 'Carnívoro estricto (caza venados de cola blanca, conejos, pecaríes, guantas y roedores)',
      imagen: '/images/especies/puma-andino.jpg',
      altImagen: 'Puma en alerta en el bosque nublado del Chocó Andino',
      descripcion: 'El mayor depredador terrestre del Chocó Andino de Pichincha y el felino con la distribución más amplia de América, fundamental para mantener el equilibrio ecológico de las poblaciones de herbívoros.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Mammalia',
        orden: 'Carnivora',
        familia: 'Felidae',
        genero: 'Puma'
      },
      caracteristicasFisicas: 'Cuerpo esbelto, ágil y sumamente musculoso. Pelaje corto y denso de color pardo leonado o rojizo uniforme, con garganta y pecho blancuzcos. Extremidades traseras más largas y potentes que las delanteras, adaptadas para saltos de gran alcance.',
      tamanoPeso: 'Longitud de 1,5 a 2,4 metros desde la nariz a la punta de la cola; machos pesan entre 50 y 85 kg; hembras entre 35 y 55 kg.',
      rasgosIdentificacion: 'Coloración leonada uniforme sin manchas en adultos; punta de la cola oscura; mandíbula fuerte con ojos de iris verdoso o ámbar; huellas de cuatro dedos sin marcas de garras.',
      distribucionGeografica: 'Monitoreado frecuentemente mediante cámaras trampa en las reservas de Maquipucuna, Mashpi, Pahuma y los flancos occidentales del volcán Pichincha.',
      rangoAltitudinal: 'Desde el nivel del mar hasta más de 4.500 msnm; en el Chocó Andino patrulla entre los 1.000 y 3.000 msnm.',
      comportamientoHabitos: 'Solitario, territorial y sigiloso. Se desplaza principalmente durante el atardecer, la noche y el amanecer. Puede recorrer entre 20 y 40 km en una sola jornada en busca de presas.',
      reproduccionCiclo: 'Gestación de 90 a 96 días. La hembra da a luz de 1 a 4 cachorros moteados en una guarida protegida entre rocas o raíces densas. Las crías permanecen con la madre hasta los 2 años.',
      funcionEcologica: 'Depredador tope: regula las poblaciones de venados y roedores, evitando la sobreexplotación de la vegetación nativa y previniendo la propagación de enfermedades entre la fauna silvestre.',
      importanciaChocoAndino: 'Su presencia constante en el Chocó Andino indica que la cadena trófica de la reserva conserva una densidad óptima de presas y grandes áreas continuas de bosque.',
      amenazasPrincipales: 'Cacería por conflicto con ganado doméstico no protegido, reducción de sus presas naturales por cacería ilegal y atropellamiento en carreteras interparroquiales.',
      medidasProteccion: 'Cámaras trampa comunitarias, compensación por depredación de ganado, campañas de coexistencia pacífica y protección de corredores biológicos.',
      datosCuriosos: [
        'A pesar de su gran tamaño, no puede rugir como los leones o tigres; en su lugar ronronea, silba y emite un grito característico.',
        'Puede saltar horizontalmente hasta 12 metros de longitud y verticalmente más de 4 metros en un solo impulso.',
        'Los cachorros nacen con manchas oscuras en el pelaje que desaparecen gradualmente a los 6 meses de edad.'
      ],
      fuentes: [
        { titulo: 'Panthera Ecuador - Programa de Monitoreo de Grandes Felinos' },
        { titulo: 'Libro Rojo de los Mamíferos del Ecuador (Tirira, 2021)' },
        { titulo: 'UICN Red List - Puma concolor' }
      ]
    }
  },
  {
    id: 'olinguito',
    data: {
      nombre: 'Olinguito',
      nombreCientifico: 'Bassaricyon neblina',
      categoria: 'Mamíferos',
      estadoConservacion: 'Casi Amenazado (NT)',
      estadoTono: 'alerta',
      habitat: 'Dosel superior de los bosques nublados y lluviosos de montaña',
      alimentacion: 'Frugívoro e insectívoro (higos silvestres, néctar, frutos del dosel y pequeños invertebrados)',
      imagen: '/images/especies/olinguito.jpg',
      altImagen: 'Olinguito en rama alta del bosque nublado del Chocó Andino',
      descripcion: 'El mamífero carnívoro más recientemente descubierto para la ciencia en el continente americano (descrito en 2013). Es un habitante arborícola y nocturno que vive en las copas de los árboles del Chocó Andino.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Mammalia',
        orden: 'Carnivora',
        familia: 'Procyonidae',
        genero: 'Bassaricyon'
      },
      caracteristicasFisicas: 'Aspecto tierno parecido a una mezcla entre un gato doméstico y un osito de peluche. Pelaje largo, denso y ondulado de color marrón rojizo anaranjado que lo protege de la neblina helada. Cara redondeada con hocico corto y puntiagudo, ojos grandes adaptados para visión nocturna y cola larga peluda no prensil.',
      tamanoPeso: 'Longitud de cabeza y cuerpo de 32 a 40 cm, más una cola de 33 a 43 cm; peso entre 900 gramos y 1,2 kg.',
      rasgosIdentificacion: 'Pelaje rojizo espeso y esponjoso; rostro corto con ojos grandes y brillantes; cola larga muy peluda sin anillos marcados; hábitos estrictamente arborícolas y nocturnos.',
      distribucionGeografica: 'Descubierto en bosques nublados de Ecuador (valle de Tandayapa, Nanegalito, Otonga y Mindo) y el suroeste de Colombia.',
      rangoAltitudinal: '1.500 a 2.750 msnm en bosques montanos andinos occidentales.',
      comportamientoHabitos: 'Nocturno y casi 100% arborícola. Rara vez baja al suelo. Se desplaza saltando ágilmente de rama en rama en el dosel superior en busca de higos maduros.',
      reproduccionCiclo: 'Las hembras tienen una sola cría por parto tras una gestación aproximada de 65 a 75 días, criándola en cavidades protegidas en árboles altos.',
      funcionEcologica: 'Dispersor de semillas del estrato superior del bosque y polinizador ocasional al alimentarse del néctar de flores del dosel.',
      importanciaChocoAndino: 'Símbolo del inmenso potencial de descubrimiento científico que aún encierra el Chocó Andino, demostrando que incluso especies de mamíferos desconocidas habitaban cerca de Quito.',
      amenazasPrincipales: 'Deforestación del dosel forestal para ganadería y agricultura, y cambio climático que reduce la cobertura de niebla requerida para su hábitat.',
      medidasProteccion: 'Protección de reservas privadas de bosque nublado y estudios de radio-telemetría en el noroccidente de Pichincha.',
      datosCuriosos: [
        'Durante más de un siglo sus pieles estuvieron guardadas en museos del mundo confundidas con las de sus parientes de tierras bajas (los olingos).',
        'Fue el primer mamífero carnívoro descubierto en las Américas en 35 años.',
        'Su pelaje es mucho más denso y lanoso que el de otros prociónidos para tolerar la constante llovizna y el frío nocturno del bosque nublado.'
      ],
      fuentes: [
        { titulo: 'ZooKeys - Discovery of the Olinguito (Helgen et al., 2013)' },
        { titulo: 'Smithsonian Institution - Olinguito Research' },
        { titulo: 'Mamíferos del Ecuador - Museo de Zoología QCAZ' }
      ]
    }
  },
  {
    id: 'margay-tigrillo',
    data: {
      nombre: 'Margay (Tigrillo Chico)',
      nombreCientifico: 'Leopardus wiedii',
      categoria: 'Mamíferos',
      estadoConservacion: 'Casi Amenazado (NT)',
      estadoTono: 'alerta',
      habitat: 'Bosques montanos nublados y bosques pluviales primarios y secundarios',
      alimentacion: 'Carnívoro arborícola (roedores de dosel, pequeñas aves, ranas arborícolas, lagartijas e insectos grandes)',
      imagen: '/images/especies/margay-tigrillo.jpg',
      altImagen: 'Margay o tigrillo trepador con grandes ojos y pelaje manchado en rama de Chocó Andino',
      descripcion: 'El acróbata del dosel andino: un felino manchado con ojos inmensos y la asombrosa capacidad anatómica de rotar sus tobillos traseros 180 grados para descender de los árboles cabeza abajo como una ardilla.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Mammalia',
        orden: 'Carnivora',
        familia: 'Felidae',
        genero: 'Leopardus'
      },
      caracteristicasFisicas: 'Pelaje suave de tono pardo amarillento con rosetas longitudinales oscuras de centro claro. Ojos desproporcionadamente grandes y oscuros adaptados para cazar en la penumbra. Cola excepcionalmente larga (más del 70% de la longitud de su cuerpo) que actúa como balancín en las ramas más delgadas.',
      tamanoPeso: '45 a 65 cm de longitud corporal, más cola de 35 a 50 cm; peso ligero entre 2,5 y 4,5 kg.',
      rasgosIdentificacion: 'Cola más larga que las patas traseras combinadas; ojos grandes prominentes; articulaciones de los tobillos reversibles que le permiten bajar troncos verticales cabeza abajo.',
      distribucionGeografica: 'Flancos del Chocó Andino: Mindo, Mashpi, Nanegal, Reserva Intillacta y Maquipucuna.',
      rangoAltitudinal: 'Desde el nivel del mar hasta 2.800 msnm en el Chocó biogeográfico.',
      comportamientoHabitos: 'Nocturno y solitario. Pasa la mayor parte de su vida en la copa de los árboles. Posee la habilidad de imitar las vocalizaciones de crías de roedores o pájaros para tender emboscadas a sus presas.',
      reproduccionCiclo: 'Gestación de 76 a 84 días. La hembra da a luz a una sola cría (raramente dos) en el hueco de un árbol o nido de bromelia.',
      funcionEcologica: 'Controlador biológico fundamental de roedores arborícolas y plagas en el dosel medio y alto del bosque.',
      importanciaChocoAndino: 'Indicador de la conectividad arbórea del bosque; al ser estrictamente arborícola no tolera áreas deforestadas o bosques fragmentados por pastizales.',
      amenazasPrincipales: 'Deforestación y pérdida de dosel continuo, atropellamiento en vías rurales y ataques de perros domésticos en límites agrícolas.',
      medidasProteccion: 'Corredores aéreos de fauna, reforestación de riberas de ríos y monitoreo fotográfico continuo en reservas biológicas.',
      datosCuriosos: [
        'Puede colgarse de una rama sostenido únicamente por una de sus patas traseras mientras atrapa un ave con las garras delanteras.',
        'Es uno de los dos únicos felinos en el mundo con tobillos que pueden girar 180 grados (el otro es la pantera nebulosa de Asia).',
        'Científicos en la Amazonía y Chocó documentaron que puede imitar el llanto de pequeños primates para atraer presas.'
      ],
      fuentes: [
        { titulo: 'UICN Red List - Leopardus wiedii' },
        { titulo: 'Libro Rojo de los Mamíferos del Ecuador' },
        { titulo: 'Asociación Ecuatoriana de Mastozoología' }
      ]
    }
  },

  // ==========================================
  // 3. ANFIBIOS (4 especies)
  // ==========================================
  {
    id: 'rana-de-vidrio',
    data: {
      nombre: 'Rana de Vidrio Esmeralda',
      nombreCientifico: 'Espadarana prosoblepon',
      categoria: 'Anfibios',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Vegetación ribereña a lo largo de quebradas limpias, riachuelos y cascadas',
      alimentacion: 'Insectívoro (pequeños dípteros, polillas, arañas diminutas y larvas acuáticas)',
      imagen: '/images/especies/rana-de-vidrio.jpg',
      altImagen: 'Rana de Vidrio Esmeralda sobre el haz de una hoja brillante en Chocó Andino',
      descripcion: 'Famosa por su piel ventral completamente transparente que permite observar en vivo sus órganos internos, vasos sanguíneos y el latido de su corazón.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Amphibia',
        orden: 'Anura',
        familia: 'Centrolenidae',
        genero: 'Espadarana'
      },
      caracteristicasFisicas: 'Dorso verde esmeralda brillante con diminutos puntos negros dispersos y manchas amarillentas tenues. Vientre transparente que deja ver el estómago, los intestinos y el pericardio blanco. Los machos poseen una espina humeral curva y afilada en el brazo utilizada en combates territoriales.',
      tamanoPeso: 'Machos de 21 a 28 mm; hembras de 25 a 32 mm; peso de escasos 2 a 3 gramos.',
      rasgosIdentificacion: 'Piel ventral transparente como cristal; dorso verde con puntos oscuros diminutos; espina en el brazo de los machos; ojos dorados con reticulaciones oscuras y pupilas horizontales.',
      distribucionGeografica: 'Quebradas y cursos de agua en Mindo, Nanegalito, Mashpi, Pacto y la cuenca del río Guayllabamba.',
      rangoAltitudinal: '100 a 1.900 msnm en el Chocó biogeográfico.',
      comportamientoHabitos: 'Nocturna. Los machos se ubican en el haz de hojas colgantes sobre torrentes de agua limpia emitiendo un canto corto y metálico ("tink-tink") para atraer a las hembras y desafiar a otros machos.',
      reproduccionCiclo: 'La hembra deposita de 20 a 45 huevos en una masa gelatinosa sobre hojas que cuelgan directamente sobre el agua. Al eclosionar tras 10 a 14 días, los renacuajos caen al agua donde completan su metamorfosis enterrados en la grava.',
      funcionEcologica: 'Bioindicador de máxima pureza hídrica en las quebradas y regulador clave de insectos vectores de enfermedades.',
      importanciaChocoAndino: 'El Chocó Andino alberga una de las mayores diversidades de ranas de vidrio del planeta, muchas de ellas endémicas de quebradas específicas de la provincia de Pichincha.',
      amenazasPrincipales: 'Contaminación de ríos por aguas residuales o agroquímicos, sedimentación por tala de orillas y el hongo quitridio (Batrachochytrium dendrobatidis).',
      medidasProteccion: 'Establecimiento de zonas de amortiguamiento forestal a lo largo de todas las fuentes de agua y monitoreo biológico de anfibios.',
      datosCuriosos: [
        'A través de su barriga translúcida se puede ver con una lupa el latido rítmico de su corazón y el flujo de los glóbulos rojos.',
        'Los machos libran violentos combates agarrándose pecho a pecho en hojas colgantes y empujándose con sus espinas de los brazos.',
        'Los huesos de esta especie son de un color verde pálido debido a la presencia de sales biliares en su fisiología.'
      ],
      fuentes: [
        { titulo: 'AmphibiaWeb Ecuador - QCAZ Pontificia Universidad Católica del Ecuador' },
        { titulo: 'Guía de Anfibios del Chocó Andino - INABIO' },
        { titulo: 'UICN Red List - Espadarana prosoblepon' }
      ]
    }
  },
  {
    id: 'rana-arlequin',
    data: {
      nombre: 'Rana Arlequín Hocicuda del Chocó',
      nombreCientifico: 'Atelopus longirostris',
      categoria: 'Anfibios',
      estadoConservacion: 'En Peligro Crítico (CR)',
      estadoTono: 'riesgo',
      habitat: 'Bosques montanos de niebla ribereños y orillas pedregosas de ríos caudalosos no intervenidos',
      alimentacion: 'Insectívora de suelo (hormigas, ácaros y colémbolos del musgo y la hojarasca)',
      imagen: '/images/especies/rana-arlequin.jpg',
      altImagen: 'Rana Arlequín Hocicuda sobre roca húmeda en arroyo del Chocó Andino',
      descripcion: 'Una de las especies más emblemáticas de la historia de la conservación ecuatoriana. Se la creyó extinta a nivel mundial durante más de 25 años debido a la epidemia del hongo quitridio, hasta que una pequeña población relíctica fue milagrosamente redescubierta en el Chocó Andino.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Amphibia',
        orden: 'Anura',
        familia: 'Bufonidae',
        genero: 'Atelopus'
      },
      caracteristicasFisicas: 'Cuerpo esbelto y grácil con extremidades muy largas y finas. El hocico es marcadamente puntiagudo y saliente en vista lateral. La coloración dorsal es parda chocolate o castaña con manchas y estrías amarillo crema o verdoso pálido.',
      tamanoPeso: 'Machos de 30 a 38 mm; hembras de 42 a 50 mm; peso aproximado de 3 a 6 gramos.',
      rasgosIdentificacion: 'Hocico alargado y angulado hacia adelante; caminata pausada característica en lugar de saltos bruscos; piel rugosa con toxinas defensivas; vientre amarillo o blanquecino con manchas pardas.',
      distribucionGeografica: 'Restringida a cuencas fluviales muy localizadas en los bosques del Chocó Andino en las provincias de Imbabura y Pichincha.',
      rangoAltitudinal: '200 a 2.500 msnm en bosques montanos húmedos.',
      comportamientoHabitos: 'Diurna y terrestre. Se desplaza lentamente caminando entre las piedras y el musgo al borde de ríos torrentosos. Es incapaz de dar saltos largos.',
      reproduccionCiclo: 'Las hembras depositan cordones de huevos gelatinosos en remansos sombreados de ríos de corriente rápida. Los renacuajos poseen una ventosa ventral especializada (gastroquizo) para aferrarse a las rocas sin ser arrastrados por la corriente.',
      funcionEcologica: 'Consumidora especializada de pequeños artrópodos de la hojarasca y bioindicadora extrema de la salud microclimática y química del agua.',
      importanciaChocoAndino: 'Símbolo internacional de esperanza para la herpetología mundial; su redescubrimiento en el Chocó Andino motivó la creación de reservas dedicadas a proteger su último reducto de vida.',
      amenazasPrincipales: 'Minería a gran escala en cabeceras de cuenca, contaminación hídrica, deforestación y rebrotes del hongo quitridio.',
      medidasProteccion: 'Monitoreo demográfico estricto, programa de reproducción ex situ en el Centro Jambatu y protección legal de las cuencas donde sobrevive.',
      datosCuriosos: [
        'Fue declarada oficialmente "Extinta" por la UICN tras no ser vista desde 1989, hasta su redescubrimiento científico en 2016.',
        'Sus renacuajos tienen una boca convertida en ventosa que les permite alimentarse de algas adheridas a rocas en medio de correntadas feroces.',
        'Posee potentes bufotoxinas en su piel que la defienden de depredadores como serpientes y aves.'
      ],
      fuentes: [
        { titulo: 'Centro Jambatu para la Investigación y Conservación de Anfibios' },
        { titulo: 'Revista Latinoamericana de Herpetología - Redescubrimiento de Atelopus longirostris' },
        { titulo: 'UICN Red List - Atelopus longirostris' }
      ]
    }
  },
  {
    id: 'cutin-de-mindo',
    data: {
      nombre: 'Rana Cutín de Mindo',
      nombreCientifico: 'Pristimantis mindo',
      categoria: 'Anfibios',
      estadoConservacion: 'Vulnerable (VU)',
      estadoTono: 'alerta',
      habitat: 'Sotobosque húmedo de bosque nublado, hojas de arbustos y bromelias bajas',
      alimentacion: 'Insectívora (ortópteros, escarabajillos, hormigas y arácnidos de la hojarasca)',
      imagen: '/images/especies/cutin-de-mindo.jpg',
      altImagen: 'Rana Cutín de Mindo sobre hoja verde del bosque nublado de Pichincha',
      descripcion: 'Pequeña rana endémica de los bosques nublados del valle de Mindo en el Chocó Andino. Posee desarrollo directo: no tiene fase de renacuajo acuático, sino que de sus huevos nacen directamente ranitas diminutas completamente formadas.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Amphibia',
        orden: 'Anura',
        familia: 'Strabomantidae',
        genero: 'Pristimantis'
      },
      caracteristicasFisicas: 'Coloración dorsal altamente polimórfica que varía entre pardo rojizo, oliva y marrón amarillento, a menudo con tubérculos cónicos sobre los párpados y el talón. Ojos con iris cobrizo o dorado cruzado por una franja rojiza oscura. Discos digitales ensanchados en las puntas de los dedos para adherirse a las hojas.',
      tamanoPeso: 'Machos adultos de 18 a 24 mm; hembras de 26 a 33 mm; peso menor a 2 gramos.',
      rasgosIdentificacion: 'Tubérculos cónicos en los párpados; discos dilatados en los dedos; canto nocturno agudo ("chirrido" metálico) emitido desde arbustos entre 1 y 2 metros sobre el suelo.',
      distribucionGeografica: 'Endémica estricta de las estribaciones noroccidentales de Pichincha: valle de Mindo, Tandayapa y cuenca del río Nambillo.',
      rangoAltitudinal: '1.400 a 2.100 msnm en el bosque nublado andino.',
      comportamientoHabitos: 'Nocturna. Durante el día se oculta en la base húmeda de bromelias o bajo musgo en troncos caídos. Al anochecer trepa a las hojas de arbustos para alimentarse y vocalizar.',
      reproduccionCiclo: 'Huevos con desarrollo directo depositados en sitios húmedos terrestres (musgo, hojarasca o axilas de bromelias). No requieren cuerpos de agua libres. De los huevos nacen pequeñas ranitas autónomas de 4 a 5 mm.',
      funcionEcologica: 'Controladora incansable de la microfauna de artrópodos del sotobosque y presa clave para pequeñas serpientes de bosque como las culebras caracoleras.',
      importanciaChocoAndino: 'Especie endémica cuyo nombre científico rinde homenaje a Mindo, capital de la biodiversidad del Chocó Andino.',
      amenazasPrincipales: 'Urbanización y parcelación de tierras en el valle de Mindo, deforestación por tala y aumento de la temperatura ambiental por cambio climático.',
      medidasProteccion: 'Ampliación de reservas naturales privadas y comunitarias, corredores biológicos entre valles y conservación de la cobertura vegetal nativa.',
      datosCuriosos: [
        'Al no tener fase de renacuajo en el agua, sus huevos son cuidados por la humedad ambiental generada por la neblina constante del Chocó Andino.',
        'El género Pristimantis es el grupo de vertebrados terrestres más diverso del planeta, con cientos de especies endémicas en los Andes ecuatorianos.',
        'El color de su piel puede cambiar de tono entre el día y la noche para mejorar su camuflaje.'
      ],
      fuentes: [
        { titulo: 'QCAZ - Base de Datos de Anfibios de Ecuador (PUCE)' },
        { titulo: 'Herpetological Monograph - Diversity of Pristimantis in Western Ecuador' },
        { titulo: 'INABIO - Fichas de Especies Amenazadas de Pichincha' }
      ]
    }
  },
  {
    id: 'rana-cohete',
    data: {
      nombre: 'Rana Cohete del Toachi',
      nombreCientifico: 'Hyloxalus toachi',
      categoria: 'Anfibios',
      estadoConservacion: 'En Peligro (EN)',
      estadoTono: 'riesgo',
      habitat: 'Quebradas rocosas de aguas rápidas, cascadas y bordes de bosque primario y secundario',
      alimentacion: 'Insectívora diurna (pequeños colémbolos, moscas de la orilla, hormigas y escarabajos)',
      imagen: '/images/especies/rana-cohete.jpg',
      altImagen: 'Rana Cohete del Toachi sobre canto rodado al borde de cascada en Chocó Andino',
      descripcion: 'Anfibio diurno y veloz perteneciente a la familia de las ranas dardo, endémico de las vertientes occidentales de Pichincha. Es célebre por el cuidado parental dedicado: los machos transportan a sus renacuajos sobre la espalda.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Chordata',
        clase: 'Amphibia',
        orden: 'Anura',
        familia: 'Dendrobatidae',
        genero: 'Hyloxalus'
      },
      caracteristicasFisicas: 'Cuerpo compacto y musculoso adaptado para saltos rápidos y natación en torrentes. Dorso marrón oliváceo o café oscuro con una marcada línea oblicua de color crema o plateado que va desde la ingle hasta el ojo. Garganta y pecho grisáceos en machos; superficie ventral blanca o amarillenta.',
      tamanoPeso: 'Machos de 20 a 26 mm; hembras de 24 a 31 mm; peso aproximado de 2 a 4 gramos.',
      rasgosIdentificacion: 'Franja lateral clara nítida en el costado; saltos rápidos y potentes como un proyectil ("cohete") hacia el agua al menor peligro; machos que cargan renacuajos en el dorso.',
      distribucionGeografica: 'Endémica de la cuenca del río Toachi y estribaciones del Chocó Andino en las provincias de Pichincha, Santo Domingo y Cotopaxi.',
      rangoAltitudinal: '800 a 2.200 msnm a lo largo de arroyos andinos occidentales.',
      comportamientoHabitos: 'Diurna. Muy activa durante las horas de sol y llovizna suave. Se asolea sobre piedras húmedas cerca de cascadas y se zambulle en aguas turbulentas si se siente amenazada.',
      reproduccionCiclo: 'Puesta de 15 a 30 huevos en hojarasca húmeda junto al arroyo. El macho cuida la puesta y, cuando eclosionan, los renacuajos suben a su espalda ayudados por una secreción mucosa para ser llevados hasta pozas de agua limpia.',
      funcionEcologica: 'Conector ecológico entre la hojarasca terrestre y el ecosistema fluvial montano; regula poblaciones de insectos acuáticos y riparios.',
      importanciaChocoAndino: 'Especie endémica altamente amenazada que representa la singularidad evolutiva de las cuencas fluviales del noroccidente de Pichincha.',
      amenazasPrincipales: 'Contaminación de arroyos por vertidos agroindustriales y domésticos, represamiento de quebradas, deforestación de márgenes ribereños y sequías prolongadas.',
      medidasProteccion: 'Restauración de riberas fluviales con vegetación nativa, ordenamiento hídrico y creación de microrreservas ribereñas.',
      datosCuriosos: [
        'A diferencia de sus parientes las ranas dardo venenosas de la Amazonía, no posee veneno letal en la piel; su defensa es su camuflaje críptico y su asombrosa velocidad de escape.',
        'El padre puede llevar hasta 20 renacuajos apiñados sobre su lomo durante varios días hasta hallar una poza segura libre de peces carnívoros.',
        'Se le llama "cohete" por la trayectoria recta, fulgurante y certera de sus saltos hacia el agua cuando se asusta.'
      ],
      fuentes: [
        { titulo: 'Dendrobatidae de Ecuador - Catálogo de Anfibios PUCE' },
        { titulo: 'Amphibian Species of the World (American Museum of Natural History)' },
        { titulo: 'Libro Rojo de los Anfibios del Ecuador' }
      ]
    }
  },

  // ==========================================
  // 4. INSECTOS (4 especies)
  // ==========================================
  {
    id: 'mariposa-morfo',
    data: {
      nombre: 'Mariposa Morfo Azul',
      nombreCientifico: 'Morpho peleides',
      categoria: 'Insectos',
      estadoConservacion: 'Estable / Preocupación Menor',
      estadoTono: 'ok',
      habitat: 'Interior y bordes de bosques tropicales húmedos y bosques montanos bajos',
      alimentacion: 'En fase adulta se alimenta de jugos de frutas fermentadas, savia de árboles y humedad mineral de suelos',
      imagen: '/images/especies/mariposa-morfo.jpg',
      altImagen: 'Mariposa Morfo Azul posada con alas abiertas mostrando su color azul iridiscente metálico',
      descripcion: 'Uno de los insectos más impresionantes del mundo, famosa por el resplandeciente color azul cobalto de la parte superior de sus alas, producido no por pigmentos químicos sino por la refracción de la luz en microestructuras a escala nanométrica.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Arthropoda',
        clase: 'Insecta',
        orden: 'Lepidoptera',
        familia: 'Nymphalidae',
        genero: 'Morpho'
      },
      caracteristicasFisicas: 'Enorme envergadura alar. La cara dorsal de las alas es de un azul metálico reflectivo con bordes negros; la cara ventral (por debajo) es de color pardo jaspeado con una hilera de grandes ocelos u "ojos de búho" concéntricos que confunden a las aves y depredadores cuando cierra las alas.',
      tamanoPeso: 'Envergadura de alas de 12 a 16 cm; peso de aproximadamente 1 a 1,5 gramos.',
      rasgosIdentificacion: 'Destello azul metálico intermitente durante el vuelo lento y boyante por claros de bosque; ocelos circulares concéntricos pardos en el envés al posarse.',
      distribucionGeografica: 'Común en los valles templados y cálidos del Chocó Andino: Mindo, Pacto, Nanegal y las reservas de Mashpi y Maquipucuna.',
      rangoAltitudinal: '200 a 1.600 msnm en bosques lluviosos y nublados.',
      comportamientoHabitos: 'Diurna y amante de los claros soleados. Los machos patrullan los cursos de los ríos y senderos durante las horas más cálidas del día. Pasan la noche posadas en el envés de hojas grandes con las alas verticalmente cerradas.',
      reproduccionCiclo: 'Metamorfosis completa: huevo verdoso, oruga vellosa con llamativos parches rojos y amarillos, crisálida verde jade y adulto o imago. Las orugas se alimentan de hojas de leguminosas silvestres.',
      funcionEcologica: 'Descomponedora y recicladora de nutrientes al alimentarse de frutas caídas y hongos silvestres; fuente de alimento para aves insectívoras, murciélagos y arañas de bosque.',
      importanciaChocoAndino: 'Emblema del ecoturismo entomológico en los mariposarios educativos de Mindo y símbolo de la exuberancia de la selva nublada de Pichincha.',
      amenazasPrincipales: 'Uso de agroquímicos en plantaciones colindantes, deforestación de plantas hospederas de las orugas y recolección comercial ilegal.',
      medidasProteccion: 'Cría sustentable en mariposarios autorizados con fines educativos y de conservación, y preservación de corredores florales silvestres.',
      datosCuriosos: [
        'El color azul de sus alas no es una pintura o tinte químico: es coloración estructural creada por escamas microscópicas que reflejan longitudes de onda de luz azul.',
        'Tiene sensores del gusto ubicados en sus patas que le permiten "saborear" la fruta sobre la que se posa.',
        'Al cerrar las alas parece una hoja seca muerta con ojos falsos, desapareciendo visualmente ante la mirada de las aves en una fracción de segundo.'
      ],
      fuentes: [
        { titulo: 'Mariposas del Ecuador - Museo Ecuatoriano de Ciencias Naturales' },
        { titulo: 'Butterflies of the World (D’Abrera)' },
        { titulo: 'Mariposario de Mindo - Guía Educativa de Lepidópteros' }
      ]
    }
  },
  {
    id: 'mariposa-cristal',
    data: {
      nombre: 'Mariposa Alas de Cristal',
      nombreCientifico: 'Greta oto',
      categoria: 'Insectos',
      estadoConservacion: 'Estable / Preocupación Menor',
      estadoTono: 'ok',
      habitat: 'Sotobosque sombreado y húmedo de bosques montanos nublados',
      alimentacion: 'Néctar de flores compuestas (Asteraceae) y boragináceas; las orugas consumen hojas de solanáceas tóxicas',
      imagen: '/images/especies/mariposa-cristal.jpg',
      altImagen: 'Mariposa Alas de Cristal posada sobre flor silvestre mostrando sus alas transparentes en Chocó Andino',
      descripcion: 'Una de las maravillas visuales más sorprendentes de la naturaleza: una mariposa cuyas alas son casi totalmente transparentes como el vidrio fino, lo que le permite camuflarse en el aire y confundirse con el fondo del bosque.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Arthropoda',
        clase: 'Insecta',
        orden: 'Lepidoptera',
        familia: 'Nymphalidae',
        genero: 'Greta'
      },
      caracteristicasFisicas: 'La membrana de sus alas carece de las escamas pigmentadas comunes en otros lepidópteros, dejando el tejido alar completamente transparente y antirreflectante. Los bordes de las alas están delineados por un marco marrón oscuro o anaranjado con una franja blanca transversal.',
      tamanoPeso: 'Envergadura de alas de 5,5 a 6,5 cm; peso muy ligero de 0,15 a 0,3 gramos.',
      rasgosIdentificacion: 'Alas transparentes como cristal sin escamas; marco perimetral castaño rojizo; vuelo pausado e ingrávido en zonas sombreadas del bosque.',
      distribucionGeografica: 'Abundante en el bosque nublado del Chocó Andino: senderos de Mindo, Tandayapa, Nanegalito y Reserva Bellavista.',
      rangoAltitudinal: '800 a 2.400 msnm en bosques montanos húmedos.',
      comportamientoHabitos: 'Diurna de sotobosque. Vuela lentamente a baja altura entre helechos y arbustos. Los machos absorben alcaloides de flores para producir feromonas y volverse químicamente tóxicos frente a depredadores.',
      reproduccionCiclo: 'Pone huevos diminutos en el envés de hojas de plantas del género Cestrum (Solanaceae). Las orugas acumulan alcaloides tóxicos que permanecen en el cuerpo de la mariposa adulta para ahuyentar a las aves.',
      funcionEcologica: 'Polinizadora de flores silvestres del sotobosque andino y ejemplo biológico supremo de adaptación morfológica por transparencia.',
      importanciaChocoAndino: 'Especie modelo muy apreciada en turismo de observación y fotografía macro en las reservas del noroccidente de Pichincha.',
      amenazasPrincipales: 'Destrucción de plantas hospederas del sotobosque por desbroce y desecamiento de cañadas húmedas.',
      medidasProteccion: 'Protección de quebradas sombreadas y vegetación baja en reservas ecológicas.',
      datosCuriosos: [
        'Sus alas tienen microestructuras nanoscópicas cónicas que impiden el reflejo de la luz, volviéndolas invisibles incluso bajo la luz solar directa.',
        'Los alcaloides que consume de oruga la hacen de sabor tan amargo y tóxico que las aves aprenden a no volver a atacarla.',
        'Puede volar distancias de varios kilómetros en migraciones locales estacionales siguiendo la floración de arbustos andinos.'
      ],
      fuentes: [
        { titulo: 'Journal of Experimental Biology - Nanostructure and Transparency in Greta oto' },
        { titulo: 'Guía de Lepidópteros Neotropicales - Instituto Smithsoniano' },
        { titulo: 'BioWeb Ecuador - Sección Entomología (PUCE)' }
      ]
    }
  },
  {
    id: 'escarabajo-hercules',
    data: {
      nombre: 'Escarabajo Hércules Ecuatoriano',
      nombreCientifico: 'Dynastes hercules ecuatorianus',
      categoria: 'Insectos',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Bosques montanos húmedos con abundancia de troncos caídos en descomposición',
      alimentacion: 'En fase adulta consume savia de árboles y frutas caídas en fermentación; las larvas devoran madera podrida',
      imagen: '/images/especies/escarabajo-hercules.jpg',
      altImagen: 'Escarabajo Hércules macho con cuernos torácicos imponentes en el Chocó Andino',
      descripcion: 'Uno de los coleópteros más grandes y fuertes del planeta tierra. Los machos desarrollan cuernos cefálicos y torácicos descomunales que utilizan como tenazas para combatir por territorio y parejas en los troncos del bosque.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Arthropoda',
        clase: 'Insecta',
        orden: 'Coleoptera',
        familia: 'Scarabaeidae',
        genero: 'Dynastes'
      },
      caracteristicasFisicas: 'Dimorfismo sexual extremo. Los machos adultos poseen dos cuernos masivos: uno torácico curvado hacia abajo con pelos aterciopelados amarillos y otro cefálico curvado hacia arriba. Élitros de color verde oliva o amarillento con puntos negros que cambian de tonalidad con la humedad ambiental. Las hembras carecen de cuernos y presentan un cuerpo marrón rugoso.',
      tamanoPeso: 'Machos pueden alcanzar hasta 15 a 17 cm de largo total (incluyendo cuernos); peso de hasta 80 a 100 gramos en larvas y 40 gramos en adultos.',
      rasgosIdentificacion: 'Cuernos gigantescos en machos que superan la longitud del resto de su cuerpo; élitros amarillentos con motas negras; vuelo pesado y sonoro al atardecer.',
      distribucionGeografica: 'Vertientes boscosas de Mindo, Mashpi, Pacto, Nanegal y cuenca del río Guayllabamba.',
      rangoAltitudinal: '300 a 1.900 msnm en bosques lluviosos y premontanos.',
      comportamientoHabitos: 'Crepuscular y nocturno. Pasa el día oculto bajo troncos podridos o corteza suelta. Los machos entablan combates feroces levantando y arrojando al oponente fuera del tronco.',
      reproduccionCiclo: 'Ciclo largo: la hembra pone huevos en madera descompuesta. Las larvas (enormes gusanos blancos) se alimentan durante 1,5 a 2 años de celulosa podrida antes de formar una celda pupal y emerger como adultos.',
      funcionEcologica: 'Descomponedor e ingenierio de nutrientes primario: tritura y transforma toneladas de madera muerta en suelo fértil para el bosque.',
      importanciaChocoAndino: 'Pieza clave en el ciclo del carbono del Chocó Andino y atractivo en ferias científicas de biodiversidad escolar.',
      amenazasPrincipales: 'Eliminación indiscriminada de madera muerta en bosques productivos, captura para coleccionismo internacional y pesticidas.',
      medidasProteccion: 'Regulación del comercio de escarabajos bajo normativa del Ministerio del Ambiente, y conservación de troncos caídos en reservas.',
      datosCuriosos: [
        'Puede levantar objetos que superan cientos de veces su propio peso corporal, lo que le otorga el título de uno de los animales más fuertes del reino animal.',
        'El color de sus alas protectoras (élitros) cambia de verde amarillento a negro profundo en cuestión de minutos si el ambiente se vuelve muy húmedo.',
        'Su larva es más pesada y voluminosa que el escarabajo adulto final.'
      ],
      fuentes: [
        { titulo: 'Coleópteros del Ecuador - Museo de Zoología QCAZ' },
        { titulo: 'The Dynastinae of the World (Ratcliffe & Cave)' },
        { titulo: 'Revista Ecuatoriana de Entomología' }
      ]
    }
  },
  {
    id: 'abeja-orquideas',
    data: {
      nombre: 'Abeja de las Orquídeas',
      nombreCientifico: 'Euglossa dilemma',
      categoria: 'Insectos',
      estadoConservacion: 'Estable / Preocupación Menor',
      estadoTono: 'ok',
      habitat: 'Bosques montanos húmedos y nublados con alta densidad de orquídeas epífitas',
      alimentacion: 'Néctar y polen de flores diversas; los machos recolectan sustancias aromáticas y aceites volátiles de orquídeas',
      imagen: '/images/especies/abeja-orquideas.jpg',
      altImagen: 'Abeja de las Orquídeas con brillante cuerpo metálico verde esmeralda en vuelo sobre flor',
      descripcion: 'Insecto joya del Chocó Andino, resplandeciente por su cuerpo metálico de color verde esmeralda o azul iridiscente. Es el socio mutualista imprescindible para la polinización y supervivencia de las orquídeas más complejas del bosque.',
      clasificacion: {
        reino: 'Animalia',
        filo: 'Arthropoda',
        clase: 'Insecta',
        orden: 'Hymenoptera',
        familia: 'Apidae',
        genero: 'Euglossa'
      },
      caracteristicasFisicas: 'Exoesqueleto brillante con reflejos metálicos verde esmeralda, bronce o zafiro. Lengua (glosa) extraordinariamente larga, que en reposo se pliega bajo el cuerpo y puede superar la longitud total del insecto. Las patas traseras de los machos están hinchadas formando esponjas y cavidades colectoras de fragancias.',
      tamanoPeso: '11 a 17 mm de largo; peso aproximado de 0,1 a 0,2 gramos.',
      rasgosIdentificacion: 'Cuerpo verde metálico brillante reflectivo; vuelo veloz zumbante con giros instantáneos; lengua extremadamente larga extendida para extraer néctar en flores profundas.',
      distribucionGeografica: 'Ampliamente distribuida en todo el Chocó Andino: Mindo, Mashpi, Nanegalito, Pacto y Calacalí.',
      rangoAltitudinal: '200 a 2.200 msnm en bosques montanos y estribaciones occidentales.',
      comportamientoHabitos: 'Diurna y solitaria (no forma colmenas con reina como las abejas melíferas). Los machos visitan orquídeas exclusivamente para raspar y recolectar esencias aromáticas que almacenan en sus patas para crear un "perfume" que atrae a las hembras.',
      reproduccionCiclo: 'Las hembras construyen nidos individuales con resinas vegetales, cera y barro en huecos de madera o termiteros viejos, donde crían a sus larvas con una mezcla de polen y néctar.',
      funcionEcologica: 'Polinizador exclusivo de cientos de especies de orquídeas (géneros Dracula, Stanhopea, Gongora, Coryanthes) que dependen 100% de estas abejas para reproducirse.',
      importanciaChocoAndino: 'Sin las abejas de las orquídeas, la fabulosa riqueza de orquídeas epífitas del Chocó Andino colapsaría en pocas generaciones.',
      amenazasPrincipales: 'Uso de insecticidas agrícolas en cultivos vecinos, pérdida de árboles con resinas para construcción de nidos y deforestación.',
      medidasProteccion: 'Protección de árboles resinosos nativos y siembra de jardines de orquídeas en áreas de conservación.',
      datosCuriosos: [
        'Su lengua puede ser el doble de larga que su propio cuerpo, lo que le permite alcanzar néctar en flores de tubos inaccesibles para cualquier otra abeja.',
        'Los machos pasan semanas mezclando esencias de diferentes flores, resinas y hongos hasta crear una fragancia química única para cortejar.',
        'Pueden volar a velocidades de más de 30 km/h y desplazarse decenas de kilómetros a través del bosque nublado.'
      ],
      fuentes: [
        { titulo: 'Orchid Bees of the Neotropics - Biology and Systematics (Dressler)' },
        { titulo: 'Guía de Polinizadores del Distrito Metropolitano de Quito' },
        { titulo: 'INABIO - Red de Interacciones Planta-Polinizador en Pichincha' }
      ]
    }
  },

  // ==========================================
  // 5. FLORA (4 especies)
  // ==========================================
  {
    id: 'orquidea-andina',
    data: {
      nombre: 'Orquídea Drácula (Cara de Mono)',
      nombreCientifico: 'Dracula simia',
      categoria: 'Flora',
      estadoConservacion: 'Vulnerable (VU)',
      estadoTono: 'alerta',
      habitat: 'Troncos cubiertos de musgo y ramas sombreadas con humedad relativa superior al 85%',
      alimentacion: 'Fotosíntesis y absorción de agua y nutrientes disueltos en la neblina a través de raíces epífitas',
      imagen: '/images/especies/orquidea-andina.jpg',
      altImagen: 'Orquídea Drácula simia con su asombrosa forma de rostro de mono en el Chocó Andino',
      descripcion: 'Una de las flores más insólitas del planeta: una orquídea epífita cuyos pétalos, sépalos y labelo configuran con asombrosa precisión las facciones del rostro de un pequeño mono, despidiendo además una fragancia a naranja madura.',
      clasificacion: {
        reino: 'Plantae',
        filo: 'Tracheophyta',
        clase: 'Liliopsida',
        orden: 'Asparagales',
        familia: 'Orchidaceae',
        genero: 'Dracula'
      },
      familiaBotanica: 'Orchidaceae (Orquídeas)',
      caracteristicasFisicas: 'Planta epífita sin pseudobulbos. Hojas alargadas, coriáceas y erectas de color verde oscuro. Sus flores presentan tres grandes sépalos triangulares que terminan en largas colas delgadas de tono púrpura o marrón rojizo; en el centro, el labelo y la columna forman la silueta facial de un simio.',
      tamanoPeso: 'Planta de 15 a 30 cm de altura; flores de 8 a 15 cm de diámetro incluyendo las colas sépalas.',
      rasgosIdentificacion: 'Patrón facial simiesco central en la flor; tres largas colas filiformes oscuras que parten de los sépalos; hábito epífito en árboles cubiertos de briófitas.',
      distribucionGeografica: 'Endémica de los bosques montanos muy húmedos del noroccidente de Ecuador: Nanegal, Mindo, Pacto y estribaciones del volcán Pichincha.',
      rangoAltitudinal: '1.200 a 2.200 msnm en el corazón del bosque de niebla.',
      comportamientoHabitos: 'Crecimiento epífito sobre cortezas rugosas de árboles maduros, orientada hacia laderas sombreadas donde la niebla se condensa constantemente.',
      reproduccionCiclo: 'Polinización por engaño: mimetiza el olor y la textura de hongos silvestres para atraer pequeñas moscas del vinagre y abejas especializadas que transfieren las polinias.',
      funcionEcologica: 'Contribuye a la captación de agua atmosférica en el dosel y mantiene complejas redes simbióticas con hongos micorrízicos del bosque nublado.',
      importanciaChocoAndino: 'Especie bandera del ecoturismo botánico de Pichincha; Quito y el Chocó Andino son reconocidos como la "Capital de las Orquídeas" con más de 4.000 especies documentadas en Ecuador.',
      amenazasPrincipales: 'Extracción ilegal por coleccionistas botánicos inescrupulosos, tala de árboles hospederos centenarios y alteración del microclima por calentamiento global.',
      medidasProteccion: 'Prohibición estricta de recolección silvestre, cultivo in vitro en orquidearios científicos autorizados y protección de su hábitat en reservas privadas.',
      caracteristicasBotanicas: {
        hojas: 'Erectas, coriáceas, de color verde intenso, sin pseudobulbos de almacenamiento.',
        flores: 'Sépalos extendidos con colas alargadas oscuras; labelo cóncavo que simula la boca y nariz de un mono.',
        frutosSemillas: 'Cápsula que libera millones de semillas microscópicas transportadas por el viento como polvo fino.',
        troncoRaices: 'Raíces aéreas cubiertas por velamen esponjoso que atrapa el agua de la neblina.'
      },
      condicionesCrecimiento: 'Requiere sombra densa (luz indirecta filtrada), ventilación constante de aire fresco y temperaturas frescas entre 12 y 20 °C con humedad permanente.',
      relacionOrganismos: 'Simbiosis obligada con hongos micorrizas para germinar sus semillas y mutualismo con dípteros y abejas polinizadoras.',
      datosCuriosos: [
        'El nombre del género "Dracula" significa "pequeño dragón" en latín, en referencia a las largas colas de los sépalos que parecen los colmillos del conde Drácula.',
        'El epíteto "simia" hace referencia a su increíble parecido con la cara de un mono capuchino.',
        'Despide un aroma cítrico muy agradable que recuerda a naranjas maduras recién peladas.'
      ],
      fuentes: [
        { titulo: 'Asociación Ecuatoriana de Orquideología - Guía de Especies' },
        { titulo: 'Monografía del Género Dracula (Luer, Icones Pleurothallidinarum)' },
        { titulo: 'Jardín Botánico de Quito - Colección Nacional de Orquídeas' }
      ]
    }
  },
  {
    id: 'bromelia-gigante',
    data: {
      nombre: 'Bromelia Epífita del Chocó',
      nombreCientifico: 'Tillandsia complanata',
      categoria: 'Flora',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Copas, ramas gruesas y troncos verticales de árboles altos en el dosel nublado',
      alimentacion: 'Fotosíntesis y absorción de nutrientes a través de escamas foliares (tricomas) que capturan polvo mineral y agua de lluvia',
      imagen: '/images/especies/bromelia-gigante.jpg',
      altImagen: 'Bromelia Epífita formando roseta tanque con hojas rojizas en árbol del Chocó Andino',
      descripcion: 'Planta epífita fascinante que crece en las alturas de los árboles centenarios formando un "tanque" o cisterna natural entre sus hojas, creando un microecosistema acuático en el dosel que sirve de hogar a ranas, insectos y aves.',
      clasificacion: {
        reino: 'Plantae',
        filo: 'Tracheophyta',
        clase: 'Liliopsida',
        orden: 'Poales',
        familia: 'Bromeliaceae',
        genero: 'Tillandsia'
      },
      familiaBotanica: 'Bromeliaceae (Bromelias)',
      caracteristicasFisicas: 'Roseta densa y compacta de hojas acintadas arqueadas de color verde vivo con tintes púrpura rojizos causados por la radiación solar. Produce múltiples escapos florales aplanados de color rojo brillante con flores violetas o tubulares púrpuras.',
      tamanoPeso: 'Roseta de 40 a 70 cm de diámetro; espigas florales de 20 a 40 cm de largo.',
      rasgosIdentificacion: 'Roseta en forma de embudo que almacena agua de lluvia; múltiples inflorescencias delgadas de color carmín; no es parásita: utiliza las ramas solo como soporte físico.',
      distribucionGeografica: 'Abundante en todo el Chocó Andino: Mindo, Tandayapa, Nanegal, Nono, Pacto y Maquipucuna.',
      rangoAltitudinal: '800 a 3.200 msnm en bosques montanos andinos.',
      comportamientoHabitos: 'Crecimiento epífito sobre horquetas y ramas iluminadas del dosel. Forma raíces de anclaje tenaces que se aferran fuertemente a la corteza.',
      reproduccionCiclo: 'Polinizada principalmente por colibríes atraídos por las espigas rojas. Produce cápsulas secas con semillas provistas de vilanos plumosos que flotan en el viento como paracaídas.',
      funcionEcologica: 'Oasis vertical: una sola bromelia puede almacenar varios litros de agua en las alturas del bosque, albergando renacuajos, larvas acuáticas y suministrando agua de beber al oso de anteojos y aves.',
      importanciaChocoAndino: 'Ingeniera del ecosistema del dosel andino; sostiene una red trófica de invertebrados y anfibios que jamás tocan el suelo del bosque.',
      amenazasPrincipales: 'Tala de árboles viejos donde habita y recolección para adornos navideños en algunas zonas periurbanas.',
      medidasProteccion: 'Prohibición de extracción silvestre y protección de árboles con gran carga de epífitas en reservas forestales.',
      caracteristicasBotanicas: {
        hojas: 'Coriáceas, lisas por el haz con tricomas absorbentes especializados en la base del embudo.',
        flores: 'Tubulares de color violeta intenso protegidas por brácteas florales rojizas aplanadas.',
        frutosSemillas: 'Cápsulas alargadas que liberan semillas con plumón sedoso dispersadas por corrientes de aire.',
        troncoRaices: 'Raíces alambrinas no absorbentes cuya función única es amarrarse a la corteza del árbol soporte.'
      },
      condicionesCrecimiento: 'Buena luminosidad en el estrato medio y alto del bosque, abundante humedad ambiental y lluvia frecuente.',
      relacionOrganismos: 'Alberga renacuajos de ranas arborícolas, provee alimento al oso andino que come el cogollo tierno de sus bases, y atrae a colibríes para polinización.',
      datosCuriosos: [
        'No absorbe el agua por sus raíces como la mayoría de plantas terrestres, sino a través de pelos microscópicos en sus hojas llamados tricomas.',
        'Los científicos han encontrado más de 250 especies diferentes de microorganismos e insectos viviendo en el agua acumulada dentro de una sola bromelia.',
        'El oso de anteojos trepa más de 20 metros para arrancar estas bromelias y comer su corazón tierno rico en azúcares.'
      ],
      fuentes: [
        { titulo: 'Bromeliaceae del Ecuador - Flora of Ecuador (Smith & Downs)' },
        { titulo: 'Epífitas del Chocó Andino - Centro de Investigaciones Científicas de Mindo' },
        { titulo: 'Missouri Botanical Garden - Tropicos Database' }
      ]
    }
  },
  {
    id: 'helecho-arboreo',
    data: {
      nombre: 'Helecho Arbóreo Gigante',
      nombreCientifico: 'Cyathea caracasana',
      categoria: 'Flora',
      estadoConservacion: 'Casi Amenazado / Apéndice II CITES',
      estadoTono: 'alerta',
      habitat: 'Estrato medio de bosques nublados primarios, cañadas húmedas y laderas con neblina',
      alimentacion: 'Fotosíntesis y absorción de nutrientes a través de un denso manto de raíces adventicias aéreas',
      imagen: '/images/especies/helecho-arboreo.jpg',
      altImagen: 'Helecho Arbóreo Gigante con su tronco fibroso y copa de frondas verdes en Chocó Andino',
      descripcion: 'Verdadero fósil viviente de los bosques nublados andinos: un helecho con porte de árbol que puede alcanzar más de 12 metros de altura, dominando el paisaje prehistórico de las cañadas del Chocó Andino.',
      clasificacion: {
        reino: 'Plantae',
        filo: 'Pteridophyta',
        clase: 'Polypodiopsida',
        orden: 'Cyatheales',
        familia: 'Cyatheaceae',
        genero: 'Cyathea'
      },
      familiaBotanica: 'Cyatheaceae (Helechos Arbóreos)',
      caracteristicasFisicas: 'Tronco fibroso columnar erecto formado por la acumulación de bases de hojas viejas y una densa red de raíces aéreas entrelazadas. En la corona superior se despliegan frondas bipinnadas o tripinnadas gigantescas de 2 a 3,5 metros de longitud con escamas doradas en los peciolos.',
      tamanoPeso: 'Altura de 6 a 12 metros; diámetro del tronco de 15 a 30 cm; frondas de más de 3 metros de largo.',
      rasgosIdentificacion: 'Tronco esbelto fibroso cubierto de cicatrices foliares y raíces aéreas oscuras; báculos ("colas de mono") tiernos enrollados en espiral en el ápice protegidos por escamas pardas.',
      distribucionGeografica: 'Cañadas y laderas húmedas de Nanegalito, Mindo, Tandayapa, Pacto y Reserva Mashpi.',
      rangoAltitudinal: '1.000 a 2.800 msnm en bosques montanos.',
      comportamientoHabitos: 'Crecimiento lento (apenas 2 a 5 cm por año). Prospera bajo el dosel protector de árboles altos en sitios con saturación permanente de humedad.',
      reproduccionCiclo: 'Reproducción por esporas microscópicas producidas en soros circulares protegidos en el envés de las frondas fértiles, dispersadas por las corrientes de viento de los cañones.',
      funcionEcologica: 'Regulador térmico e hídrico del sotobosque: su tronco fibroso y húmedo es el sustrato preferido para cientos de orquídeas miniatura, musgos y hepáticas.',
      importanciaChocoAndino: 'Estructura la arquitectura vegetal del bosque de niebla y previene la erosión y derrumbes en las pendientes escarpadas de la cordillera.',
      amenazasPrincipales: 'Tala para uso de su tronco fibroso como sustrato comercial para orquídeas ("chachi") y apertura de potreros ganaderos.',
      medidasProteccion: 'Inclusión en el Apéndice II de CITES que prohíbe su comercialización internacional, y campañas para prohibir el uso de fibra de helecho en jardinería.',
      caracteristicasBotanicas: {
        hojas: 'Grandes frondas compuestas de hasta 3 metros de largo que se abren desenrollándose en espiral desde el centro.',
        flores: 'No produce flores ni semillas (es una planta vascular sin semilla que se reproduce por esporas).',
        frutosSemillas: 'Soros globosos ubicados en el envés de los foliolos que contienen esporangios.',
        troncoRaices: 'Tronco falso formado por tejido vascular reforzado por un denso cilindro de raíces aéreas adventicias.'
      },
      condicionesCrecimiento: 'Suelos ricos en materia orgánica, sombra parcial, neblina continua y protección contra vientos secos desecantes.',
      relacionOrganismos: 'Su tronco funciona como un jardín vertical natural albergando orquídeas, helechos de película delgada y nidos de aves insectívoras.',
      datosCuriosos: [
        'Los helechos arbóreos ya poblaban la Tierra hace más de 300 millones de años, mucho antes de que existieran los dinosaurios o las plantas con flores.',
        'Los brotes jóvenes enrollados se conocen popularmente en el campo andino como "churos" o "cabezas de mono".',
        'Su tronco no tiene madera verdadera como los árboles convencionales; no tiene anillos de crecimiento y se mantiene en pie gracias a un corsé de raíces exteriores entrelazadas.'
      ],
      fuentes: [
        { titulo: 'Helechos del Ecuador - Catálogo de Plantas Vasculares (Jørgensen & León-Yánez)' },
        { titulo: 'Flora of Ecuador - Cyatheaceae (Tryon)' },
        { titulo: 'CITES - Guía de Identificación de Helechos Arbóreos Amenazados' }
      ]
    }
  },
  {
    id: 'palma-pambil',
    data: {
      nombre: 'Palma Pambil (Palma Caminadora)',
      nombreCientifico: 'Iriartea deltoidea',
      categoria: 'Flora',
      estadoConservacion: 'Preocupación Menor (LC)',
      estadoTono: 'ok',
      habitat: 'Laderas de bosque pluvial y bosque montano bajo del Chocó Andino',
      alimentacion: 'Fotosíntesis y absorción profunda de minerales y agua a través de un imponente cono de raíces zancudas',
      imagen: '/images/especies/palma-pambil.jpg',
      altImagen: 'Palma Pambil con su cono de raíces zancudas y tronco liso en bosque del Chocó Andino',
      descripcion: 'La reina del dosel del Chocó Andino: una palma majestuosa de hasta 30 metros de altura, famosa por su asombroso cono cónico de raíces aéreas o zancudas espinosas que emergen de la base del tronco elevándolo sobre el suelo.',
      clasificacion: {
        reino: 'Plantae',
        filo: 'Tracheophyta',
        clase: 'Liliopsida',
        orden: 'Arecales',
        familia: 'Arecaceae',
        genero: 'Iriartea'
      },
      familiaBotanica: 'Arecaceae (Palmas)',
      caracteristicasFisicas: 'Tronco solitario, liso, recto y cilíndrico de color grisáceo que a menudo presenta un ensanchamiento globular en la parte media. En la base exhibe un cono de hasta 2 metros de altura formado por cientos de raíces zancudas duras y punzantes. Copa con 4 a 8 frondas pinadas de foliolos deltoides (en forma de abanico rasgado) dispuestos en múltiples planos.',
      tamanoPeso: 'Altura de 20 a 35 metros; diámetro de tronco de 25 a 40 cm; hojas de 4 a 6 metros de largo.',
      rasgosIdentificacion: 'Cono denso de raíces zancudas en la base con pequeñas espinas; tronco con engrosamiento en la mitad; foliolos con extremo aserrado que parecen aletas de pez.',
      distribucionGeografica: 'Bosques subtropicales y montanos del Chocó Andino: Mashpi, Pacto, Nanegal y estribaciones del Guayllabamba.',
      rangoAltitudinal: '100 a 1.500 msnm en bosques lluviosos occidentales.',
      comportamientoHabitos: 'Árbol emergente del dosel forestal. Sus raíces zancudas le permiten afirmarse en laderas empinadas propensas a deslaves y superar troncos caídos.',
      reproduccionCiclo: 'Inflorescencias colgantes en forma de cola de caballo protegidas por brácteas con forma de cuerno. Produce miles de frutos globosos amarillentos de 2 cm que son dispersados por aves y mamíferos.',
      funcionEcologica: 'Pilar nutricional del bosque: sus frutos abundantes son el alimento predilecto de tucanes, pavas de monte, monos capuchinos, pecaríes y guantas durante la época de escasez.',
      importanciaChocoAndino: 'Elemento dominante de la estructura forestal del Chocó Andino; su madera externa ("chonta de pambil") ha sido empleada por milenios por pueblos ancestrales por su dureza incorruptible.',
      amenazasPrincipales: 'Tala selectiva por su madera de alta resistencia para postes y pisos, y deforestación para monocultivos.',
      medidasProteccion: 'Manejo forestal sostenible, veda de tala en pendientes pronunciadas y conservación en reservas protegidas del Chocó Andino.',
      caracteristicasBotanicas: {
        hojas: 'Grandes frondas curvadas con foliolos asimétricos deltoideos con bordes dentados dispuestos en abanico tridimensional.',
        flores: 'Inflorescencias ramificadas que brotan debajo del capitel foliar con flores masculinas y femeninas.',
        frutosSemillas: 'Drupas globosas de color amarillo verdoso al madurar con pulpa fibrosa comestible para la fauna.',
        troncoRaices: 'Madera periférica extremadamente densa y negra; cono basal de raíces adventicias resistentes a la torsión mecánica.'
      },
      condicionesCrecimiento: 'Alta pluviosidad, suelos profundos con buen drenaje y espacio en el dosel para recibir luz solar plena.',
      relacionOrganismos: 'Alimenta a docenas de especies de fauna silvestre del Chocó Andino y sus raíces zancudas crean madrigueras para armadillos y pequeños mamíferos.',
      datosCuriosos: [
        'Las raíces zancudas crecen hacia el lado donde hay más luz o suelo firme, dando la impresión de que la palma "camina" lentamente a lo largo de décadas para acomodarse.',
        'La madera de la parte externa del tronco es tan dura y densa que no flota en el agua y desafía a los clavos comunes.',
        'Una sola palma madura puede producir más de 10.000 frutos en una sola fructificación, atrayendo a centenares de aves al dosel.'
      ],
      fuentes: [
        { titulo: 'Palmeras del Ecuador - Guía de Campo (Borchsenius, Pedersen & Balslev)' },
        { titulo: 'Árboles del Chocó Ecuatoriano - Herbario Nacional de Ecuador' },
        { titulo: 'Fieldiana: Botany - Systematics of the genus Iriartea' }
      ]
    }
  }
];

export const categoriasEspecies = ['Todas', 'Aves', 'Mamíferos', 'Anfibios', 'Insectos', 'Flora'] as const;
