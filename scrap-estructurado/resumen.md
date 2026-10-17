# Resumen de extracción de contenido

Fuente: `scrap-limpio/` · Generado por `scripts/extraer-contenido.mjs`

## Conteos

| Salida | Registros |
|---|---|
| noticias.json | 279 |
| produccion.json | 96 |
| multimedia.json | 328 |
| repositorio.json | 62 |

Artículos Joomla parseados: 428 · Páginas OJS: 53 · PDFs en el scrapeo: 70 · Videos YouTube detectados: 328 (de ellos 127 desde enlaces-externos.csv)

## Noticias por categoría

- SIN-CATEGORIA: 113
- Invitación: 60
- Evento: 33
- Cátedra: 24
- Memorias: 13
- Comunicado: 12
- Congreso: 9
- Declaración: 7
- Libro: 5
- Convocatoria: 2
- Programa: 1

## Producción por tipo

- articulo: 76
- libro: 8
- revista: 6
- memoria: 4
- catedra: 2

## Videos YouTube por estado

- desconocido: 2
- roto: 52
- vivo: 274

## Repositorio por tipo

- convenio: 34
- documento-base: 14
- informe-anual: 12
- declaracion: 2

## Decisiones de inferencia

- 200 videos embebidos en artículos no tenían página propia en el scrapeo ni entrada en enlaces-externos.csv; se agregaron a multimedia.json con el artículo como fuente.
- Las fechas se tomaron del `<time datetime>` de cada artículo Joomla (todas las páginas tenían fecha).
- El `resumen` se tomó del blockquote de introducción; si era muy corto, del primer párrafo del cuerpo (mín. 40 caracteres, recortado a ~600).
- La `categoria` de noticias se infirió por palabras clave del título (ver función inferirCategoriaNoticia); las que no coincidieron quedaron con valor null y se listan abajo.
- Se deduplicó por URL canónica (`<base href>`); los duplicados entre secciones (p. ej. un mismo artículo en Inicio y en Eventos) se fusionaron priorizando 5. Eventos > 6. Noticias Paz > 1. Inicio.
- Los PDF de 3. Produccion y 7. CatedraItinerante representados por un artículo que los enlaza no generan registro propio: el artículo es el registro y el PDF queda en `enlace`.
- Los PDF de tipo informe/convenio/estatuto/declaracion/memoria/documento-base encontrados en CUALQUIER sección van a repositorio.json, incluidos los de 2. QuienesSomos/4. InformesDeGestionREDIPAZ.
- Las imágenes principales se resolvieron a archivo local de scrap-limpio cuando el nombre coincidió (normalizando guiones/guiones bajos y sufijo _orig); si no, quedó la URL absoluta del sitio viejo.
- El estado de videos usa oEmbed de YouTube: HTTP 200 → vivo; HTTP 400/401/404 → roto; error de red, timeout u otro código → desconocido.
- Las páginas OJS 'Vista de ...' se trataron como artículos cuyo enlace es el PDF (download); los números de revista (Vol. X Núm. Y) se conservan como producción tipo 'revista' (aprobado por el usuario).
- Alcance ampliado (validado por el usuario): 8. Más (4 artículos de Cátedra 2020) y 2. QuienesSomos/5. Comunicados (3 comunicados) se exportan como noticias; si el título no define categoría, se usa Cátedra o Comunicado por defecto de sección.

## Ítems para revisión humana

### Noticias sin categoría (151)

- `1. Inicio/InicioEnlaces/0WfkYrb.html` — REDIPAZ fortalece alianzas para aportar en la Formulación y posterior seguimiento de la Política Pública de Paz (Antioquia)
- `1. Inicio/InicioEnlaces/10097-latidos-de-esperanza-un-gran-dialogo-internacional-por-la-paz-y-la-transformacion-social.html` — Latidos de Esperanza: Un Gran Diálogo Internacional por la Paz y la Transformación Social
- `1. Inicio/InicioEnlaces/10125-la-paz-desde-los-territorios-hacia-un-movimiento-social-nacional-en-colombia.html` — "La Paz desde los Territorios: Hacia un Movimiento Social Nacional en Colombia"
- `1. Inicio/InicioEnlaces/10126-francisco-el-papa-que-camino-con-los-pueblos-memoria-desde-las-bases.html` — "Francisco, el Papa que Caminó con los Pueblos: Memoria desde las Bases"
- `1. Inicio/InicioEnlaces/10132-un-llamado-a-la-accion-por-la-neutralidad-activa-y-la-paz-mundial-26-27-de-junio-2025.html` — Un llamado a la acción por la neutralidad-activa y la Paz Mundial. (26-27 de junio 2025)
- `1. Inicio/InicioEnlaces/10137-ciudades-para-quien-entre-el-negocio-del-desarrollo-y-la-lucha-por-la-vida-digna.html` — ¿Ciudades para quién? Entre el negocio del desarrollo y la lucha por la vida digna.
- `1. Inicio/InicioEnlaces/10173-redipaz-nuestra-america-es-territorio-de-paz-rechazamos-agresiones-e-injerencias-contra-venezuela.html` — REDIPAZ: Nuestra América es territorio de paz. Rechazamos agresiones e injerencias contra Venezuela.
- `1. Inicio/InicioEnlaces/10201-la-paz-como-cuarta-funcion-sustantiva-de-las-universidades-un-necesario-debate.html` — La paz como cuarta función sustantiva de las universidades: un necesario debate.
- `1. Inicio/InicioEnlaces/10204-eln-responde-a-movimiento-social-por-la-paz-hay-voluntad-de-dialogo-pero-se-requiere-avanzar-en-soluciones-de-fondo.html` — ELN responde a movimiento social por la paz: “Hay voluntad de diálogo, pero se requiere avanzar en soluciones de fondo”
- `1. Inicio/InicioEnlaces/10206-juventudes-que-construyen-conocimientos-para-una-paz-transformadora-colombia.html` — Juventudes que construyen conocimientos para una Paz Transformadora. Colombia.
- `1. Inicio/InicioEnlaces/10242-nuestra-america-no-sera-patio-militar-llamado-urgente-a-los-presidentes-y-presidentas-del-continente.html` — Nuestra América no será patio militar: llamado urgente a los presidentes y presidentas del continente.
- `1. Inicio/InicioEnlaces/10294-juicio-de-los-pueblos-contra-el-imperio-conciencia-memoria-y-dignidad-sin-fronteras.html` — Juicio de los pueblos contra el imperio: conciencia, memoria y dignidad sin fronteras
- `1. Inicio/InicioEnlaces/10439-basta-de-estigmatizar-redipaz-por-la-defensa-de-la-vida-y-el-estado-social-de-derecho.html` — ¡Basta de estigmatizar! REDIPAZ por la defensa de la vida y el Estado Social de Derecho
- `1. Inicio/InicioEnlaces/6237-informe-de-sala-de-crisis-ante-comision-accidental-hidroituango.html` — Informe de Sala de Crisis ante Comisión Accidental. Hidroituango.
- `1. Inicio/InicioEnlaces/6249-es-la-violencia-lineal-linealidades-y-no-linealidades-de-la-violencia.html` — ¿Es la violencia lineal? Linealidades y no-linealidades de la violencia
- `1. Inicio/InicioEnlaces/6805-redipaz-cuenta-con-un-consejero-de-paz-elegido-ante-el-consejo-municipal-de-paz-reconciliacion-y-convivencia-compaz-de-medellin.html` — REDIPAZ cuenta con un Consejero de Paz, elegido ante el Consejo Municipal de Paz, Reconciliación y Convivencia CONPAZ de Medellín.
- `1. Inicio/InicioEnlaces/6907-los-horizontes-de-la-paz-en-medellin-conpaz-al-debate.html` — Los horizontes de la paz en Medellín: CONPAZ al debate.
- `1. Inicio/InicioEnlaces/7030-victimas-del-desarrollo-medellin-informe-entregado-a-la-relatora-especial-desca-comision-interamericana-de-derechos-humanos.html` — Víctimas del desarrollo Medellín. informe entregado a la Relatora Especial DESCA - Comisión Interamericana de Derechos Humanos.
- `1. Inicio/InicioEnlaces/7252-paz-participacion-y-desarrollo-sujetos-que-participan-inciden-y-transforman.html` — Paz, Participación y Desarrollo: Sujetos que participan, inciden y transforman*.
- `1. Inicio/InicioEnlaces/7294-circuito-economico-solidario-local-medellin-retos-y-perspectivas-memoria.html` — Circuito Económico Solidario Local, Medellín. Retos y perspectivas. (memoria)
- `1. Inicio/InicioEnlaces/7563-barrios-y-pobladores-segregados-pero-que-construimos-ciudad-proponemos-ante-la-contingencia-covid-19-medellin.html` — Barrios y pobladores segregados pero que construimos ciudad, proponemos ante la contingencia COVID-19. Medellín
- `1. Inicio/InicioEnlaces/7600-senor-presidente-el-gobierno-no-puede-involucrarse-en-una-guerra-internacional-la-prioridad-hacer-frente-al-covid19.html` — Señor Presidente, el gobierno no puede involucrarse en una guerra internacional, la prioridad hacer frente al COVID19.
- `1. Inicio/InicioEnlaces/7937-kavilando-y-redipaz-intercambian-conocimiento-y-experiencia-con-gobierno-de-guadalajara-mexico.html` — Kavilando y Redipaz intercambian conocimiento y experiencia con Gobierno de Guadalajara (México)
- `1. Inicio/InicioEnlaces/7yy8KvA.html` — Necesitamos una transición ambiental para la reproducción de la vida
- `1. Inicio/InicioEnlaces/8672-redipaz-fortalece-alianzas-para-aportar-en-la-formulacion-y-posterior-seguimiento-de-la-politica-publica-de-paz-antioquia.html` — REDIPAZ fortalece alianzas para aportar en la Formulación y posterior seguimiento de la Política Pública de Paz (Antioquia)
- `1. Inicio/InicioEnlaces/9086-entrevista-la-nacion-mapuche-continua-en-su-lucha-por-la-defensa-del-territorio-en-wallmapu-chile.html` — [Entrevista] La Nación Mapuche continúa en su lucha por la defensa del territorio en Wallmapu (Chile)
- `1. Inicio/InicioEnlaces/9098-carta-a-presidentes-contra-el-gasto-militar-y-la-militarizacion-en-america-latina-y-el-caribe.html` — Carta a Presidentes Contra el Gasto Militar y la Militarización en América Latina y el Caribe
- `1. Inicio/InicioEnlaces/9371-en-medellin-se-firma-pacto-por-la-paz-territorial.html` — En Medellín se firma Pacto por la Paz Territorial.
- `1. Inicio/InicioEnlaces/9428-leer-nuevo-numero-revista-de-ciencias-sociales-kavilando-volumen-14-numero-1.html` — Leer: Nuevo Número Revista de Ciencias Sociales Kavilando Volumen 14 numero 1.
- `1. Inicio/InicioEnlaces/9908-sectores-sociales-rechazan-presencia-militar-de-ee-uu-en-aguas-colombianas-en-maniobras-conjuntas.html` — Sectores sociales rechazan presencia militar de EE.UU. en aguas colombianas en maniobras conjuntas
- `1. Inicio/InicioEnlaces/9913-por-la-soberania-nacional-y-la-autodeterminacion-de-los-pueblos-de-america-latina-y-el-caribe-colombia-con-los-gringos-y-la-otan-ya-no-mas.html` — Por la Soberanía nacional y la autodeterminación de los pueblos de América Latina y el Caribe: ¡COLOMBIA, CON LOS GRINGOS Y LA OTAN YA NO MÁS!
- `1. Inicio/InicioEnlaces/9939-llamado-a-la-consolidacion-de-la-paz-mediante-el-cumplimiento-de-acuerdos-y-la-participacion-ciudadana-colombia.html` — Llamado a la Consolidación de la Paz mediante el Cumplimiento de Acuerdos y la Participación Ciudadana. Colombia.
- `1. Inicio/InicioEnlaces/9948-radicado-proyecto-de-ley-para-la-proteccion-de-moradores-y-actividades-economicas-en-colombia.html` — Radicado proyecto de Ley para la Protección de Moradores y Actividades Económicas en Colombia
- `1. Inicio/InicioEnlaces/lW1uOZ7.html` — Por el Planeta: firma la petición a los lideres globales reunidos en el COP15 Y COP26. 2021
- `1. Inicio/InicioEnlaces/Ttned8o.html` — Alerta temprana por falta de condiciones socioeconómicas para la cuarentena y prevención de contagio frente a Covid-19 en la Zona Nororiental. Medellín
- `5. Eventos/2016-2/ENLACES/4773-que-pasa-en-mexico-movimientos-y-luchas-sociales-populares-y-de-maestros.html` — ¿Què pasa en Mèxico? movimientos y luchas sociales, populares y de maestros
- `5. Eventos/2016-2/ENLACES/4789-se-instala-la-mesa-minero-energetica-colombia.html` — Se instala la Mesa Minero Energética Colombia.
- `5. Eventos/2017/ENLACES/5618-fortalecer-la-participacion-en-el-proceso-de-implementacion-de-acuerdos.html` — Fortalecer la participación en el proceso de implementación de acuerdos.
- `5. Eventos/2017/ENLACES/5755-comunidades-de-dabeiba-reclaman-sus-derechos-y-el-cumplimiento-de-los-acuerdos-entre-farc-y-gobierno.html` — Comunidades de Dabeiba reclaman sus derechos y el cumplimiento de los acuerdos entre Farc y Gobierno.
- `5. Eventos/2017/ENLACES/5863-que-el-eln-el-estado-y-la-empresa-ocensa-asuman-su-responsabilidad-por-la-tragedia-de-machuca.html` — Que el ELN, el Estado y la Empresa OCENSA, asuman su responsabilidad por la Tragedia de Machuca.
- `5. Eventos/2017/ENLACES/5877-argos-sparta-mineral-y-estado-respondan-por-los-derechos-vulnerados-de-los-trabajadores-del-carbon-amaga-antioquia.html` — Argos, Sparta Mineral y Estado: Respondan por los derechos vulnerados de los trabajadores del Carbón. Amagá (Antioquia)
- `5. Eventos/2018/ENLACES/6003-esto-no-es-un-juego-reclama-comunidad-ante-la-implementacion-de-acuerdos-de-paz-dabeiba-antioquiaic aquí para editar.html` — “Esto no es un juego”, reclama comunidad ante la implementación de Acuerdos de Paz. Dabeiba (Antioquia)
- `5. Eventos/2018/ENLACES/6053-ejecuciones-extrajudiciales-en-colombia-2002-2010-obediencia-ciega-en-campos-de-batalla-ficticios-de-los-investigadores-omar-rojas-y-fabian-benavides.html` — “Ejecuciones extrajudiciales en Colombia, 2002-2010. Obediencia ciega en campos de batalla ficticios” de los investigadores Omar Rojas y Fabián Benavides.
- `5. Eventos/2018/ENLACES/6066-mas-de-300-organizaciones-sociales-reclaman-una-paz-completa.html` — Mas de 300 organizaciones sociales reclaman una Paz Completa.
- `5. Eventos/2018/ENLACES/6150-derechos-de-los-moradores-o-victimas-del-desarrollo.html` — Derechos de los moradores o ¿víctimas del desarrollo?
- `5. Eventos/2018/ENLACES/6188-conformada-sala-de-crisis-social-hidroituango.html` — Conformada Sala de Crisis Social. Hidroituango.
- `5. Eventos/2018/ENLACES/6192-critica-la-situacion-de-las-comunidades-afectadas-por-hidroituango.html` — Crítica la situación de las comunidades afectadas por Hidroituango.
- `5. Eventos/2018/ENLACES/6198-se-instala-comision-accidental-de-seguimiento-a-hidroituango-medellin.html` — Se instala comisión accidental de seguimiento a Hidroituango. Medellin
- `5. Eventos/2018/ENLACES/6237-informe-de-sala-de-crisis-ante-comision-accidental-hidroituango.html` — Informe de Sala de Crisis ante Comisión Accidental. Hidroituango.
- `5. Eventos/2018/ENLACES/6251-afectados-desarrollo-urbano-rural-de-medellin.html` — Afectados Desarrollo urbano-rural de Medellín.
- `5. Eventos/2018/ENLACES/6323-debate-de-control-politico-proyecto-hidroituango-medellin.html` — Debate de control político proyecto Hidroituango, Medellín.
- `5. Eventos/2018/ENLACES/6334-el-interes-privado-no-puede-superponerse-al-interes-general-segundo-informe-sala-de-crisis-social-hidroituango.html` — El interés privado no puede superponerse al interés general. -Segundo Informe Sala de Crisis Social Hidroituango-
- `5. Eventos/2018/ENLACES/6359-redipaz-rechaza-atentado-contra-el-presidente-de-la-republica-bolivari-ana-de-venezuela-e-insta-a-la-construccion-de-una-paz-duradera-en-la-region.html` — REDIPAZ, rechaza atentado contra el Presidente de la República Bolivariana de Venezuela e insta a la construcción de una Paz duradera en la Región.
- `5. Eventos/2018/ENLACES/6437-amenaza-colectiva-y-desplazamiento-forzado-colectivo-o-confinamiento-colectivo.html` — Amenaza colectiva y desplazamiento forzado colectivo o confinamiento colectivo.
- `5. Eventos/2018/ENLACES/6477-acuerdo-de-paz-en-colombia-una-oportunidad-perdida.html` — Acuerdo de Paz en Colombia: ¿una oportunidad perdida?.
- `5. Eventos/2018/ENLACES/6556-todo-gesto-que-alivie-el-dolor-de-la-guerra-es-celebrado-y-bienvenido-2.html` — ‎Todo gesto que alivie el dolor de la guerra es celebrado y bienvenido.
- `5. Eventos/2018/ENLACES/6559-gerencia-de-paz-de-antioquia-presiona-indebidamente-investigacion-sobre-paz-territorial.html` — Gerencia de Paz y posconflicto de Antioquia, ¿presiona indebidamente investigación académica sobre Paz Territorial?.
- `5. Eventos/2019/ENLACES/6695-mi-casa-la-estan-tumbando-sin-oferta-de-compra-medellin-y-su-desarrollo-que-expulsa-comunidades.html` — Mi casa la están tumbando sin oferta de compra. Medellín y su desarrollo que expulsa comunidades.
- `5. Eventos/2019/ENLACES/6721-alerta-por-constantes-combates-entre-el-eln-y-el-ejercito-cerca-al-casco-urbano-mico-ahumando-sur-de-bolivar.html` — Alerta por constantes combates entre el ELN y el Ejército, cerca al Casco Urbano. Mico Ahumado (Sur de Bolivar)
- `5. Eventos/2019/ENLACES/6725-el-lunes-11-de-marzo-en-medellin-se-instala-en-consejo-municipal-de-paz-conpaz.html` — El lunes 11 de marzo en Medellín, se instala en Consejo Municipal de Paz (CONPAZ)
- … y 91 más

### PDF sin clasificar (13)

- `1. Inicio/InicioEnlaces/57511f2767c145c79883.pdf`
- `2. QuienesSomos/4. InformesDeGestionREDIPAZ/InformesDeGestionREDIPAZEnlaces/cuatro__002_(1).pdf`
- `2. QuienesSomos/4. InformesDeGestionREDIPAZ/InformesDeGestionREDIPAZEnlaces/doc00517820210804141317.pdf`
- `2. QuienesSomos/5. Comunicados/ComunicadosEnlaces/2018.02.10_construir_paz_y_dllo_para_los_pueblos.pdf`
- `2. QuienesSomos/5. Comunicados/ComunicadosEnlaces/2018.02.10_cultura_de_paz_pmto_critico._02.pdf`
- `5. Eventos/2016-2/ENLACES/seminario_paz__formador_de_formadores_26_de_agosto_2016__2.pdf`
- `5. Eventos/2017/DiplomadoPaz/ENLACES/convocatoria_diplomado__paz_actualizado_1.pdf`
- `5. Eventos/2017/ENLACES/dipaz_veeduria2.docx.pdf`
- `5. Eventos/2017/ENLACES/libro-amoros__1_.pdf`
- `5. Eventos/2021/ENLACES/presentacion_audiencia_pdets_12.06.2021.pdf`
- `5. Eventos/Eventos (hay publicaciones de 2016-2)/seminario_paz__formador_de_formadores_26_de_agosto_2016_.pdf`
- `6. Noticias Paz/ENLACES/ejecuciones_extrajudiciales_en_colombia_2015_-_continuidad_y_encubrimiento_-_cceeu.pdf`
- `6. Noticias Paz/ENLACES/plan1ies_definitivo.pdf`

### Páginas OJS descartadas (índices/archivos) (7)

- `3. Produccion/2. Libros/LibrosEnlaces/archive.html`
- `3. Produccion/2. Libros/LibrosEnlaces/index(1).html`
- `3. Produccion/2. Libros/LibrosEnlaces/index.html`
- `3. Produccion/2. Libros/LibrosEnlaces/ratiojuris.html`
- `3. Produccion/5. Articulos/ArticulosENLACES/index(1).html`
- `3. Produccion/5. Articulos/ArticulosENLACES/index.html`
- `3. Produccion/5. Articulos/ArticulosENLACES/ratiojuris.html`

### HTML sin clasificar (20)

- `1. Inicio/InicioEnlaces/CICR_co.html`
- `1. Inicio/InicioEnlaces/post_login.html`
- `2. QuienesSomos/3. InstitucionesDeLaRed/InstitucionesDeLaRedEnlaces/index.html`
- `3. Produccion/1. CiudadesParaQuien/CiudadesParaQuienEnlaces/post_login.html`
- `4. Multimedia/VideosYRadioKavilandoENLACES/dBJV8.html`
- `4. Multimedia/VideosYRadioKavilandoENLACES/post_login.html`
- `5. Eventos/2017/ENLACES/IVplatinoamericano.html`
- `5. Eventos/2018/ENLACES/dBJV8.html`
- `5. Eventos/2018/ENLACES/mMPQW.html`
- `5. Eventos/2018/ENLACES/participacion-y-memoria-en-contextos-de-paz-redipaz.html`
- `5. Eventos/2019/ENLACES/inicia-en-medellin-la-eleccion-y-posterior-instalacion-del-consejo-municipal-de-paz-reconciliacion-y-convivencia-conpaz(1).html`
- `5. Eventos/2019/ENLACES/inicia-en-medellin-la-eleccion-y-posterior-instalacion-del-consejo-municipal-de-paz-reconciliacion-y-convivencia-conpaz.html`
- `5. Eventos/2021/ENLACES/post_login.html`
- `5. Eventos/2022/ENLACES/CICR_co.html`
- `5. Eventos/2023/ENLACES/CICR_co.html`
- `5. Eventos/2023/ENLACES/post_login.html`
- `5. Eventos/2024/ENLACES/post_login.html`
- `5. Eventos/2025/ENLACES/post_login.html`
- `5. Eventos/2026/2026ENLACES/post_login.html`
- `6. Noticias Paz/ENLACES/post_login.html`

### Ignorados (bot detection / box / facebook) (31)

- facebook: 1
- bot-detection: 25
- box.com: 5

## Imágenes (verificación de recuperabilidad)

Criterio: todo registro con imagen conserva **ruta local en `scrap-limpio/`** (descargable directo) **o URL absoluta** del sitio viejo (descargable por otro script al importar a `/public`). Un registro solo quedaría irrecuperable si tuvo imagen en el HTML y no guardamos ninguna de las dos formas: eso no ocurrió.

### noticias.json

- Con imagen: 266 (46 ruta local + 220 URL absoluta) · Sin imagen en el HTML: 13
- Imágenes descartadas por ser de interfaz (logo/banner), recuperables desde el HTML fuente si se desearan: 21
  - Nuestra América no será patio militar: llamado urgente a los presidentes y presidentas del continente. — src: `/images/logos/CABEZOTE_militarizacion_este_si_historias.jpg`
  - COMUNICADO PÚBLICO En rechazo a la agresión militar de Estados Unidos contra la República Bolivariana de Venezuela Red Interuniversitaria por la Paz – REDIPAZ — src: `/images/error/logo_redipaz.jpg`
  - Juicio de los pueblos contra el imperio: conciencia, memoria y dignidad sin fronteras — src: `/images/error/logo_tribunal_ij.jpg`
  - REDIPAZ rechaza el terrorismo imperial contra el pueblo cubano y exige el respeto irrestricto a la soberanía y al derecho internacional. (Comunicado) — src: `/images/error/logo_redipaz.jpg`
  - Comunicado: REDIPAZ ante el avance de la no diplomacia y la barbarie contemporánea. — src: `/images/error/logo_redipaz.jpg`
  - ¡Basta de estigmatizar! REDIPAZ por la defensa de la vida y el Estado Social de Derecho — src: `/images/error/logo_redipaz.jpg`
  - Señor Presidente, el gobierno no puede involucrarse en una guerra internacional, la prioridad hacer frente al COVID19. — src: `/images/images/logo_congreso_de_la_republica.png`
  - REDIPAZ, rechaza atentado contra el Presidente de la República Bolivariana de Venezuela e insta a la construcción de una Paz duradera en la Región. — src: `/images/images/logo_redipaz.jpg`
  - Gerencia de Paz y posconflicto de Antioquia, ¿presiona indebidamente investigación académica sobre Paz Territorial?. — src: `/images/images/logo_redipaz.jpg`
  - Redipaz exhorta al Estado y otros actores, a que respondan efectivamente a la pandemia. — src: `/images/images/LOGO_REDIPAZ.jpg`
  - Implementar los acuerdos de Paz, solución dialogada y activar todos los mecanismos para detener la barbarie en Colombia. Redipaz. — src: `/images/images/logo_redipaz.jpg`
  - Insistir en una salida negociada, proteger la vida y recuperar el honor militar, claves para construir un país que camina hacia la Paz. (Redipaz) — src: `/images/images/logo_redipaz.jpg`
  - Es innegable el aporte de Forjando Futuros a los procesos de Verdad, Justicia, Reparación y No Repetición. Redipaz — src: `/images/images/00_logo_redipaz.jpg`
  - Nuestra América no será patio militar: llamado urgente a los presidentes y presidentas del continente. — src: `/images/logos/CABEZOTE_militarizacion_este_si_historias.jpg`
  - COMUNICADO PÚBLICO En rechazo a la agresión militar de Estados Unidos contra la República Bolivariana de Venezuela Red Interuniversitaria por la Paz – REDIPAZ — src: `/images/error/logo_redipaz.jpg`
  - Juicio de los pueblos contra el imperio: conciencia, memoria y dignidad sin fronteras — src: `/images/error/logo_tribunal_ij.jpg`
  - REDIPAZ rechaza el terrorismo imperial contra el pueblo cubano y exige el respeto irrestricto a la soberanía y al derecho internacional. (Comunicado) — src: `/images/error/logo_redipaz.jpg`
  - Comunicado: REDIPAZ ante el avance de la no diplomacia y la barbarie contemporánea. — src: `/images/error/logo_redipaz.jpg`
  - ¡Basta de estigmatizar! REDIPAZ por la defensa de la vida y el Estado Social de Derecho — src: `/images/error/logo_redipaz.jpg`
  - Redipaz exhorta al Estado y otros actores, a que respondan efectivamente a la pandemia. — src: `/images/images/LOGO_REDIPAZ.jpg`
  - Insistir en una salida negociada, proteger la vida y recuperar el honor militar, claves para construir un país que camina hacia la Paz. (Redipaz) — src: `/images/images/logo_redipaz.jpg`
- Registros sin imagen:
  - ¡Basta de estigmatizar! REDIPAZ por la defensa de la vida y el Estado Social de Derecho
  - Comunicado: REDIPAZ ante el avance de la no diplomacia y la barbarie contemporánea.
  - REDIPAZ rechaza el terrorismo imperial contra el pueblo cubano y exige el respeto irrestricto a la soberanía y al derecho internacional. (Comunicado)
  - Juicio de los pueblos contra el imperio: conciencia, memoria y dignidad sin fronteras
  - COMUNICADO PÚBLICO En rechazo a la agresión militar de Estados Unidos contra la República Bolivariana de Venezuela Red Interuniversitaria por la Paz – REDIPAZ
  - Nuestra América no será patio militar: llamado urgente a los presidentes y presidentas del continente.
  - Es innegable el aporte de Forjando Futuros a los procesos de Verdad, Justicia, Reparación y No Repetición. Redipaz
  - Implementar los acuerdos de Paz, solución dialogada y activar todos los mecanismos para detener la barbarie en Colombia. Redipaz.
  - Insistir en una salida negociada, proteger la vida y recuperar el honor militar, claves para construir un país que camina hacia la Paz. (Redipaz)
  - Redipaz exhorta al Estado y otros actores, a que respondan efectivamente a la pandemia.
  - Señor Presidente, el gobierno no puede involucrarse en una guerra internacional, la prioridad hacer frente al COVID19.
  - Gerencia de Paz y posconflicto de Antioquia, ¿presiona indebidamente investigación académica sobre Paz Territorial?.
  - REDIPAZ, rechaza atentado contra el Presidente de la República Bolivariana de Venezuela e insta a la construcción de una Paz duradera en la Región.

### produccion.json

- Con imagen: 38 (1 ruta local + 37 URL absoluta) · Sin imagen en el HTML: 58
- Imágenes descartadas por ser de interfaz (logo/banner), recuperables desde el HTML fuente si se desearan: 0

**Conclusión: ningún registro quedó con imagen irrecuperable.** Las de interfaz (logos/banners) se omitieron a propósito y quedan trazadas arriba con su src.


## Fuera de alcance (no se exportaron)

- Canales de YouTube (páginas UC…) y perfiles de Facebook: no son videos, quedaron fuera de multimedia.json.
- Páginas de SoundCloud (audio 'Kavilando Radio'): quedaron en 'HTML sin clasificar'; el campo `tipo` de multimedia admite spotify pero el scrapeo viejo era SoundCloud.
