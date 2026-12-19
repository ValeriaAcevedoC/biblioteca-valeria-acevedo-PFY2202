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
| ESLint | Validación de calidad del código |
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

## Consumo de servicios

### API REST

La aplicación utiliza servicios REST simulados para obtener información relacionada con el catálogo.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/generos` | Obtener géneros literarios |
| GET | `/api/libros` | Obtener catálogo de libros |
| GET | `/api/libros?genero=fantasia` | Filtrar libros por género |
| GET | `/api/libros/:id` | Obtener detalle de un libro |

### API GraphQL

Las consultas GraphQL permiten obtener información de los usuarios y sus préstamos relacionados.

El endpoint utilizado es:

```text
POST /api/graphql
```

Operaciones implementadas:

- `ObtenerUsuarios`: consulta el listado de usuarios y sus préstamos.
- `ObtenerUsuario`: consulta un usuario específico mediante su identificador.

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

## Gestión del estado global

Se utiliza Redux Toolkit para centralizar el estado compartido de la biblioteca.

La organización mediante un store y un slice permite mantener una gestión consistente de la información y separar la lógica de estado de los componentes visuales.

Los hooks personalizados facilitan el acceso a los datos y la reutilización de la lógica de consulta.

## Optimización de consultas

El proyecto incorpora mecanismos destinados a mejorar la eficiencia de las solicitudes:

- Caché de consultas.
- Deduplicación de peticiones pendientes.
- Control y cancelación de solicitudes.
- Manejo centralizado de errores.
- Control de tiempos de espera.
- Recuperación mediante reintentos.
- Separación de la lógica de comunicación HTTP.

Estas funcionalidades contribuyen a evitar solicitudes innecesarias y mejorar la experiencia del usuario.

## Manejo de errores y estados

La aplicación contempla diferentes escenarios durante el consumo de información:

- Estados de carga con indicadores visuales.
- Errores de conexión.
- Recursos no encontrados.
- Errores internos del servidor.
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

Para ejecutar las pruebas:

```bash
npm test
```

### Resultados de Jest

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 54 de 54 |
| Pruebas aprobadas | 421 de 421 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100 % |

![Resultados de Jest](evidencias/24_pruebas_unitarias.png)

## Cobertura de código

Para generar el reporte de cobertura:

```bash
npm run test:coverage
```

### Resultados obtenidos

| Indicador | Cobertura |
|---|---:|
| Sentencias (Statements) | 91,83 % |
| Ramas (Branches) | 94,07 % |
| Funciones (Functions) | 94,04 % |
| Líneas (Lines) | 91,83 % |

Los componentes visuales, hooks personalizados, servicios principales, store y funciones auxiliares alcanzaron una cobertura del 100 % en las categorías mostradas por el reporte.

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

### Ejecución automática

```bash
npm run test:e2e
```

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

## Resumen general de pruebas

| Tipo de prueba | Aprobadas | Fallidas |
|---|---:|---:|
| Unitarias y de integración | 421 | 0 |
| End-to-End | 111 | 0 |
| **Total** | **532** | **0** |

Los resultados evidencian una aprobación del 100 % de las pruebas automatizadas ejecutadas.

## Calidad del código

Se utiliza ESLint para identificar problemas de sintaxis, estilo y buenas prácticas de desarrollo.

```bash
npm run lint
```

La validación final se ejecutó sin errores reportados.

![Validación ESLint](evidencias/29_validacion_eslint.png)

## Compilación de producción

Para generar la versión de producción:

```bash
npm run build
```

La compilación genera los archivos estáticos en la carpeta `dist/`.

La compilación se completó correctamente. Vite informó una advertencia relacionada con el tamaño de uno de los archivos JavaScript generados, sin impedir la construcción ni la publicación de la aplicación.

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

La configuración de Vite incorpora la ruta base correspondiente al repositorio.

Para actualizar la publicación:

```bash
npm run deploy
```

Este comando ejecuta automáticamente la compilación y publica los archivos generados.

**Aplicación disponible en:**

https://valeriaacevedoc.github.io/biblioteca-valeria-acevedo-PFY2202/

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

Adaptación móvil del perfil e historial de préstamos.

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

Ejecución exitosa de las 421 pruebas mediante Jest.

![Pruebas Jest](evidencias/24_pruebas_unitarias.png)

### 25. Cobertura de código

Resultados generales de cobertura obtenidos mediante Jest.

![Cobertura](evidencias/25_cobertura_codigo.png)

### 26. Reporte HTML de cobertura

Visualización detallada de la cobertura por directorios.

![Reporte HTML](evidencias/26_reporte_html_cobertura.png)

### 27. Pruebas End-to-End

Ejecución exitosa de las 111 pruebas mediante Cypress.

![Pruebas E2E](evidencias/27_pruebas_e2e.png)

### 28. Compilación de producción

Generación exitosa de los archivos de producción mediante Vite.

![Build de producción](evidencias/28_compilacion_produccion.png)

### 29. Validación ESLint

Comprobación de la calidad del código sin errores reportados.

![ESLint](evidencias/29_validacion_eslint.png)

## Buenas prácticas aplicadas

Durante el desarrollo se consideraron las siguientes buenas prácticas:

- Separación de responsabilidades.
- Componentes reutilizables.
- Hooks personalizados.
- Organización modular del código.
- Gestión centralizada del estado.
- Consumo de servicios REST y GraphQL.
- Manejo centralizado de errores.
- Optimización de solicitudes.
- Diseño responsive.
- Pruebas automatizadas.
- Validación estática del código.
- Control de versiones mediante Git.
- Documentación técnica.
- Publicación de la aplicación.

## Conclusión

El desarrollo de Lecturas para Todos permitió integrar los conocimientos adquiridos durante la asignatura Desarrollo Frontend II mediante la construcción de una aplicación web modular, responsive y orientada a la experiencia del usuario.

La implementación de servicios REST y GraphQL simulados, junto con Redux Toolkit, React Router y los mecanismos de optimización de consultas, permitió desarrollar una solución organizada y mantenible.

La incorporación de 421 pruebas unitarias y de integración, junto con 111 pruebas End-to-End, permitió validar diferentes funcionalidades y escenarios de error, alcanzando un total de 532 pruebas aprobadas y una cobertura global de líneas del 91,83 %.

Finalmente, la compilación de producción y la publicación mediante GitHub Pages permiten disponer de una versión accesible de la aplicación, complementada con documentación técnica y 29 evidencias de funcionamiento.

---

**Desarrollado por Valeria Acevedo**

Desarrollo Frontend II – PFY2202

Evaluación Final Transversal – Duoc UC, 2026.