# 🌿 VerdeModa – Tienda de Ropa Sustentable (con Sass)

Proyecto frontend para una **tienda de ropa sustentable** con un diseño responsivo alineado con su imagen de marca. Este sitio web está desarrollado con **HTML semántico**, **Sass con arquitectura 7-1**, metodología **BEM**, paleta de colores natural y tipografía limpia y legible.

> ✨ **Este proyecto es una migración del diseño original a Sass**, mejorando la organización, mantenibilidad y escalabilidad del código CSS.

---

## 🎯 Objetivo

Crear una experiencia de usuario agradable, rápida y accesible para mostrar productos de ropa sustentable. El diseño se adapta perfectamente a dispositivos móviles, tablets y pantallas de escritorio, ahora con un sistema de estilos más profesional y modular gracias a Sass.

---

## 🛠️ Tecnologías y Metodologías

- **Preprocesador:** [Sass](https://sass-lang.com/) (sintaxis SCSS)
- **Arquitectura:** [Patrón 7-1](https://sass-guidelin.es/#the-7-1-pattern)
- **Metodología de nomenclatura:** [BEM (Block Element Modifier)](http://getbem.com/)
- **HTML semántico**
- **Diseño responsivo sin frameworks**

---

## 📂 Estructura del proyecto (Sass 7-1)
assets/
└── sass/
├── abstracts/ # Variables, funciones
├── base/ # Reset, tipografía
├── components/ # Botones, tarjetas
├── layout/ # Header, hero, footer, etc.
├── pages/ # Estilos por página
├── vendors/ # Librerías externas (si aplica)
└── main.scss # Archivo raíz que importa todo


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

> 💡 Ahora gestionadas como **variables de Sass** en `abstracts/_variables.scss`.

---

## 📜 Tipografía

- **Fuente base:** `"Verdana", Geneva, Tahoma, sans-serif`
- **Fuente del logo:** `"Italiana", serif`

Cargadas desde Google Fonts y definidas en variables Sass.

---

## 📱 Diseño Responsivo

Se utiliza diseño responsivo con los siguientes **breakpoints**:

| Dispositivo        | Ancho máximo |
|--------------------|--------------|
| Móviles pequeños   | `<= 600px`   |
| Tablets y móviles grandes | `<= 768px` |
| Escritorio         | `>= 769px`   |

---

## ▶️ Cómo compilar el proyecto

1. Asegúrate de tener [Node.js](https://nodejs.org/) instalado.
2. Instala Sass (si no lo tienes):
   ```bash
   npm install -g sass
3. Desde la raíz del proyecto, ejecuta:
```bash
sass --watch assets/sass/main.scss:assets/css/style.css
```
4. Abre index.html en tu navegador.

## 🌱 VerdeModa – Moda con conciencia ambiental