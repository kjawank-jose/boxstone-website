# Planificación de Desarrollo - Box Stone Website

## Componente Hero

### Descripción
El componente Hero será la sección principal de la página de inicio, que incluirá:
- Logo de la empresa con animación
- Título principal
- Subtítulo descriptivo

### Estructura
```tsx
type HeroProps = {
  title: string;
  subtitle: string;
};

export default function Hero({ title, subtitle }: HeroProps) {
  return (
    <div className="hero-section">
      <Logo />
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}
```

## Componente About

### Descripción
El componente About contendrá las secciones de:
- Misión
- Visión
- Objetivo
- Historia

### Estructura
```tsx
export function Mission() {
  return (
    <section className="mission-section">
      <h2>Misión</h2>
      <p>Texto de la misión de la empresa...</p>
    </section>
  );
}

export function Vision() {
  return (
    <section className="vision-section">
      <h2>Visión</h2>
      <p>Texto de la visión de la empresa...</p>
    </section>
  );
}

export function Objective() {
  return (
    <section className="objective-section">
      <h2>Objetivo</h2>
      <p>Texto del objetivo de la empresa...</p>
    </section>
  );
}

export function History() {
  return (
    <section className="history-section">
      <h2>Historia</h2>
      <p>Texto de la historia de la empresa...</p>
    </section>
  );
}
```

## Componente TechCategory

### Descripción
El componente TechCategory mostrará las tecnologías agrupadas por categorías.

### Estructura
```tsx
type TechCategoryProps = {
  title: string;
  technologies: string[];
  icon: string;
};

export default function TechCategory({ title, technologies, icon }: TechCategoryProps) {
  return (
    <section className="tech-category">
      <h3>{icon} {title}</h3>
      <div className="tech-badges">
        {technologies.map((tech, index) => (
          <TechBadge key={index} name={tech} />
        ))}
      </div>
    </section>
  );
}