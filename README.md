# 🌍 Atlas Global 360° - Radar Geográfico

¡Bienvenido a **Atlas Global 360°**! Una aplicación de vanguardia desarrollada con **Angular 21**, diseñada para la exploración exhaustiva de datos mundiales en tiempo real. Este proyecto combina una interfaz estética de estilo "Cyberpunk/Futurista" con una arquitectura robusta y escalable.

🚀 **Demo en vivo:** [https://atlas-global-360.netlify.app/](https://atlas-global-360.netlify.app/)

---

## 🛠️ Stack Tecnológico

* **Framework:** Angular 21 (Latest version)
* **Estilos:** SCSS con variables CSS3 personalizadas.
* **Maquetación:** Bootstrap 5.3 (Grid & Utilities).
* **API:** [REST Countries API](https://restcountries.com/)
* **Despliegue:** Netlify (CI/CD).
* **Iconografía:** FontAwesome & Custom SVGs.

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue un patrón de **Diseño Modular** y **Componentes Standalone**, facilitando el mantenimiento y la carga perezosa (*Lazy Loading*).

### Estructura de Carpetas
```text
src/
├── app/
│   ├── countries/             # Módulo principal de lógica de países
│   │   ├── components/        # Componentes reutilizables (Tablas, etc.)
│   │   ├── pages/             # Páginas (Capital, País, Región, Detalle)
│   │   ├── services/          # Lógica de comunicación con la API
│   │   └── countries.routes.ts # Definición de rutas hijas
│   ├── shared/                # Componentes globales (Sidebar, Loading, SearchBox)
│   ├── app.routes.ts          # Configuración del Router Principal
│   └── app.config.ts          # Configuración global de la aplicación (Providers)
├── assets/                    # Archivos estáticos
└── styles.scss                # Tematización global (Neon-Green/Metallic)
✨ Características Principales
Búsqueda Inteligente: Filtra información por Capital, Nombre del País o Región Continental.

Visualización Detallada: Fichas técnicas completas de cada país, incluyendo población, banderas, traducciones y códigos geográficos.

Interfaz 2026: Diseño futurista optimizado con efectos de cristalmorfixmo (backdrop-filter) y neones.

UX Fluida: Implementación de Loading Spinners personalizados para mejorar la percepción de carga durante las peticiones HTTP.

Navegación Robusta: Sistema de rutas anidadas con manejo de errores y redirecciones automáticas.
