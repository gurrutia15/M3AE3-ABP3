# 🌿 VerdeModa – Tienda de Ropa Sustentable (con Bootstrap 5 + Sass)

Proyecto frontend para una **tienda de ropa sustentable** con un diseño responsivo alineado con su imagen de marca. Esta versión combina el poder del framework **Bootstrap 5** con la flexibilidad y mantenibilidad del **preprocesador Sass**, siguiendo buenas prácticas profesionales y la arquitectura **7-1**.

> ✨ **Esta versión es una evolución del diseño original**: se mantiene la identidad visual y los requerimientos de layout, pero ahora se aprovechan los componentes de Bootstrap 5 para la estructura base, y Sass para la personalización profunda (colores, tipografía, espaciado, y comportamientos específicos).

---

## 🎯 Objetivo

Crear una experiencia de usuario moderna, accesible y completamente responsiva, utilizando **Bootstrap 5 como base estructural** y **Sass para modularizar y personalizar estilos**, asegurando coherencia visual, escalabilidad y cumplimiento de los requerimientos del ejercicio (contenedor del 80%, navbar responsive, modelo de cajas explícito en la personalización, etc.).

---

## 🛠️ Tecnologías y Metodologías

- **Framework CSS:** [Bootstrap 5](https://getbootstrap.com/) (vía CDN)
- **Preprocesador:** [Sass](https://sass-lang.com/) (sintaxis SCSS)
- **Arquitectura:** [Patrón 7-1](https://sass-guidelin.es/#the-7-1-pattern)
- **Metodología de nomenclatura:** [BEM (Block Element Modifier)](http://getbem.com/)
- **HTML semántico**
- **Diseño responsivo con breakpoints personalizados** (`< 768px` para menú hamburguesa)

---

## 📂 Estructura del proyecto (Sass 7-1)
assets/
└── sass/
├── abstracts/ # Variables, mixins, funciones
├── base/ # Reset, tipografía
├── components/ # Botones, tarjetas de producto
├── layout/ # Header, hero, footer, contenedor personalizado
├── pages/ # (Opcional) Estilos por página
├── vendors/ # (Vacío, ya que Bootstrap se carga por CDN)
└── main.scss # Archivo raíz que importa todo


> 💡 **Nota**: Bootstrap 5 se carga vía CDN, por lo que no se incluye en `vendors/`.

---

## 🎨 Paleta de Colores

| Nombre               | Código Hex / Valor |
|----------------------|--------------------|
| `$color-primario`    | `#869042`          |
| `$color-secundario`  | `#636b2f`          |
| `$color-tercero`     | `#ffffff`          |
| `$color-logo`        | `#42481d`          |
| `$color-fondo`       | `beige`            |
| `$color-borde`       | `bisque`           |
| `$color-shadow`      | `lightgray`        |

> 💡 Definidas como **variables de Sass** en `abstracts/_variables.scss`.

---

## 📜 Tipografía

- **Fuente base:** `"Verdana", Geneva, Tahoma, sans-serif`
- **Fuente del logo y títulos:** `"Italiana", serif`

Cargadas desde Google Fonts y gestionadas mediante variables Sass.

---

## 📱 Diseño Responsivo

El sitio se adapta a distintos tamaños de pantalla mediante:

- **Breakpoints de Bootstrap 5** (clases como `col-md-4`, `navbar-expand-md`)
- **Media queries personalizadas** en Sass (para ajustes específicos)
- **Comportamiento del menú hamburguesa activado en pantallas < 768px** (`navbar-expand-md`)

| Dispositivo        | Comportamiento |
|--------------------|----------------|
| **≥ 768px**        | Navbar expandido, grid de 3 columnas |
| **< 768px**        | Menú hamburguesa a la derecha, contenido centrado |

---

## 🧱 Personalización con Modelo de Cajas

Aunque Bootstrap 5 maneja el layout, se aplican reglas explícitas del **modelo de cajas de CSS** en componentes personalizados:

- **Contenedor principal**: 80% del ancho, centrado, con `border: 1px solid lightgray`, `padding: 20px`.
- **Header**: ocupa el 100% del ancho, con `padding: 10px`.
- **Footer**: `height: 100px`, `padding: 20px`, `margin-top: 50px`.
- **Botones y tarjetas**: con `padding`, `border`, `margin` y efectos `:hover` definidos mediante mixins.

---

## ▶️ Cómo compilar el proyecto

1. Asegúrate de tener [Node.js](https://nodejs.org/) instalado.
2. Instala Sass (si no lo tienes):
   ```bash
   npm install -g sass

3. Desde la raíz del proyecto, ejecuta:
```
sass --watch assets/sass/main.scss:assets/css/style.css
```
4. Abre `index.html` en tu navegador.

**"🔧 No se requiere servidor local, aunque se recomienda para desarrollo (puedes usar Live Server). "**

## 🌱 VerdeModa – Moda con conciencia ambiental
Una experiencia web limpia, rápida y centrada en el usuario, que refleja los valores de sostenibilidad y responsabilidad ecológica de la marca.