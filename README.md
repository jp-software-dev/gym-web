<div align="center">

# 🏋 Iron Forge

**Sitio web de varias páginas para un gimnasio, con un recorrido 3D controlado por el scroll.**
HTML, CSS y JavaScript puros, sin framework ni paso de compilación.

🌐 **Sitio en vivo:** [gym-web-blond-eta.vercel.app](https://gym-web-blond-eta.vercel.app)

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## Recorrido del sitio

<img src="docs/recorrido.gif" alt="Recorrido en video de todo el sitio" width="100%">

<table>
<tr><td width="50%" valign="top"><img src="docs/inicio.jpg" alt="Inicio" width="100%"><br><sub>Inicio</sub></td><td width="50%" valign="top"><img src="docs/entrenamiento.jpg" alt="Entrenamiento" width="100%"><br><sub>Entrenamiento</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/zonas.jpg" alt="Zonas" width="100%"><br><sub>Zonas</sub></td><td width="50%" valign="top"><img src="docs/coaches.jpg" alt="Coaches" width="100%"><br><sub>Coaches</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/membresias.jpg" alt="Membresías" width="100%"><br><sub>Membresías</sub></td><td width="50%" valign="top"><img src="docs/visitanos.jpg" alt="Visítanos" width="100%"><br><sub>Visítanos</sub></td></tr>
</table>

El pie enlaza a las redes sociales y el botón flotante abre WhatsApp.

## 📑 Contenido

- [Descripción general](#-descripción-general)
- [Novedades: recorrido 3D](#-novedades-recorrido-3d)
- [Páginas](#-páginas)
- [Funciones](#-funciones)
- [Imágenes](#-imágenes)
- [Tecnologías](#-tecnologías)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Ejecutarlo en local](#-ejecutarlo-en-local)
- [Personalización](#-personalización)
- [Ramas](#-ramas)
- [Despliegue](#-despliegue)

---

## 📖 Descripción general

Sitio de varias páginas para **Iron Forge**, un centro de acondicionamiento físico. Presenta las zonas, los entrenadores, las membresías y la ubicación, y convierte a las visitas en prospectos enviando su solicitud de inscripción directo al WhatsApp del gimnasio.

El sitio está escrito en HTML, CSS y JavaScript puros, sin framework ni paso de compilación. Incluye un pequeño servidor Express para ejecutarlo en local y se despliega en Vercel como sitio estático.

---

## 🎬 Novedades: recorrido 3D

- **Portada cinematográfica controlada por el scroll:** al desplazarte recorres el gimnasio; los letreros, la tarjeta de la zona de fuerza y las tres membresías aparecen en el espacio, y al subir todo se reproduce al revés.
- **Nueva identidad visual** en tonos madera y cobre, con Montserrat y Outfit alojadas en el propio sitio.
- **Botón flotante de WhatsApp** de 70 px (60 px en teléfono) con doble latido, onda verde y la nube «¿Hablamos?» al pasar el mouse o enfocarlo con el teclado.
- **Redes sociales** en el pie, con enlaces a los perfiles de LinkedIn, Facebook, Instagram, TikTok y YouTube.
- **Sitio por páginas:** barra con flechas y submenús, una foto de portada en cada página y transición suave en los navegadores compatibles; en tableta y teléfono hay menú hamburguesa.
- **Ajustes para teléfono:** planes apilados en vertical y tarjetas más grandes en horizontal.

---

## 🗂 Páginas

| Página | Qué muestra |
| --- | --- |
| `index.html` | Recorrido 3D con el scroll, cuatro cifras animadas y accesos al resto del sitio. |
| `entrenamiento.html` | Área de pesas, zona funcional y clases grupales. |
| `zonas.html` | Cardio, piscina, área de comida y lockers. |
| `coaches.html` | 4 entrenadores certificados con su especialidad y biografía. |
| `membresias.html` | Planes mensual ($549/mes), semestral ($449/mes, destacado) y anual ($379/mes). |
| `visitanos.html` | Mapa de Google, dirección, horarios y contacto. |

---

## ✨ Funciones

- **Formulario de prospectos por WhatsApp:** cada botón «Únete ahora» o «Elegir plan» abre un formulario en ventana (nombre, teléfono, correo, plan, entrenador preferido y mensaje). El plan elegido aparece preseleccionado y al enviar los datos se arma un mensaje que se abre en WhatsApp con un enlace `wa.me`. No requiere backend ni base de datos.
- **Recorrido con el scroll:** `js/reel.js` descompone el video con `WebCodecs` en un *Web Worker* y lo dibuja cuadro por cuadro en un `<canvas>`. Si el navegador no lo admite, o está activo el ahorro de datos, se muestra una fotografía fija y el resto funciona igual.
- **Barra de navegación fija:** marca la página actual; en la portada empieza transparente y se vuelve sólida al terminar el recorrido.
- **Menú móvil:** botón hamburguesa con estados `aria-expanded` / `aria-label` correctos.
- **Contadores animados:** las cifras suben con una curva de salida suave la primera vez que entran en pantalla.
- **Diseño adaptable:** ajustado para escritorio, tableta y teléfono, en vertical y horizontal.
- **Detalles de accesibilidad:** secciones semánticas, controles etiquetados, texto `alt` en imágenes y soporte completo de `prefers-reduced-motion`.
- **Identidad visual cálida:** fondo café oscuro con acento durazno (`#E8B48A`), definida con propiedades personalizadas de CSS.

---

## 📷 Imágenes

Las fotografías de las páginas provienen de [Unsplash](https://unsplash.com/license) (licencia gratuita, también para uso comercial) y se cargan desde `images.unsplash.com`. La fotografía, el video y las imágenes de las membresías del recorrido 3D vienen del material de la guía de diseño y **no** están cubiertos por esa licencia.

---

## 🛠 Tecnologías

| Capa | Herramientas |
| --- | --- |
| Marcado | HTML5 semántico |
| Estilos | CSS3: propiedades personalizadas, Flexbox, Grid, View Transitions |
| Lógica | JavaScript puro (ES6+), `WebCodecs`, Web Workers, `IntersectionObserver`, `requestAnimationFrame` |
| Fuentes e iconos | Montserrat y Outfit (locales), Material Symbols (Google Fonts) |
| Video | [mp4box.js](https://github.com/gpac/mp4box.js) 0.5.2 desde jsDelivr |
| Servidor local | Node.js + Express 5 |
| Alojamiento | Vercel (estático) |

---

## 📁 Estructura del proyecto

```
gym-web/
├── index.html          # Portada
├── entrenamiento.html  # y zonas, coaches, membresias, visitanos
├── css/
│   ├── styles.css    # Variables de diseño, componentes y secciones
│   └── reel.css      # Recorrido 3D, barra superior y WhatsApp flotante
├── js/
│   ├── main.js       # Menú, contadores y formulario
│   └── reel.js       # Animación ligada al scroll
├── public/
│   ├── favicon.ico
│   └── fonts/        # Montserrat y Outfit
├── server.js         # Servidor Express para desarrollo local
├── vercel.json       # Reescritura del favicon en Vercel
└── package.json
```

---

## 🚀 Ejecutarlo en local

Requisitos: [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/jp-software-dev/gym-web.git
cd gym-web
npm install
npm start
```

Después abre <http://localhost:3000>. Puedes cambiar el puerto con la variable de entorno `PORT`.

Como el sitio es estático, también puedes abrir `index.html` en el navegador o servir la carpeta con cualquier servidor estático.

---

## 🎨 Personalización

- **Número de WhatsApp:** cambia `targetPhone` en `js/main.js` y el enlace del botón flotante en cada página.
- **Recursos del recorrido:** la fotografía, el video y las imágenes de las tarjetas se cargan desde una CDN externa; sus direcciones están al inicio de `js/reel.js`. Para producción real conviene alojarlos en tu propio servidor.
- **Colores y fuentes:** edita las variables del bloque `:root` al inicio de `css/styles.css`.
- **Planes, entrenadores y zonas:** edita sus tarjetas en la página correspondiente. Si renombras un plan o entrenador, actualiza también su `<option>` del formulario.
- **Barra, pie, formulario y botón de WhatsApp:** se repiten en las seis páginas; un cambio en ellos debe hacerse en todas.
- **Mapa:** reemplaza el `src` del `<iframe>` de Google Maps en `visitanos.html`.

---

## 🌐 Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y producción. |
| `development` | Trabajo diario; se integra a `main` para publicar. |

---

## 🚢 Despliegue

El proyecto se despliega en Vercel sin más configuración que `vercel.json`. `.vercelignore` deja fuera `server.js` y los archivos de Node, así que Vercel sirve el sitio como archivos estáticos.
