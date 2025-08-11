# Arquitectura del Sitio Web - Box Stone

## Estructura General

```mermaid
graph TD
    A[Box Stone Website] --> B[Layout Principal]
    B --> C[Header con Logo y Navegación]
    B --> D[Página de Inicio]
    B --> E[Página de Servicios]
    B --> F[Página de Contacto]
    
    D --> G[Hero Section]
    D --> H[Sección About]
    H --> H1[Misión]
    H --> H2[Visión]
    H --> H3[Objetivo]
    H --> H4[Historia]
    
    E --> I[Categorías de Servicios]
    I --> I1[Desarrollo de Software]
    I --> I2[Desarrollo Web]
    I --> I3[Desarrollo Móvil]
    I --> I4[Ciencia de Datos e IA]
    I --> I5[Videojuegos]
    I --> I6[Sistemas Embebidos]
    I --> I7[Lenguajes Funcionales]
    I --> I8[Lenguajes Antiguos]
    I --> I9[Bases de Datos]
    
    F --> J[Formulario de Contacto]
    J --> J1[Nombre Completo]
    J --> J2[Correo Electrónico]
    J --> J3[Teléfono]
    J --> J4[Descripción del Requerimiento]
    
    F --> K[Almacenamiento en Supabase]
```

## Componentes Principales

### 1. Layout Principal (`src/app/layout.tsx`)
- Contiene el header con navegación
- Incluye el footer del sitio
- Envuelve todas las páginas

### 2. Página de Inicio (`src/app/(main)/page.tsx`)
- Hero Section con animación del logo
- Sección About con Misión, Visión, Objetivo e Historia

### 3. Página de Servicios (`src/app/(main)/services/page.tsx`)
- Muestra todas las categorías de servicios
- Utiliza el componente TechCategory para cada categoría

### 4. Página de Contacto (`src/app/(main)/contact/page.tsx`)
- Formulario con validación
- Envía datos a través de Server Actions

## Componentes Reutilizables

### Hero (`src/components/Hero.tsx`)
- Sección principal de la página de inicio
- Incluye animación del logo
- Botón de llamada a la acción

### About (`src/components/About.tsx`)
- Componentes separados para Misión, Visión, Objetivo e Historia
- Diseño responsivo y atractivo

### TechCategory (`src/components/TechCategory.tsx`)
- Muestra una categoría de tecnologías
- Utiliza TechBadge para cada tecnología

### TechBadge (`src/components/TechBadge.tsx`)
- Badge reutilizable para mostrar tecnologías
- Efectos hover y animaciones

### Logo (`src/components/logo.tsx`)
- Componente del logo con animación
- Utiliza framer-motion para efectos

## Librerías y Utilidades

### Constants (`src/lib/constants.ts`)
- Datos estáticos de servicios
- Categorías y tecnologías

### Supabase (`src/lib/supabase.ts`)
- Configuración del cliente de Supabase
- Funciones para interactuar con la base de datos

### Actions (`src/lib/actions.ts`)
- Server Actions para operaciones del servidor
- Validación de datos del formulario

## Estilos

### Globals (`src/styles/globals.css`)
- Estilos base con Tailwind CSS
- Variables CSS para colores y tipografía
- Animaciones y efectos visuales
- Diseño responsivo

## API Routes

### Contact API (`src/app/api/contact/route.ts`)
- Endpoint para manejo de contactos
- Validación y almacenamiento de datos