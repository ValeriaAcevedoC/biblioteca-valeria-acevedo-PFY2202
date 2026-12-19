# Lecturas para Todos – Biblioteca Digital

## Información del proyecto

- **Estudiante:** Valeria Acevedo
- **Asignatura:** Desarrollo Frontend II (PFY2202)
- **Actividad:** Evaluación Final Transversal (EFT)
- **Institución:** Duoc UC
- **Año:** 2026

## 1. Descripción del proyecto

Lecturas para Todos es una aplicación web de biblioteca digital que permite consultar un catálogo de libros, explorar diferentes géneros literarios, verificar la disponibilidad de ejemplares y conocer los préstamos asociados a los usuarios de la biblioteca.

La aplicación integra servicios REST y GraphQL simulados mediante Mock Service Worker (MSW), administración del estado global con Redux Toolkit, navegación mediante React Router y una interfaz adaptable a dispositivos móviles.

El proyecto incorpora mecanismos de manejo de errores, estados de carga, recuperación de consultas y pruebas automatizadas para garantizar la calidad y estabilidad de sus funcionalidades.

## 2. Objetivos

- Desarrollar una aplicación frontend modular y reutilizable.
- Integrar servicios REST y GraphQL.
- Administrar el estado global mediante Redux Toolkit.
- Implementar navegación entre diferentes vistas.
- Gestionar estados de carga, errores y ausencia de información.
- Implementar mecanismos de recuperación ante errores.
- Garantizar una experiencia de usuario adaptable a diferentes dispositivos.
- Validar las funcionalidades mediante pruebas unitarias, de integración y E2E.

## 3. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| React | Desarrollo de interfaces de usuario |
| Vite | Entorno de desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| React Router | Navegación entre vistas |
| Redux Toolkit | Administración del estado global |
| REST | Consulta de libros, géneros y estadísticas |
| GraphQL | Consulta de usuarios y préstamos |
| MSW | Simulación de servicios y respuestas HTTP |
| Jest | Ejecución de pruebas automatizadas |
| React Testing Library | Pruebas de componentes |
| Cypress | Pruebas de extremo a extremo |
| ESLint | Validación de calidad del código |
| Git y GitHub | Control de versiones |

## 4. Funcionalidades implementadas

### 4.1. Página de inicio

La página principal presenta la biblioteca digital y permite acceder al catálogo de libros y al listado de usuarios.

Además, muestra estadísticas obtenidas desde los servicios simulados:

- 24 libros en el catálogo.
- 8 usuarios registrados.
- 84 ejemplares disponibles.
- 10 préstamos activos.

### 4.2. Catálogo de libros

Permite consultar la colección de libros y visualizar:

- Título.
- Autor.
- ISBN.
- Género literario.
- Cantidad total de ejemplares.
- Ejemplares prestados.
- Ejemplares disponibles.
- Estado de disponibilidad.

También incorpora filtros por género literario:

- Todos.
- Fantasía.
- Romance.
- Misterio.
- Ciencia ficción.

### 4.3. Detalle de libro

Presenta información específica del libro seleccionado, incluyendo su disponibilidad y los usuarios que mantienen préstamos activos.

La interfaz contempla libros con ejemplares disponibles, libros sin disponibilidad y libros sin préstamos activos.

### 4.4. Listado de usuarios

Permite visualizar los usuarios registrados en la biblioteca mediante tarjetas que presentan:

- Nombre.
- Correo electrónico.
- Cantidad de préstamos activos.
- Cantidad de préstamos devueltos.
- Acceso al historial de préstamos.

### 4.5. Detalle de usuario

Presenta el perfil del lector y su historial de préstamos, diferenciando los préstamos activos de los devueltos.

Incluye fechas de préstamo y devolución, información de los libros asociados y navegación hacia el detalle de cada libro.

También contempla usuarios sin préstamos registrados.

### 4.6. Navegación

La aplicación utiliza React Router con HashRouter para facilitar la navegación y permitir su publicación en GitHub Pages.

Incluye una página personalizada de error 404 para rutas inexistentes.

### 4.7. Diseño responsive

La interfaz se adapta a diferentes tamaños de pantalla mediante una distribución flexible de sus componentes.

Se verificó su funcionamiento tanto en escritorio como en dispositivos móviles, incluyendo:

- Página de inicio.
- Catálogo de libros.
- Listado de usuarios.
- Detalle de libro.
- Detalle de usuario.

## 5. Arquitectura del proyecto

La aplicación utiliza una arquitectura modular que separa la presentación, la lógica de negocio, la administración del estado y la comunicación con los servicios.

```text
src/
├── components/
│   ├── inicio/
│   ├── libros/
│   └── usuarios/
├── hooks/
├── mocks/
│   ├── data/
│   └── handlers/
├── pages/
├── services/
│   └── http/
├── store/
├── tests/
│   ├── unitarias/
│   └── integracion/
├── utils/
├── App.jsx
├── main.jsx
└── index.css

cypress/
evidencias/
public/
```

### Responsabilidades de las capas

| Capa | Responsabilidad |
|---|---|
| Components | Componentes visuales reutilizables |
| Pages | Vistas principales de la aplicación |
| Hooks | Encapsulación de lógica y consultas |
| Services | Comunicación con REST y GraphQL |
| Store | Administración del estado global |
| Mocks | Simulación de servicios y datos |
| Utils | Funciones auxiliares y lógica reutilizable |
| Tests | Validación unitaria y de integración |
| Cypress | Validación de flujos completos |
| Evidencias | Registro visual del funcionamiento |

Esta separación favorece la mantenibilidad, reutilización, escalabilidad y facilidad de prueba del código.

## 6. Integración de servicios

### 6.1. API REST

Los servicios REST permiten obtener información relacionada con los libros, géneros y estadísticas de la biblioteca.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/generos` | Obtener géneros literarios |
| GET | `/api/libros` | Obtener catálogo de libros |
| GET | `/api/libros?genero=fantasia` | Filtrar libros por género |
| GET | `/api/libros/:id` | Obtener detalle de un libro |
| GET | `/api/estadisticas` | Obtener estadísticas generales |

### 6.2. GraphQL

GraphQL permite consultar información relacionada con los usuarios y sus préstamos.

**Endpoint:**

```text
POST /api/graphql
```

**Operaciones implementadas:**

| Operación | Descripción |
|---|---|
| ObtenerUsuarios | Consulta el listado de usuarios |
| ObtenerUsuario | Consulta el detalle de un usuario y sus préstamos |

Ejemplo de consulta:

```graphql
query ObtenerUsuarios {
  usuarios {
    id
    nombre
    correo
    prestamos {
      id
      estado
      fechaPrestamo
      fechaDevolucion
      libro {
        id
        titulo
        autor
      }
    }
  }
}
```

### 6.3. Simulación mediante MSW

Mock Service Worker permite interceptar las solicitudes HTTP y GraphQL para entregar respuestas simuladas sin depender de un servidor backend externo.

Se implementaron escenarios de respuestas exitosas, errores de servidor, errores de red, errores GraphQL y recursos inexistentes.

## 7. Administración del estado

La aplicación utiliza Redux Toolkit para centralizar el estado global de la biblioteca.

La configuración se encuentra en:

```text
src/store/store.js
src/store/bibliotecaSlice.js
```

Los hooks personalizados permiten separar la lógica de consulta de los componentes visuales.

Entre los hooks implementados se encuentran:

- useCatalogo.
- useConsulta.
- useDetalleLibro.
- useDetalleUsuario.
- useEstadisticas.
- useUsuarios.

## 8. Manejo de errores y optimización

La aplicación incorpora mecanismos orientados a mejorar la estabilidad y experiencia de usuario:

- Indicadores de carga durante consultas.
- Mensajes de error comprensibles.
- Botones para reintentar solicitudes.
- Manejo de errores HTTP.
- Manejo de errores GraphQL.
- Control de solicitudes pendientes.
- Cancelación de peticiones.
- Almacenamiento temporal de consultas mediante caché.
- Prevención de solicitudes duplicadas.
- Manejo de estados sin información.
- Normalización de errores.

La simulación controlada de errores permite verificar la recuperación de la aplicación sin depender de fallas reales de un servidor.

## 9. Instalación y ejecución

### Requisitos

- Node.js compatible con la versión de Vite utilizada.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/ValeriaAcevedoC/biblioteca-valeria-acevedo-PFY2202.git
```

### Acceder al proyecto

```bash
cd biblioteca-valeria-acevedo-PFY2202
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar en desarrollo

```bash
npm run dev -- --host 127.0.0.1
```

Abrir en el navegador:

```text
http://127.0.0.1:5173/
```

### Compilar para producción

```bash
npm run build
```

### Visualizar la compilación

```bash
npm run preview
```

## 10. Pruebas automatizadas

### 10.1. Pruebas unitarias y de integración

Se utilizaron Jest y React Testing Library para validar componentes, hooks, servicios, funciones auxiliares y la integración entre las diferentes capas de la aplicación.

Para ejecutar las pruebas:

```bash
npm test
```

Resultados obtenidos:

| Indicador | Resultado |
|---|---:|
| Suites ejecutadas | 54 |
| Suites aprobadas | 54 |
| Pruebas ejecutadas | 421 |
| Pruebas aprobadas | 421 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100 % |

### 10.2. Cobertura de código

Para generar el reporte de cobertura:

```bash
npm run test:coverage
```

Resultados:

| Métrica | Cobertura |
|---|---:|
| Sentencias | 91,83 % |
| Ramas | 94,07 % |
| Funciones | 94,04 % |
| Líneas | 91,83 % |

Los componentes visuales, hooks personalizados, servicios principales, almacenamiento global y funciones auxiliares presentan una cobertura de sentencias del 100 %.

El reporte HTML se genera en:

```text
coverage/lcov-report/index.html
```

La cobertura global no alcanza el 100 %, principalmente debido a archivos de inicialización, configuración de mocks y algunas páginas y ramas no cubiertas por Jest.

### 10.3. Pruebas de extremo a extremo (E2E)

Se utilizó Cypress para validar los flujos completos de navegación, consultas, manejo de errores y adaptación responsive.

Para ejecutar las pruebas, primero se debe iniciar el servidor:

```bash
npm run dev -- --host 127.0.0.1
```

En una segunda terminal:

```bash
npx cypress run
```

Resultados obtenidos:

| Archivo | Pruebas aprobadas |
|---|---:|
| catalogo.cy.js | 12/12 |
| detalleLibro.cy.js | 15/15 |
| detalleUsuario.cy.js | 15/15 |
| errores.cy.js | 15/15 |
| inicio.cy.js | 11/11 |
| navegacion.cy.js | 16/16 |
| responsive.cy.js | 15/15 |
| usuarios.cy.js | 12/12 |
| **Total** | **111/111** |

### 10.4. Resumen general de pruebas

| Tipo de prueba | Aprobadas | Fallidas |
|---|---:|---:|
| Unitarias e integración | 421 | 0 |
| Extremo a extremo | 111 | 0 |
| **Total** | **532** | **0** |

Todas las pruebas automatizadas ejecutadas finalizaron correctamente.

## 11. Calidad del código y compilación

La calidad del código se verificó mediante ESLint:

```bash
npm run lint
```

También se realizó una compilación de producción:

```bash
npm run build
```

La compilación finalizó correctamente y generó los archivos de distribución en la carpeta `dist`.

Vite presentó una advertencia relacionada con el tamaño de un archivo JavaScript superior a 500 kB. Esta advertencia no impidió la compilación y constituye una oportunidad de optimización futura.

## 12. Evidencias del funcionamiento

### Evidencia 01 – Página de inicio

Presentación de la biblioteca y estadísticas generales.

![Página de inicio](evidencias/01_inicio.png)

### Evidencia 02 – Catálogo de libros

Visualización de la colección de libros y disponibilidad.

![Catálogo de libros](evidencias/02_catalogo_libros.png)

### Evidencia 03 – Filtro por género

Filtrado dinámico de libros según el género seleccionado.

![Filtro por género](evidencias/03_filtro_genero.png)

### Evidencia 04 – Detalle de libro disponible

Información del libro, disponibilidad y usuarios con préstamos activos.

![Detalle de libro disponible](evidencias/04_detalle_libro_disponible.png)

### Evidencia 05 – Libro sin disponibilidad

Visualización de un libro con todos sus ejemplares prestados.

![Libro sin disponibilidad](evidencias/05_detalle_libro_sin_disponibilidad.png)

### Evidencia 06 – Libro sin préstamos activos

Manejo del estado vacío cuando ningún usuario tiene prestado el libro.

![Libro sin préstamos](evidencias/06_detalle_libro_sin_prestamos.png)

### Evidencia 07 – Listado de usuarios

Visualización de los usuarios registrados mediante GraphQL.

![Listado de usuarios](evidencias/07_listado_usuarios.png)

### Evidencia 08 – Usuario con préstamos

Detalle del usuario e historial de préstamos activos y devueltos.

![Usuario con préstamos](evidencias/08_detalle_usuario_con_prestamos.png)

### Evidencia 09 – Usuario sin préstamos

Manejo del estado vacío en el historial de préstamos.

![Usuario sin préstamos](evidencias/09_detalle_usuario_sin_prestamos.png)

### Evidencia 10 – Página no encontrada

Página personalizada para rutas inexistentes.

![Página no encontrada](evidencias/10_pagina_no_encontrada.png)

### Evidencia 11 – Inicio responsive

Adaptación de la página principal a dispositivos móviles.

![Inicio responsive](evidencias/11_inicio_responsive.png)

### Evidencia 12 – Catálogo responsive

Adaptación del catálogo y filtros a dispositivos móviles.

![Catálogo responsive](evidencias/12_catalogo_responsive.png)

### Evidencia 13 – Usuarios responsive

Distribución vertical de las tarjetas de usuarios.

![Usuarios responsive](evidencias/13_usuarios_responsive.png)

### Evidencia 14 – Detalle de libro responsive

Adaptación de la información del libro y sus préstamos.

![Detalle de libro responsive](evidencias/14_detalle_libro_responsive.png)

### Evidencia 15 – Detalle de usuario responsive

Adaptación del perfil y del historial de préstamos.

![Detalle de usuario responsive](evidencias/15_detalle_usuario_responsive.png)

### Evidencia 16 – Error REST

Simulación de un error de servidor durante la consulta del catálogo.

![Error REST](evidencias/16_error_rest.png)

### Evidencia 17 – Recuperación de error REST

Recuperación de la información mediante el mecanismo de reintento.

![Recuperación REST](evidencias/17_recuperacion_error_rest.png)

### Evidencia 18 – Error GraphQL

Visualización del mensaje de error durante una consulta de usuarios.

![Error GraphQL](evidencias/18_error_graphql.png)

### Evidencia 19 – Recuperación de error GraphQL

Restablecimiento de la consulta y visualización del listado de usuarios.

![Recuperación GraphQL](evidencias/19_recuperacion_error_graphql.png)

### Evidencia 20 – Estado de carga

Indicador visual durante la obtención de información.

![Estado de carga](evidencias/20_estado_carga.png)

### Evidencia 21 – Consumo de API REST

Verificación de solicitudes REST mediante las herramientas de desarrollo del navegador.

![Consumo REST](evidencias/21_consumo_api_rest.png)

### Evidencia 22 – Consumo de API GraphQL

Verificación de la operación GraphQL enviada al servicio simulado.

![Consumo GraphQL](evidencias/22_consumo_api_graphql.png)

### Evidencia 23 – Respuesta de API GraphQL

Visualización de la respuesta JSON con usuarios, préstamos y libros asociados.

![Respuesta GraphQL](evidencias/23_respuesta_api_graphql.png)

### Evidencia 24 – Pruebas unitarias y de integración

Resultado de las 54 suites y 421 pruebas aprobadas.

![Pruebas unitarias](evidencias/24_pruebas_unitarias.png)

### Evidencia 25 – Cobertura de código

Resultados generales de cobertura obtenidos mediante Jest.

![Cobertura de código](evidencias/25_cobertura_codigo.png)

### Evidencia 26 – Reporte HTML de cobertura

Reporte visual de cobertura general y por directorios.

![Reporte HTML](evidencias/26_reporte_html_cobertura.png)

### Evidencia 27 – Pruebas E2E

Resultado de las 111 pruebas de Cypress aprobadas.

![Pruebas E2E](evidencias/27_pruebas_e2e.png)

### Evidencia 28 – Compilación de producción

Generación exitosa de los archivos de distribución mediante Vite.

![Compilación de producción](evidencias/28_compilacion_produccion.png)

### Evidencia 29 – Validación de ESLint

Ejecución de la herramienta de análisis estático del código.

![Validación ESLint](evidencias/29_validacion_eslint.png)

## 13. Repositorio y publicación

### Repositorio GitHub

https://github.com/ValeriaAcevedoC/biblioteca-valeria-acevedo-PFY2202

### Aplicación en GitHub Pages

https://valeriaacevedoc.github.io/biblioteca-valeria-acevedo-PFY2202/

## 14. Conclusión

El desarrollo de Lecturas para Todos permitió integrar los conocimientos adquiridos durante la asignatura Desarrollo Frontend II mediante una aplicación de biblioteca digital modular, funcional y adaptable a diferentes dispositivos.

La integración de servicios REST y GraphQL, junto con Redux Toolkit y los hooks personalizados, permitió organizar la comunicación con los datos y separar las responsabilidades de los componentes.

La implementación de estados de carga, manejo de errores y mecanismos de recuperación contribuyó a mejorar la experiencia del usuario y la estabilidad de la aplicación.

Finalmente, la ejecución exitosa de 532 pruebas automatizadas, una cobertura de líneas del 91,83 % y la compilación de producción exitosa proporcionan evidencia objetiva de la calidad y funcionamiento de la solución desarrollada.

---

**Desarrollado por Valeria Acevedo**

Desarrollo Frontend II – PFY2202

Duoc UC – 2026
