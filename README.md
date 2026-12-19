# Lecturas para Todos – Biblioteca Digital

## Información del proyecto

- **Estudiante:** Valeria Acevedo
- **Asignatura:** Desarrollo Frontend II (PFY2202)
- **Actividad:** Evaluación Final Transversal (EFT)
- **Institución:** Duoc UC
- **Año:** 2026

## Enlaces del proyecto

- [Repositorio GitHub](https://github.com/ValeriaAcevedoC/biblioteca-valeria-acevedo-PFY2202)
- [Aplicación publicada en GitHub Pages](https://valeriaacevedoc.github.io/biblioteca-valeria-acevedo-PFY2202/)

## Descripción

Lecturas para Todos es una aplicación web de biblioteca digital que permite consultar un catálogo de libros, explorar diferentes géneros literarios, verificar la disponibilidad de ejemplares y conocer los préstamos asociados a los usuarios registrados.

El proyecto integra los conocimientos adquiridos durante la asignatura Desarrollo Frontend II, incorporando componentes reutilizables, navegación dinámica, gestión de estado global, consumo de servicios REST y GraphQL, manejo de errores, diseño responsive y pruebas automatizadas.

La aplicación utiliza Mock Service Worker (MSW) para simular servicios de backend, permitiendo su funcionamiento sin depender de un servidor externo.

## Funcionalidades principales

### Página de inicio

- Presentación de la biblioteca digital.
- Acceso directo al catálogo y listado de usuarios.
- Visualización de estadísticas generales.
- Cantidad de libros, usuarios, ejemplares disponibles y préstamos activos.

### Catálogo de libros

- Visualización de 24 libros.
- Filtrado por género literario.
- Categorías de fantasía, romance, misterio y ciencia ficción.
- Información de título, autor e ISBN.
- Visualización de ejemplares totales, prestados y disponibles.
- Indicadores visuales de disponibilidad.
- Navegación hacia el detalle de cada libro.

### Detalle de libros

- Información individual de cada libro.
- Consulta de disponibilidad de ejemplares.
- Identificación de usuarios con préstamos activos.
- Visualización de fechas de préstamo y devolución.
- Manejo de libros sin disponibilidad.
- Manejo de libros sin préstamos activos.

### Usuarios de la biblioteca

- Visualización de ocho usuarios registrados.
- Información de nombre y correo electrónico.
- Cantidad de préstamos activos y devueltos.
- Navegación hacia el perfil individual de cada usuario.

### Detalle de usuarios

- Información del perfil del lector.
- Resumen de préstamos totales, activos y devueltos.
- Historial de préstamos.
- Identificación visual del estado de cada préstamo.
- Navegación hacia el detalle de los libros asociados.
- Manejo de usuarios sin préstamos registrados.

### Navegación y diseño

- Navegación mediante React Router.
- Rutas dinámicas para libros y usuarios.
- Identificación de la sección activa.
- Página personalizada de error 404.
- Diseño adaptable a dispositivos móviles y computadores.
- Componentes reutilizables.
- Identidad visual consistente.

## Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| React | Desarrollo de interfaces y componentes |
| Vite | Entorno de desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| Tailwind CSS | Estilos y diseño responsive |
| React Router | Navegación y rutas dinámicas |
| Redux Toolkit | Gestión del estado global |
| React Redux | Integración de Redux con React |
| REST | Consulta de libros y géneros |
| GraphQL | Consulta de usuarios y préstamos |
| Mock Service Worker | Simulación de servicios backend |
| Lucide React | Iconografía |
| Jest | Pruebas unitarias y de integración |
| React Testing Library | Pruebas de componentes |
| Cypress | Pruebas End-to-End |
| Istanbul | Instrumentación y recopilación de cobertura E2E |
| NYC | Generación de reportes de cobertura E2E |
| ESLint | Validación de calidad del código |
| start-server-and-test | Automatización de ejecución de pruebas E2E |
| Git y GitHub | Control de versiones |
| GitHub Pages | Publicación de la aplicación |

## Arquitectura del proyecto

La aplicación utiliza una estructura modular que separa las responsabilidades de presentación, navegación, gestión de estado, comunicación con servicios y pruebas.

```text
biblioteca-valeria-acevedo-PFY2202/
├── cypress/
│   ├── e2e/
│   └── support/
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── inicio/
│   │   ├── libros/
│   │   └── usuarios/
│   ├── hooks/
│   ├── mocks/
│   │   ├── data/
│   │   └── handlers/
│   ├── pages/
│   ├── services/
│   │   └── http/
│   ├── store/
│   ├── tests/
│   │   ├── helpers/
│   │   ├── integracion/
│   │   ├── mocks/
│   │   └── unitarias/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── babel.config.cjs
├── cypress.config.js
├── eslint.config.js
├── jest.config.cjs
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Separación de responsabilidades

- **components:** componentes visuales reutilizables.
- **pages:** vistas principales de la aplicación.
- **hooks:** lógica reutilizable y gestión de consultas.
- **services:** comunicación con servicios REST y GraphQL.
- **services/http:** procesamiento de peticiones y errores HTTP.
- **store:** gestión centralizada del estado mediante Redux Toolkit.
- **mocks:** datos simulados y controladores de MSW.
- **utils:** funciones auxiliares y optimización de consultas.
- **tests:** pruebas unitarias y de integración.
- **cypress:** pruebas automatizadas de extremo a extremo.
- **evidencias:** capturas del funcionamiento y validación del proyecto.

## Navegación mediante React Router

La aplicación implementa rutas estáticas, dinámicas y una ruta comodín para gestionar direcciones no encontradas.

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio |
| `/libros` | Catálogo de libros |
| `/libros/:id` | Detalle individual de un libro |
| `/usuarios` | Listado de usuarios |
| `/usuarios/:id` | Detalle individual de un usuario |
| `*` | Página personalizada de error 404 |

Se utiliza `HashRouter` para permitir la navegación en GitHub Pages sin requerir configuraciones adicionales de un servidor de aplicaciones.

Las importaciones de navegación se realizan desde el paquete `react-router`.

## Consumo de servicios

### API REST

La aplicación utiliza servicios REST simulados para obtener información relacionada con el catálogo.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/generos` | Obtener géneros literarios |
| GET | `/api/libros` | Obtener catálogo de libros |
| GET | `/api/libros?genero=fantasia` | Filtrar libros por género |
| GET | `/api/libros/:id` | Obtener detalle de un libro |
| GET | `/api/estadisticas` | Obtener estadísticas generales del servicio simulado |

### API GraphQL

Las consultas GraphQL permiten obtener información de los usuarios y sus préstamos relacionados.

El endpoint utilizado es:

```text
POST /api/graphql
```

Operaciones implementadas:

- `ObtenerUsuarios`: consulta el listado de usuarios y sus indicadores de préstamos.
- `ObtenerUsuario`: consulta un usuario específico mediante su identificador, incluyendo los libros asociados a sus préstamos.

La integración permite representar relaciones entre usuarios, préstamos y libros.

### Simulación de servicios con MSW

Mock Service Worker intercepta las solicitudes realizadas por la aplicación y proporciona respuestas simuladas.

Esto permite:

- Simular respuestas REST y GraphQL.
- Representar tiempos de espera.
- Simular errores HTTP.
- Comprobar estados de carga.
- Validar mecanismos de recuperación.
- Ejecutar pruebas sin depender de servicios externos.
- Compartir manejadores entre el navegador y las pruebas de integración.

La inicialización de MSW se realiza antes del renderizado de la aplicación y utiliza una importación dinámica.

Su activación puede configurarse mediante la variable `VITE_ENABLE_MSW`.

MSW permanece habilitado en la aplicación publicada para permitir su funcionamiento sin un servidor backend externo.

## Gestión del estado global

Se utiliza Redux Toolkit para centralizar el estado compartido de la biblioteca.

La organización mediante un store y un slice permite mantener una gestión consistente de la información y separar la lógica de estado de los componentes visuales.

Entre las funcionalidades gestionadas se encuentra la selección del género literario utilizado para filtrar el catálogo.

Los hooks personalizados facilitan el acceso a los datos y la reutilización de la lógica de consulta.

## Optimización de consultas

El proyecto incorpora mecanismos destinados a mejorar la eficiencia de las solicitudes:

- Caché temporal de consultas.
- Deduplicación de peticiones pendientes.
- Control y soporte de cancelación de solicitudes.
- Manejo centralizado de errores.
- Control de tiempos de espera.
- Recuperación mediante reintentos.
- Invalidación de caché.
- Separación de la lógica de comunicación HTTP.
- Hooks reutilizables para consultar información.

Estas funcionalidades contribuyen a evitar solicitudes innecesarias y mejorar la experiencia del usuario.

## Manejo de errores y estados

La aplicación contempla diferentes escenarios durante el consumo de información:

- Estados de carga con indicadores visuales.
- Errores de conexión.
- Recursos no encontrados.
- Errores internos del servidor.
- Tiempo de espera agotado.
- Respuestas JSON inválidas.
- Errores asociados a consultas GraphQL.
- Listados sin información.
- Libros sin ejemplares disponibles.
- Libros sin préstamos activos.
- Usuarios sin préstamos registrados.
- Rutas inexistentes.

Los mensajes de error incluyen información comprensible y un botón de reintento cuando corresponde.

## Diseño responsive

La interfaz se adapta a diferentes tamaños de pantalla mediante Tailwind CSS.

Se consideraron los siguientes aspectos:

- Distribución adaptable de tarjetas.
- Navegación accesible desde dispositivos móviles.
- Reorganización de estadísticas y listados.
- Adaptación de filtros y botones.
- Visualización de detalles de libros y usuarios.
- Consistencia de colores, tipografía e iconografía.
- Indicadores visuales de disponibilidad y estado de préstamos.

## Instalación y ejecución

### Requisitos

- Node.js compatible con las dependencias del proyecto.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/ValeriaAcevedoC/biblioteca-valeria-acevedo-PFY2202.git
```

### Ingresar a la carpeta

```bash
cd biblioteca-valeria-acevedo-PFY2202
```

### Instalar dependencias

```bash
npm ci
```

### Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173/
```

## Pruebas automatizadas

El proyecto incorpora pruebas unitarias, de integración y End-to-End para validar el comportamiento de la aplicación.

### Pruebas unitarias y de integración

Se utilizan Jest y React Testing Library para comprobar:

- Renderización de componentes.
- Hooks personalizados.
- Gestión del estado global.
- Funciones auxiliares.
- Servicios REST y GraphQL.
- Procesamiento de respuestas HTTP.
- Manejo de errores.
- Caché y deduplicación de consultas.
- Integración entre componentes y servicios.
- Respuestas simuladas mediante MSW.
- Estados de carga, error y recuperación.

Las pruebas se encuentran organizadas por responsabilidades y reutilizan funciones auxiliares de configuración y renderizado.

Para ejecutar las pruebas:

```bash
npm test
```

Para ejecutar las pruebas en modo interactivo:

```bash
npm run test:watch
```

### Resultados de Jest

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 54 de 54 |
| Pruebas aprobadas | 421 de 421 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100 % |

![Resultados de Jest](evidencias/24_pruebas_unitarias.png)

## Cobertura de código con Jest

Para generar el reporte de cobertura:

```bash
npm run test:coverage
```

El proyecto utiliza el proveedor de cobertura V8 y establece umbrales globales mínimos del 90 % en sentencias, ramas, funciones y líneas.

### Resultados obtenidos

| Indicador | Cobertura |
|---|---:|
| Sentencias (Statements) | 91,83 % |
| Ramas (Branches) | 94,07 % |
| Funciones (Functions) | 94,04 % |
| Líneas (Lines) | 91,83 % |

La cobertura de código obtenida supera el mínimo del 70 % requerido por la pauta de evaluación final.

Los componentes visuales, hooks personalizados, store y funciones auxiliares alcanzaron una cobertura del 100 % en las categorías mostradas por el reporte.

También se incluye el directorio de mocks dentro de la medición de cobertura.

La cobertura global no alcanza el 100 % debido a segmentos pendientes de algunas páginas, archivos de inicialización y mecanismos de simulación.

![Cobertura de código](evidencias/25_cobertura_codigo.png)

### Reporte HTML

El reporte detallado se genera en:

```text
coverage/lcov-report/index.html
```

![Reporte HTML de cobertura](evidencias/26_reporte_html_cobertura.png)

## Pruebas End-to-End

Se utiliza Cypress para validar los flujos completos de navegación e interacción desde la perspectiva del usuario.

### Escenarios evaluados

- Página de inicio y estadísticas.
- Navegación entre secciones.
- Visualización del catálogo.
- Filtrado por género literario.
- Detalle de libros disponibles.
- Detalle de libros sin disponibilidad.
- Listado de usuarios.
- Historial de préstamos.
- Usuarios sin préstamos registrados.
- Navegación entre libros y usuarios.
- Recuperación ante errores REST.
- Recuperación ante errores GraphQL.
- Rutas inexistentes.
- Diseño responsive.

### Ejecución automática

```bash
npm run test:e2e
```

Este comando utiliza `start-server-and-test` para iniciar automáticamente el servidor de desarrollo, esperar su disponibilidad, ejecutar Cypress y detener el servidor al finalizar.

### Ejecución interactiva

```bash
npm run test:e2e:open
```

### Ejecución manual

Con el servidor de desarrollo iniciado mediante:

```bash
npm run dev:e2e
```

Ejecutar en una segunda terminal:

```bash
npx cypress run
```

### Resultados obtenidos

| Archivo de pruebas | Pruebas aprobadas |
|---|---:|
| catalogo.cy.js | 12 |
| detalleLibro.cy.js | 15 |
| detalleUsuario.cy.js | 15 |
| errores.cy.js | 15 |
| inicio.cy.js | 11 |
| navegacion.cy.js | 16 |
| responsive.cy.js | 15 |
| usuarios.cy.js | 12 |
| **Total** | **111** |

- Archivos de pruebas aprobados: 8 de 8.
- Pruebas aprobadas: 111 de 111.
- Pruebas fallidas: 0.
- Pruebas pendientes: 0.
- Pruebas omitidas: 0.

![Resultados de Cypress](evidencias/27_pruebas_e2e.png)

## Cobertura de código con Cypress

Además de la ejecución de pruebas End-to-End, se implementó un mecanismo de medición de cobertura de código independiente del reporte de Jest.

### Herramientas utilizadas

- `vite-plugin-istanbul`: instrumentación del código fuente.
- `istanbul-lib-coverage`: consolidación de los registros de cobertura.
- `nyc`: generación de reportes de cobertura.
- `Cypress`: ejecución de escenarios End-to-End y recopilación de datos desde el navegador.

La instrumentación se activa únicamente cuando Vite se ejecuta en el modo `coverage`.

Esto permite mantener la versión de producción sin instrumentación adicional y conservar los resultados independientes de las pruebas unitarias.

### Ejecución automática con cobertura

```bash
npm run test:e2e:coverage
```

Este comando realiza las siguientes operaciones:

1. Inicia el servidor de desarrollo en modo cobertura.
2. Ejecuta las ocho suites End-to-End.
3. Recopila los registros de cobertura generados en el navegador.
4. Consolida los datos obtenidos durante las pruebas.
5. Finaliza el servidor de desarrollo.
6. Genera los reportes de cobertura en formato texto y HTML.

### Comandos individuales

Iniciar el servidor con instrumentación:

```bash
npm run dev:e2e:coverage
```

Generar el reporte a partir de los registros recopilados:

```bash
npm run report:e2e
```

### Resultados de cobertura E2E

| Indicador | Cobertura |
|---|---:|
| Sentencias (Statements) | 88,69 % |
| Ramas (Branches) | 74,19 % |
| Funciones (Functions) | 92,96 % |
| Líneas (Lines) | 88,62 % |

Los cuatro indicadores del reporte E2E superan el mínimo del 50 % solicitado en la pauta de evaluación final.

![Cobertura de pruebas E2E](evidencias/30_cobertura_e2e.png)

### Reporte HTML de cobertura E2E

El reporte detallado se genera en:

```text
coverage-e2e/index.html
```

Este reporte permite consultar los porcentajes de cobertura por directorios y archivos.

![Reporte HTML de cobertura E2E](evidencias/31_reporte_html_cobertura_e2e.png)

### Separación de reportes

| Herramienta | Directorio |
|---|---|
| Jest | `coverage/` |
| Cypress | `coverage-e2e/` |
| Registros temporales E2E | `.nyc_output-e2e/` |

Los registros temporales de Cypress se reinician al iniciar una nueva ejecución automatizada.

Los directorios generados se encuentran excluidos del control de versiones mediante `.gitignore`, evitando incorporar archivos temporales innecesarios al repositorio.

Los resultados de Jest y Cypress se generan mediante mecanismos diferentes. Jest utiliza V8 y Cypress recopila la cobertura del código instrumentado y registrado en el navegador mediante Istanbul.

Por lo tanto, sus porcentajes se presentan de forma independiente, sin sumarlos ni promediarlos. El reporte E2E no necesariamente representa archivos que no se cargaron en el navegador ni expresiones que no quedaron reflejadas en la instrumentación.

## Comparación de resultados de cobertura

| Indicador | Jest | Cypress |
|---|---:|---:|
| Sentencias | 91,83 % | 88,69 % |
| Ramas | 94,07 % | 74,19 % |
| Funciones | 94,04 % | 92,96 % |
| Líneas | 91,83 % | 88,62 % |

### Comparación con la pauta de evaluación

| Criterio | Mínimo requerido | Cobertura de líneas obtenida |
|---|---:|---:|
| Pruebas unitarias e integración | Superior al 70 % | 91,83 % |
| Pruebas End-to-End | Superior al 50 % | 88,62 % |

Los porcentajes reportados por ambas herramientas superan los mínimos establecidos para la Evaluación Final Transversal.

## Resumen general de pruebas

| Tipo de prueba | Aprobadas | Fallidas |
|---|---:|---:|
| Unitarias y de integración | 421 | 0 |
| End-to-End | 111 | 0 |
| **Total** | **532** | **0** |

Los resultados evidencian una aprobación del 100 % de las pruebas automatizadas documentadas.

## Calidad del código

Se utiliza ESLint para identificar problemas de sintaxis, estilo y buenas prácticas de desarrollo.

```bash
npm run lint
```

La configuración incorpora reglas adicionales destinadas a controlar:

- Complejidad ciclomática.
- Cantidad de líneas por archivo.
- Cantidad de líneas por función.
- Profundidad de bloques.
- Cantidad de parámetros.
- Comparaciones estrictas.
- Variables sin utilizar.
- Uso de declaraciones modernas de JavaScript.
- Configuración específica para archivos de pruebas y Cypress.

La validación final se ejecutó sin errores reportados.

![Validación ESLint](evidencias/29_validacion_eslint.png)

## Compilación de producción

Para generar la versión de producción:

```bash
npm run build
```

La compilación genera los archivos estáticos en la carpeta `dist/`.

La compilación final se completó correctamente mediante Vite 8.4.4.

Vite informó una advertencia relacionada con el tamaño del archivo JavaScript correspondiente a MSW, de aproximadamente 625,91 kB antes de compresión gzip.

Esta advertencia no impide la construcción ni la publicación de la aplicación.

MSW utiliza una importación dinámica y se encuentra separado del archivo principal de la aplicación. Su permanencia en la versión publicada permite ofrecer un funcionamiento independiente de servicios backend externos.

La instrumentación de cobertura E2E no se activa durante la compilación normal de producción.

![Compilación de producción](evidencias/28_compilacion_produccion.png)

Para visualizar localmente la versión compilada:

```bash
npm run preview
```

## Despliegue en GitHub Pages

La aplicación se encuentra publicada mediante GitHub Pages.

- Rama de código fuente: `main`.
- Rama de publicación: `gh-pages`.
- Directorio de compilación: `dist`.
- Navegación mediante rutas hash.
- HTTPS habilitado.

La configuración de Vite incorpora la ruta base correspondiente al repositorio para la compilación de producción y su vista previa.

El servidor de desarrollo utiliza la ruta raíz local.

Para actualizar la publicación:

```bash
npm run deploy
```

Este comando ejecuta automáticamente la compilación y publica los archivos generados.

**Aplicación disponible en:**

https://valeriaacevedoc.github.io/biblioteca-valeria-acevedo-PFY2202/

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm ci` | Instalar dependencias del proyecto |
| `npm run dev` | Iniciar servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Visualizar compilación de producción |
| `npm run lint` | Validar calidad del código |
| `npm test` | Ejecutar pruebas Jest |
| `npm run test:watch` | Ejecutar Jest en modo interactivo |
| `npm run test:coverage` | Generar cobertura mediante Jest |
| `npm run dev:e2e` | Iniciar servidor para pruebas E2E |
| `npm run cypress:open` | Abrir interfaz de Cypress |
| `npm run cypress:run` | Ejecutar Cypress |
| `npm run test:e2e` | Ejecutar pruebas E2E automáticamente |
| `npm run test:e2e:open` | Ejecutar Cypress en modo interactivo |
| `npm run dev:e2e:coverage` | Iniciar servidor instrumentado |
| `npm run test:e2e:coverage` | Ejecutar pruebas E2E con cobertura |
| `npm run report:e2e` | Generar reporte de cobertura E2E |
| `npm run deploy` | Publicar aplicación en GitHub Pages |

## Evidencias del proyecto

### 1. Página de inicio

Presentación de la biblioteca y estadísticas generales.

![Página de inicio](evidencias/01_inicio.png)

### 2. Catálogo de libros

Visualización de los libros disponibles en la biblioteca.

![Catálogo de libros](evidencias/02_catalogo_libros.png)

### 3. Filtro por género

Filtrado dinámico del catálogo por género literario.

![Filtro por género](evidencias/03_filtro_genero.png)

### 4. Detalle de libro disponible

Información individual del libro, disponibilidad y préstamos activos.

![Detalle de libro disponible](evidencias/04_detalle_libro_disponible.png)

### 5. Detalle de libro sin disponibilidad

Visualización de un libro cuyos ejemplares se encuentran prestados.

![Libro sin disponibilidad](evidencias/05_detalle_libro_sin_disponibilidad.png)

### 6. Detalle de libro sin préstamos

Manejo del estado vacío cuando no existen préstamos activos.

![Libro sin préstamos](evidencias/06_detalle_libro_sin_prestamos.png)

### 7. Listado de usuarios

Visualización de usuarios registrados y resumen de sus préstamos.

![Listado de usuarios](evidencias/07_listado_usuarios.png)

### 8. Detalle de usuario con préstamos

Perfil del lector e historial de préstamos activos y devueltos.

![Usuario con préstamos](evidencias/08_detalle_usuario_con_prestamos.png)

### 9. Detalle de usuario sin préstamos

Manejo del estado vacío en el historial de préstamos.

![Usuario sin préstamos](evidencias/09_detalle_usuario_sin_prestamos.png)

### 10. Página no encontrada

Página personalizada para rutas inexistentes.

![Página 404](evidencias/10_pagina_no_encontrada.png)

### 11. Inicio responsive

Adaptación de la página principal a dispositivos móviles.

![Inicio responsive](evidencias/11_inicio_responsive.png)

### 12. Catálogo responsive

Adaptación del catálogo y filtros a pantallas pequeñas.

![Catálogo responsive](evidencias/12_catalogo_responsive.png)

### 13. Usuarios responsive

Adaptación del listado de usuarios a dispositivos móviles.

![Usuarios responsive](evidencias/13_usuarios_responsive.png)

### 14. Detalle de libro responsive

Visualización móvil del detalle de un libro y sus préstamos.

![Detalle de libro responsive](evidencias/14_detalle_libro_responsive.png)

### 15. Detalle de usuario responsive

Adaptación móvil del perfil e historial de préstamos del lector.

![Detalle de usuario responsive](evidencias/15_detalle_usuario_responsive.png)

### 16. Error REST

Simulación de un error del servidor durante la consulta del catálogo.

![Error REST](evidencias/16_error_rest.png)

### 17. Recuperación de error REST

Restablecimiento de la consulta y visualización del catálogo.

![Recuperación REST](evidencias/17_recuperacion_error_rest.png)

### 18. Error GraphQL

Simulación de un error durante la consulta de usuarios.

![Error GraphQL](evidencias/18_error_graphql.png)

### 19. Recuperación de error GraphQL

Restablecimiento de la consulta y visualización de usuarios.

![Recuperación GraphQL](evidencias/19_recuperacion_error_graphql.png)

### 20. Estado de carga

Indicador visual durante la obtención de información.

![Estado de carga](evidencias/20_estado_carga.png)

### 21. Consumo de API REST

Solicitudes REST verificadas mediante las herramientas de desarrollo del navegador.

![Consumo REST](evidencias/21_consumo_api_rest.png)

### 22. Consumo de API GraphQL

Visualización de la consulta GraphQL enviada desde la aplicación.

![Consumo GraphQL](evidencias/22_consumo_api_graphql.png)

### 23. Respuesta de API GraphQL

Respuesta estructurada con usuarios, préstamos y libros relacionados.

![Respuesta GraphQL](evidencias/23_respuesta_api_graphql.png)

### 24. Pruebas unitarias y de integración

Ejecución exitosa de las 421 pruebas mediante Jest, distribuidas en 54 suites.

![Pruebas Jest](evidencias/24_pruebas_unitarias.png)

### 25. Cobertura de código Jest

Resultados generales de cobertura obtenidos mediante Jest, alcanzando un 91,83 % de líneas cubiertas.

![Cobertura Jest](evidencias/25_cobertura_codigo.png)

### 26. Reporte HTML de cobertura Jest

Visualización detallada de la cobertura por directorios.

![Reporte HTML Jest](evidencias/26_reporte_html_cobertura.png)

### 27. Pruebas End-to-End

Ejecución exitosa de las 111 pruebas mediante Cypress, distribuidas en ocho archivos de pruebas.

![Pruebas E2E](evidencias/27_pruebas_e2e.png)

### 28. Compilación de producción

Generación exitosa de los archivos de producción mediante Vite 8.4.4.

![Build de producción](evidencias/28_compilacion_produccion.png)

### 29. Validación ESLint

Comprobación de la calidad del código sin errores reportados.

![ESLint](evidencias/29_validacion_eslint.png)

### 30. Cobertura de pruebas End-to-End

Resultados generales de cobertura obtenidos durante la ejecución de las pruebas Cypress mediante Istanbul y NYC.

Se alcanzó un 88,69 % de sentencias, 74,19 % de ramas, 92,96 % de funciones y 88,62 % de líneas en el reporte E2E.

![Cobertura E2E](evidencias/30_cobertura_e2e.png)

### 31. Reporte HTML de cobertura End-to-End

Visualización del reporte HTML de cobertura generado mediante NYC, permitiendo identificar los porcentajes obtenidos por directorios y archivos instrumentados.

![Reporte HTML cobertura E2E](evidencias/31_reporte_html_cobertura_e2e.png)

## Mejoras incorporadas a partir de la retroalimentación docente

Durante el desarrollo de esta evaluación se consideraron las oportunidades de mejora identificadas en las actividades anteriores de la asignatura.

| Observación docente | Mejora incorporada |
|---|---|
| Unificar importaciones de navegación | Uso de `react-router` en componentes, páginas y pruebas |
| Separar componentes con demasiado JSX | Extracción de cabeceras, listados, tarjetas y resúmenes |
| Dividir la lógica de las solicitudes HTTP | Separación de URL, timeout, validación HTTP, procesamiento JSON y normalización de errores |
| Organizar las pruebas por flujo | Pruebas unitarias y de integración separadas por responsabilidad y helpers compartidos |
| Incluir los mocks en la cobertura | Incorporación de `src/mocks` en la medición de Jest y pruebas de manejadores |
| Automatizar las pruebas E2E | Incorporación de `start-server-and-test` |
| Cargar MSW de forma diferida | Importación dinámica y activación configurable de MSW |
| Mejorar las reglas de linting | Incorporación de reglas de complejidad, extensión de archivos y tamaño de funciones |
| Mantener escenarios E2E independientes | Configuración de aislamiento entre pruebas |
| Definir umbrales mínimos de cobertura | Configuración de umbrales globales del 90 % para Jest |
| Medir la cobertura de los escenarios E2E | Implementación de Istanbul y NYC con reportes independientes |

La carga diferida de MSW permitió separar su archivo del código principal, aunque permanece una advertencia por el tamaño de su chunk.

Los umbrales de cobertura se encuentran definidos globalmente, manteniéndose como posible mejora futura la incorporación de umbrales específicos por directorio.

## Buenas prácticas aplicadas

Durante el desarrollo se consideraron las siguientes buenas prácticas:

- Separación de responsabilidades.
- Principio de responsabilidad única.
- Componentes reutilizables.
- Hooks personalizados.
- Organización modular del código.
- Gestión centralizada del estado.
- Consumo de servicios REST y GraphQL.
- Manejo centralizado de errores.
- Optimización de solicitudes.
- Caché temporal e invalidación.
- Deduplicación de consultas.
- Diseño responsive.
- Indicadores accesibles de carga y error.
- Pruebas unitarias y de integración.
- Pruebas End-to-End automatizadas.
- Medición independiente de cobertura.
- Validación estática del código.
- Control de versiones mediante Git.
- Documentación técnica.
- Publicación de la aplicación.
- Exclusión de dependencias y archivos generados del repositorio.

## Conclusión

El desarrollo de Lecturas para Todos permitió integrar los conocimientos adquiridos durante la asignatura Desarrollo Frontend II mediante la construcción de una aplicación web modular, responsive y orientada a la experiencia del usuario.

La implementación de servicios REST y GraphQL simulados, junto con Redux Toolkit, React Router y los mecanismos de optimización de consultas, permitió desarrollar una solución organizada y mantenible.

La separación de componentes, servicios, hooks y utilidades permitió mejorar la legibilidad del código y facilitar su mantenimiento y validación mediante pruebas automatizadas.

La incorporación de 421 pruebas unitarias y de integración, distribuidas en 54 suites, permitió obtener una cobertura global de líneas del 91,83 % mediante Jest.

Adicionalmente, las 111 pruebas End-to-End, distribuidas en ocho archivos de Cypress, permitieron validar los principales flujos de navegación, interacción, recuperación de errores y adaptación responsive de la aplicación, obteniendo un 88,62 % de cobertura de líneas en el reporte E2E generado mediante Istanbul y NYC.

En total, se documentaron 532 pruebas automatizadas aprobadas, sin pruebas fallidas, superando los porcentajes mínimos de cobertura establecidos en la pauta de evaluación final.

Asimismo, se incorporaron las mejoras identificadas en la retroalimentación docente de actividades anteriores, fortaleciendo la separación de responsabilidades, organización de pruebas, automatización y calidad del código.

Finalmente, la compilación de producción y la publicación mediante GitHub Pages permiten disponer de una versión accesible de la aplicación, complementada con documentación técnica y 31 evidencias de funcionamiento y validación.

---

**Desarrollado por Valeria Acevedo**

Desarrollo Frontend II – PFY2202

Evaluación Final Transversal – Duoc UC, 2026.