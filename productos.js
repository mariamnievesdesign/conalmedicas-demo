/* Productos y textos tomados de conalmedicas.com */
const LINEAS=[
 {id:'neurocirugia',n:'Neurocirugía',img:'linea-neuro',d:'Contamos con los estándares más elevados de calidad en nuestro portafolio para neurocirugía, así como con gran variedad de material de osteosíntesis.'},
 {id:'maxilofacial',n:'Maxilofacial',o:['atm','mimix','surgybone','midface'],img:'linea-maxilo',d:'Máxima calidad para productos de cirugía craneomaxilofacial y reconstrucción mandibular.'},
 {id:'torax',n:'Cirugía de Tórax',img:'linea-torax',d:'Nuestra línea está dedicada a la reconstrucción costal y de esternón, y a la corrección de Pectus Excavatum y Carinatum.'},
 {id:'ortopedia-y-trauma',n:'Ortopedia y Trauma',img:'linea-orto',d:'Somos representantes para Colombia de las más importantes marcas a nivel mundial de implantes para traumatología.'}
];
/* op: opciones publicadas en la ficha del producto. f: cuántas fotos tiene */
const PRODUCTOS=[
 {id:'sistema-15',n:'Sistema 1,5',l:['neurocirugia'],f:3,c:'Solución completa de fijación de titanio para la neurocirugía.',
  t:'El sistema Neuro 1,5 mm proporciona una completa solución de fijación de titanio para la neurocirugía. Incluye más de 25 opciones de placas diferentes, una variedad de instrumentos y el tornillo autoperforante 1.5 mm HT.',
  b:['La precisión y la velocidad que brindan los diseños especializados de nuestras placas, tornillos, instrumental y bandejas.','Perfil Sistema 1.5 mm: 0.6 mm.','Tornillos autoperforantes y autotarrajantes con longitud 3,5 mm a 13 mm.']},
 {id:'rapidflap',n:'Rapidflap',l:['neurocirugia'],f:2,c:'Fijación rápida de colgajos craneales, en tres tamaños.',op:['Tamaño',['12 mm','16 mm','20 mm']],
  t:'Este sistema fija firmemente el hueso extraído desde sus dos lados (externo e interno) y provee una fijación segura con excelente estabilidad.',
  b:['Es el método más rápido para fijación de colgajos en el mercado, incrementando la estabilidad de la craneotomía.','Ofrece 3 tamaños diferentes: 12, 16 y 20 mm.','Se coloca a mano, lo que resulta un sistema muy fácil de usar.']},
 {id:'neuroset',n:'Neuroset',l:['neurocirugia'],f:2,c:'Placas y tornillos craneales de 1.5 mm, en tres presentaciones.',op:['Presentación',['Trepanación S','Trepanación M','Trepanación L','Doble Y','Placas Rectas']],
  t:'Sistema de placas y tornillos craneales de 1.5 mm para neurocirugía, con tres diferentes alternativas de presentación según la necesidad del procedimiento quirúrgico.',
  b:['Neuroset 1,5 mm, Trepanación (S, M, L).','Neuroset 1,5 mm, Doble Y.','Neuroset 1,5 mm, Placas Rectas.']},
 {id:'mimix',n:'Mimix: sustituto óseo',l:['maxilofacial','neurocirugia'],f:3,c:'Reemplazo de hueso basado en hidroxiapatita.',
  t:'Sistema de reemplazo de hueso basado en hidroxiapatita (HA), fosfato tetracálcico y fosfato (a)-tricálcico alfa, ideal para la reparación de defectos craneofaciales.',
  b:['Es más radiopaco que el hueso craneal natural y no cambia de volumen ni tamaño.','Sus óptimas propiedades de manejo incluyen un recipiente para mezclar. Mimix está compuesto de un polvo blanco, estéril, no pirogénico e hidrofílico, el cual es mezclado con una solución de ácido cítrico diluido para así formar una pasta.','Tiene una excelente biocompatibilidad (sin respuesta inflamatoria aguda o crónica significativa).','Se mezcla en un envase abierto y fragua en un entorno quirúrgico típico.','Fragua a una temperatura isotérmica que no provocará daños en el tejido circundante.']},
 {id:'lactosorb',n:'Lactosorb: Sistema reabsorbible',l:['neurocirugia'],f:3,c:'Placas, mallas y tornillos que el cuerpo reabsorbe.',op:['Sistema',['1.5 mm','2.0 mm']],
  t:'Sistema de fijación reabsorbible de placas, mallas y tornillos para cirugía reconstructiva y trauma cráneo-facial.',
  b:['Los implantes están hechos de un co-polímero reabsorbible, un poliéster compuesto de los ácidos poli L-Láctico (82%) y PoliGlicólico (18%). El co-polímero se degrada y reabsorbe “in vivo” por hidrólisis en ácido láctico y glicólico que son metabolizados por el cuerpo.','Sistema de fijación reabsorbible compuesto por placas, paneles y tornillos de 1.5 y 2.0 mm.','Reabsorción completa comprobada de placas y tornillos en 12 meses. Posee la misma fuerza que las placas de titanio, y a las 8 semanas retiene el 70% de su fuerza, permitiendo que la consolidación ósea sea completada.','Contamos con bolsa de aire caliente para adaptar las placas y paneles y lápiz contorno.']},
 {id:'atm',w:3,n:'Sistema de Reemplazo ATM',l:['maxilofacial'],f:5,c:'Reconstrucción de la articulación temporomandibular, a la medida.',
  t:'El sistema de reemplazo de la Articulación Temporo-Mandibular está indicado para la reconstrucción de la articulación. El sistema ha sido fabricado y utilizado clínicamente desde julio de 1995 y está aprobado por la FDA.',
  b:['Implante mandibular que proporciona movimiento mandibular de inmediato.','Sistema a Medida.','En el mercado actual de ATM, los casos de reconstrucción de trauma y la corrección de variaciones anatómicas extremas requieren del desarrollo de un implante a la medida del paciente. Combinando la precisión de guías de posicionamiento del paciente MRI con lo último en tecnología web se obtiene un ajuste personalizado del paciente.']},
 {id:'surgybone',n:'Surgybone',l:['maxilofacial'],f:3,c:'Dispositivo piezoeléctrico para osteotomías de gran precisión.',
  t:'El dispositivo Piezo eléctrico SURGYBONE es una tecnología basada en las frecuencias ultrasónicas que permite osteotomías de gran precisión.',
  b:['Maneja control constante de la profundidad y la longitud de la incisión.','Ayuda a la hemostasia y solo corta hueso protegiendo así los tejidos blandos. Irrigación continua.','Evita lesiones.']},
 {id:'midface',n:'Sistema de Titanio Midface 1,5/2,0 mm',l:['maxilofacial'],f:4,c:'Fijación de tercio medio y mandíbula en una práctica bandeja.',
  t:'Combina el sistema 1,5 mm y el sistema de 2,0 mm en una práctica bandeja. Indicado para la fijación de tercio medio y mandíbula.',
  b:['Perfil Sistema 1.5 mm: 0.6 mm.','Perfil Sistema 2.0 mm: 0.6 mm y 1.0 mm.','Tornillos autoperforantes y autotarrajantes con longitud 3,5 mm a 13 mm.']},
 {id:'ribfix',n:'RibFix Blu',l:['torax'],f:1,c:'Placas precontorneadas para fracturas costales.',
  t:'Las placas RibFix Blu están diseñadas para adaptarse a la forma natural de las costillas, ofreciendo estabilidad para la curación ósea teniendo en cuenta el movimiento natural de la pared torácica.',
  b:['Diseñado para ofrecer a los cirujanos simplicidad y facilidad de uso al abordar la reparación de fracturas costales.','Mínima alteración del periostio que ayuda a preservar el suministro de sangre al hueso.','Diseño de placa precontorneada.','Diseño de tornillo autoperforante.','Innovadoras herramientas de aproximación de placa a hueso in situ.','Incisiones más pequeñas en comparación con un procedimiento costal abierto tradicional.']},
 {id:'sternalock',n:'Sternalock Blu Fijación Torácica',l:['torax'],f:1,c:'Fijación rígida para el cierre del esternón.',
  t:'El sistema SternaLock Blu aplica los principios comprobados del bloqueo de la fijación rígida al cierre del esternón, y ofrece una alternativa de fijación rígida para las esternotomías, así como para una variedad de abordajes mínimamente invasivos, incluyendo las mini-esternotomías y mini-toracotomías.',
  b0:'Estudios han demostrado que la fijación rígida en comparación con el cierre de alambre proporciona:',
  b:['El aumento de estabilidad.','Mayor resistencia.','Reducción de la separación esternal.']},
 {id:'pectus',n:'Pectus',l:['torax'],f:2,c:'Barra para remodelar la pared torácica.',
  t:'El pectus excavatum es un trastorno en el pecho que ocurre en aproximadamente 1 de cada 1.000 niños. Dr. Donald Nuss, en cooperación con Biomet Microfixation, desarrolló un procedimiento quirúrgico mínimamente invasivo y creó la Barra de Pectus para remodelar la pared torácica en un período de dos a tres años.',
  b:['Reduce el tiempo quirúrgico.','Mantiene la elasticidad del pecho.','No inhibe el crecimiento del pecho.','Solución visual inmediata de la deformidad.','Reduce la pérdida de sangre del paciente en la intervención quirúrgica.']}
];
const MARCAS=[
 {id:'biomecanica',n:'Implantes BIOMECANICA',img:'l-bio.png',l:['ortopedia-y-trauma'],t:'Desde 1988, cuando inician actividades en Brasil, BIOMECANICA se ha enfocado en ganar la confianza del médico y del paciente por medio de tres pilares estratégicos: innovación, calidad e investigación. BIOMECANICA trabaja comprometido con la salud, ofreciendo los mejores implantes e instrumentales para trauma y ortopedia.'},
 {id:'tst',n:'Implantes TST',img:'l-tst.png',l:['ortopedia-y-trauma'],t:'Fue fundada en Estambul en 1997. Ha sido reconocida por su reputación en la calidad de la producción y la excelencia post-venta en sus productos ortopédicos e instrumentales de alta calidad, de esta forma, ofreciendo una amplia gama de soluciones innovadoras para todo el mundo.'}
];
