window.PORTFOLIO_EDITORIAL = {
  sizes: {
    marbellaBuilding: [1672, 941],
    marbellaBim: [1047, 662],
    marbellaCommon123: [1879, 442],
    marbellaGround123: [3500, 887],
    marbellaTypologies: [3500, 1228],
    marbellaTypology1d: [1680, 1672],
    marbellaTypology2d: [1680, 1672],
    marbellaBlocksDiagram: [277, 496],
    marbellaSectioned: [2400, 1663],
    marbellaTerraces: [2400, 1425],
    cedacerosGroundPlan: [2807, 1985],
    cedacerosGroundView01: [1578, 997],
    cedacerosGroundView02: [1579, 996],
    cedacerosDetail: [2048, 1280],
    cedacerosLiving2dA: [2200, 1228],
    cedacerosPlan2dA: [2200, 1556],
    cedacerosLiving2dB: [2200, 1228],
    cedacerosPlan2dB: [2200, 1556],
    castellanaBathA: [1731, 909],
    castellanaLivingCompleteA: [1734, 907],
    castellanaPreviousA: [2482, 1755],
    castellanaReformedA: [2482, 1755],
    castellanaFinishesA: [3509, 2482],
    castellanaDetailsA: [3509, 2482],
    castellanaLivingB: [1647, 955],
    castellanaRoomB: [1663, 946],
    castellanaPreviousB: [2482, 1755],
    castellanaReformedB: [2482, 1755],
  },
  projects: {
    marbella: {
      headline: 'Doce edificios, un solo conjunto',
      chapters: [
        {
          title: 'Del conjunto al edificio',
          text: 'El complejo reúne cerca de 300 alojamientos distribuidos en doce edificios. Los espacios exteriores dan continuidad al conjunto y enlazan el alojamiento con las zonas comunes y asistenciales. Los primeros tres bloques permiten leer esa relación desde la implantación hasta sus plantas de acceso.',
          layout: 'drawings',
          groups: [
            [['marbellaBlocksDiagram', 'Posición de los bloques 1, 2 y 3', 'isasi-location-diagram']],
            [['marbellaGround123', 'Plantas de acceso · bloques 1, 2 y 3']],
            [['marbellaCommon123', 'Niveles inferiores · bloques 1, 2 y 3']],
          ],
        },
        {
          title: 'Un edificio, distintas formas de alojarse',
          text: 'Al acercarse a un edificio tipo, se aprecia qué tienen en común los recorridos y cómo cambia la distribución al pasar de un alojamiento de un dormitorio a otro de dos. La planta de conjunto sitúa cada variante antes de leerla en detalle.',
          groups: [
            [['marbellaBuilding', 'Vista del edificio tipo', 'isasi-panorama']],
            [['marbellaTypologies', 'Planta residencial tipo']],
            [['marbellaTypology1d', 'Alojamiento de un dormitorio'], ['marbellaTypology2d', 'Alojamiento de dos dormitorios']],
          ],
        },
        {
          title: 'Utilización de Revit',
          text: 'Durante el Proyecto Básico y el Proyecto de Ejecución, un modelo central en Revit reunía los modelos vinculados de los doce edificios. El equipo podía desarrollar cada bloque por separado y comprobar su posición en el conjunto. Las axonometrías del bloque 1 acercan el modelo a la escala de las terrazas, las viviendas y el aparcamiento.',
          layout: 'model',
          groups: [
            [['marbellaBim', 'Modelo BIM del conjunto']],
            [['marbellaTerraces', 'Bloque 1 · Axonometría de las terrazas'], ['marbellaSectioned', 'Bloque 1 · Axonometría seccionada']],
          ],
        },
      ],
    },
    'cedaceros-9': {
      headline: 'De la calle al interior',
      chapters: [
        {
          title: 'Entrar y quedarse',
          text: 'Tras la fachada de Cedaceros, la planta baja reúne el acceso, la recepción y los espacios comunes de las 22 viviendas. La planta sitúa esas piezas. Las vistas interiores muestran cómo la luz, los materiales y el mobiliario acompañan el recorrido.',
          layout: 'drawings',
          groups: [
            [['cedacerosGroundPlan', 'Organización de la planta baja']],
            [['cedacerosGroundView01', 'Vista de las zonas comunes'], ['cedacerosGroundView02', 'Segunda vista de la planta baja']],
          ],
        },
        {
          title: 'Dos maneras de distribuir la vivienda',
          text: 'Las tipologías 2dA y 2dB permiten pasar de la escala del edificio a la del salón. Cada planta se lee junto a su vista interior para situar la estancia dentro de la vivienda y entender las relaciones con los espacios contiguos.',
          groups: [
            [['cedacerosPlan2dA', 'Planta de la vivienda 2dA'], ['cedacerosLiving2dA', 'Salón de la vivienda 2dA']],
            [['cedacerosPlan2dB', 'Planta de la vivienda 2dB'], ['cedacerosLiving2dB', 'Salón de la vivienda 2dB']],
          ],
        },
        {
          title: 'De la barra al taller',
          text: 'El último paso lleva el recorrido al mobiliario a medida. La barra y el copero de planta baja se desarrollaron desde su posición en el espacio hasta los encuentros, los materiales y los dibujos de fabricación. Revit y SketchUp formaron parte del trabajo de modelado y documentación del proyecto de ejecución y del interiorismo.',
          layout: 'model',
          groups: [
            [['cedacerosDetail', 'Detalle de la barra y el copero']],
          ],
        },
      ],
    },
    'castellana-a-b': {
      headline: 'Dos viviendas, dos maneras de reformar',
      chapters: [
        {
          title: 'Castellana A · Encadenar estancias',
          text: 'La primera vivienda se entiende comparando las plantas de antes y después. En la reforma, las curvas enlazan las estancias y las celosías y los revestimientos de madera dan continuidad al recorrido. El salón y el baño muestran cómo esa idea cambia de escala.',
          layout: 'drawings',
          groups: [
            [['castellanaPreviousA', 'Castellana A · Planta del estado previo'], ['castellanaReformedA', 'Castellana A · Planta reformada']],
            [['castellanaLivingCompleteA', 'Castellana A · Vista completa del salón']],
            [['castellanaBathA', 'Castellana A · Baño']],
          ],
        },
        {
          title: 'Castellana B · Trabajar en longitud',
          text: 'En la segunda vivienda, la planta reformada conserva un trazado más ortogonal. Las carpinterías, los panelados y el mobiliario integrado acompañan el desarrollo longitudinal de las piezas. La planta y las vistas muestran cómo se reconoce ese orden desde distintas estancias.',
          groups: [
            [['castellanaLivingB', 'Castellana B · Salón', 'isasi-panorama']],
            [['castellanaPreviousB', 'Castellana B · Planta del estado previo'], ['castellanaReformedB', 'Castellana B · Planta reformada']],
            [['castellanaRoomB', 'Castellana B · Vista de la sala']],
          ],
        },
        {
          title: 'Del acabado al encuentro',
          text: 'El proyecto de ejecución llevó las decisiones de distribución, materiales y mobiliario a plantas de acabados y detalles. El trabajo incluyó modelado en Revit, definición constructiva y representación de los interiores.',
          layout: 'model',
          groups: [
            [['castellanaFinishesA', 'Castellana A · Planta de acabados']],
            [['castellanaDetailsA', 'Castellana A · Planta y detalles']],
          ],
        },
      ],
    },
  },
};
