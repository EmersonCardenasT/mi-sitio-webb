# TechSoluciones — Migración a Astro

> Proyecto migrado de HTML estático a **Astro 4** con TailwindCSS, React, sistema de idiomas y dark mode.

---

## ⚡ Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm run dev          # → http://localhost:4321

# 3. Build de producción
npm run build

# 4. Preview del build
npm run preview
```

---

## 📁 Estructura completa del proyecto

```
techsoluciones/
├── astro.config.mjs          ← Configuración Astro (React + Tailwind + alias)
├── tailwind.config.mjs       ← Config Tailwind con colores y fuentes del sitio
├── tsconfig.json             ← TypeScript con path aliases (@/*, @components/*)
├── package.json
│
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── images/           ← ⚠️ COPIA TUS IMÁGENES AQUÍ
│       │   ├── trabajo.jpg
│       │   ├── dispositivos.webp
│       │   ├── sunat.png
│       │   ├── sunat_redondo.png
│       │   ├── react.png
│       │   ├── angular.png
│       │   ├── aws.webp
│       │   ├── azure.png
│       │   ├── docker.webp
│       │   ├── github.jpg
│       │   ├── laravel.png
│       │   ├── nextjs.webp
│       │   ├── node.webp
│       │   ├── paypal.png
│       │   ├── postgre.png
│       │   ├── astro.svg
│       │   └── vuejs.png
│       └── videos/           ← ⚠️ COPIA TUS VIDEOS AQUÍ
│           └── vid-sitio-web.mp4
│
└── src/
    ├── layouts/
    │   └── Layout.astro       ← Layout principal (Navbar + Footer + SEO)
    │
    ├── pages/
    │   ├── index.astro        ← Página Inicio
    │   ├── nosotros.astro     ← Página Nosotros
    │   ├── contacto.astro     ← Página Contacto
    │   └── 404.astro          ← Página de error
    │
    ├── components/
    │   ├── SEO.astro           ← Meta tags SEO, OG, Twitter
    │   ├── Navbar.astro        ← Navbar con mega-menús + mobile
    │   ├── Footer.astro        ← Footer completo con RRSS
    │   ├── Hero.astro          ← Hero section con video y carrusel
    │   ├── TrustedBy.astro     ← Logos de clientes
    │   ├── Services.astro      ← Servicios (4 cards)
    │   ├── SunatSection.astro  ← Facturación SUNAT
    │   ├── SolutionsSection.astro ← Soluciones por sector
    │   ├── Portfolio.astro     ← Bento grid de proyectos
    │   ├── WhyUs.astro         ← Por qué elegirnos
    │   ├── ProblemSolution.astro ← Problema/Solución
    │   ├── Process.astro       ← 6 pasos del proceso
    │   ├── Stats.astro         ← Estadísticas (versión estática)
    │   ├── StatsAnimated.astro ← Estadísticas con NumberTicker ✨
    │   ├── Testimonials.astro  ← Testimonios
    │   ├── CTA.astro           ← Call to Action final
    │   │
    │   ├── about/
    │   │   ├── AboutHero.astro
    │   │   ├── CompanyHistory.astro
    │   │   ├── ValuesSection.astro
    │   │   └── TeamSection.astro
    │   │
    │   ├── contact/
    │   │   ├── ContactHero.astro
    │   │   ├── ContactForm.astro
    │   │   └── MapSection.astro
    │   │
    │   └── magicui/            ← Componentes React / Magic UI
    │       ├── AnimatedGradientText.tsx
    │       ├── ShimmerButton.tsx
    │       └── NumberTicker.tsx
    │
    ├── styles/
    │   └── global.css          ← Todos tus estilos CSS originales preservados
    │
    └── utils/
        ├── theme.ts            ← Dark/light mode con localStorage
        └── i18n.ts             ← Sistema de idiomas con data-attributes
```

---

## 🌍 Sistema de idiomas (ES/EN)

### Cómo funciona
Sin archivos JSON. Cada elemento HTML tiene los atributos `data-es` y `data-en`:

```html
<!-- En cualquier componente .astro -->
<h1 data-es="Bienvenido" data-en="Welcome">Bienvenido</h1>
<p data-es="Tu empresa" data-en="Your company">Tu empresa</p>

<!-- Para placeholders de inputs -->
<input
  data-placeholder-es="Tu nombre"
  data-placeholder-en="Your name"
  placeholder="Tu nombre"
/>
```

El script en `src/utils/i18n.ts` hace la magia:
- Lee `localStorage.getItem('lang')`
- Si no hay preferencia guardada, detecta `navigator.language`
- El botón ES/EN del Navbar llama a `toggleLang()`
- El select del Footer también cambia el idioma

### Agregar textos nuevos
```astro
<!-- Cualquier etiqueta funciona -->
<span data-es="Nuevo texto ES" data-en="New EN text">Nuevo texto ES</span>
<button data-es="Enviar" data-en="Send">Enviar</button>
```

---

## 🌙 Dark Mode

### Cómo funciona
- Se inicializa **antes** del render (inline script en `Layout.astro`) → evita flash
- Detecta `prefers-color-scheme` del sistema si el usuario no ha elegido
- Guarda preferencia en `localStorage` con key `'theme'`
- Toggle en Navbar y Footer

### Uso en componentes
```html
<!-- Tailwind dark mode con clase -->
<div class="bg-white dark:bg-slate-900">
<p class="text-slate-900 dark:text-white">
```

### Llamar al toggle manualmente
```javascript
import { toggleTheme, setTheme } from '../utils/theme';

toggleTheme();          // cambia entre dark/light
setTheme('dark');       // fuerza dark
setTheme('light');      // fuerza light
```

---

## ✨ Magic UI + React

### Componentes incluidos

| Componente | Archivo | Uso |
|---|---|---|
| `AnimatedGradientText` | `magicui/AnimatedGradientText.tsx` | Texto con gradiente animado |
| `ShimmerButton` | `magicui/ShimmerButton.tsx` | Botón con efecto shimmer |
| `NumberTicker` | `magicui/NumberTicker.tsx` | Contador animado al hacer scroll |

### Cómo usar un componente React en Astro

```astro
---
// En cualquier .astro
import { NumberTicker } from '../components/magicui/NumberTicker';
import ShimmerButton from '../components/magicui/ShimmerButton';
---

<!-- client:load  → hidrata al cargar la página -->
<!-- client:visible → hidrata cuando es visible (mejor para performance) -->
<!-- client:idle   → hidrata en tiempo libre del navegador -->

<NumberTicker client:visible value={100} prefix="+" />

<ShimmerButton client:load label="Solicitar Demo" href="/contacto" />
```

### Instalar más componentes de Magic UI
```bash
# Visita https://magicui.design/docs/installation/astro
# y sigue las instrucciones para cada componente
npx magicui-cli add <nombre-del-componente>
```

---

## 🎨 Animaciones

### CSS Animations (incluidas en global.css)
```html
<!-- Fade in hacia abajo (navbar) -->
<header class="animate-fade-in-down">

<!-- Fade in hacia arriba con delay (hero) -->
<h1 class="animate-fade-in-up [animation-delay:200ms]">
<p class="animate-fade-in-up [animation-delay:400ms]">

<!-- Carrusel infinito -->
<div class="animate-scroll">

<!-- Texto girando (SUNAT badge) -->
<svg class="animate-spin-slow">

<!-- Flotante suave -->
<div class="float-soft">
```

### Reveal on scroll
Cualquier elemento con clase `reveal` se anima al entrar al viewport:
```html
<section class="reveal">
  <!-- Se activa automáticamente via IntersectionObserver en Layout.astro -->
</section>
```

### Framer Motion (en componentes React)
```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Contenido
</motion.div>
```

---

## 🔍 SEO

Cada página pasa props al Layout:

```astro
---
// src/pages/index.astro
import Layout from '../layouts/Layout.astro';
---

<Layout
  title="TechSoluciones - Software que impulsa tu negocio"
  description="Descripción para Google y redes sociales"
  image="/assets/images/og-image.jpg"
>
```

Genera automáticamente:
- `<title>` + `meta description`
- Open Graph (Facebook/WhatsApp/LinkedIn)
- Twitter Cards
- `canonical` URL

---

## 🖼️ Copiar tus assets

Todos tus archivos locales deben estar en `public/assets/`:

```bash
# Copiar imágenes (desde tu carpeta original)
cp *.png *.jpg *.webp *.svg  public/assets/images/

# Copiar videos
cp *.mp4  public/assets/videos/
```

Las rutas en el código ya usan `/assets/images/...` y `/assets/videos/...`.

---

## 📧 Integrar el formulario de contacto

En `src/components/contact/ContactForm.astro`, reemplaza el handler del form:

```javascript
// Opción 1: Formspree (gratis)
// Cambia action del form: action="https://formspree.io/f/TU_ID"

// Opción 2: Resend API
const response = await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: 'Bearer TU_API_KEY', 'Content-Type': 'application/json' },
  body: JSON.stringify({ from: 'web@tudominio.com', to: 'tu@email.com', subject: 'Nuevo contacto', html: `<p>${message}</p>` })
});

// Opción 3: EmailJS (solo frontend, sin backend)
// npm install @emailjs/browser
```

---

## 🚀 Deploy

```bash
# Vercel (recomendado)
npm i -g vercel
vercel

# Netlify
npm run build
# sube la carpeta dist/ a Netlify

# Build manual
npm run build    # genera /dist
npm run preview  # preview local del build
```

---

## 🛠️ Comandos útiles

```bash
npm run dev      # Servidor de desarrollo con HMR
npm run build    # Build de producción → /dist
npm run preview  # Preview del build
npm run astro    # CLI de Astro
```

---

## ⚠️ Checklist antes de lanzar

- [ ] Copiar imágenes a `public/assets/images/`
- [ ] Copiar video a `public/assets/videos/`
- [ ] Actualizar URL del mapa en `MapSection.astro`
- [ ] Configurar el formulario de contacto (Formspree / Resend)
- [ ] Reemplazar links de redes sociales en `Navbar.astro` y `Footer.astro`
- [ ] Agregar `og-image.jpg` en `public/assets/images/` (1200x630px)
- [ ] Revisar y actualizar el equipo en `TeamSection.astro`
- [ ] Verificar SEO con [PageSpeed Insights](https://pagespeed.web.dev/)

---

*Migrado por Claude · Astro 4 + TailwindCSS + React + Framer Motion*
