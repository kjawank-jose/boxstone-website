# Box Stone Website

Sitio web profesional y moderno para Box Stone, una empresa dedicada al desarrollo de software y diseño de páginas web.

## Descripción

Este proyecto implementa una página web completa para Box Stone con las siguientes características:

- Página principal con secciones de Misión, Visión, Objetivo e Historia
- Sección de servicios detallada con múltiples categorías tecnológicas
- Formulario de contacto con almacenamiento en base de datos
- Diseño moderno, profesional y totalmente responsivo
- Animaciones sutiles para una mejor experiencia de usuario

## Tecnologías Utilizadas

- **Frontend**: Next.js 13+ (App Router), React, TypeScript
- **Estilos**: Tailwind CSS, CSS Modules
- **Animaciones**: Framer Motion
- **Backend**: Server Actions de Next.js
- **Base de Datos**: Supabase
- **Despliegue**: Vercel (recomendado)

## Estructura del Proyecto

```
src/
├── app/                 # Páginas y layout de la aplicación
│   ├── (main)/          # Páginas principales
│   │   ├── page.tsx     # Página de inicio
│   │   ├── services/    # Página de servicios
│   │   └── contact/     # Página de contacto
│   └── layout.tsx       # Layout principal
├── components/          # Componentes reutilizables
├── lib/                 # Librerías y utilidades
├── styles/              # Estilos globales
└── docs/                # Documentación del proyecto
```

## Características Principales

### Página de Inicio
- Hero section con animación del logo
- Secciones de Misión, Visión, Objetivo e Historia

### Página de Servicios
- Categorías detalladas de tecnologías:
  - Desarrollo de Software
  - Desarrollo Web
  - Desarrollo Móvil
  - Ciencia de Datos e IA
  - Videojuegos
  - Sistemas Embebidos y Hardware
  - Lenguajes Funcionales
  - Lenguajes Antiguos pero Influyentes
  - Bases de Datos

### Página de Contacto
- Formulario con validación
- Campos: Nombre, Email, Teléfono, Mensaje
- Almacenamiento en base de datos Supabase

## Instalación y Configuración

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd boxstone-website
   ```

2. Instalar dependencias:
   ```bash
   npm install
   # o
   yarn install
   ```

3. Configurar variables de entorno:
   Crear un archivo `.env.local` con las siguientes variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
   ```

4. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. Abrir [http://localhost