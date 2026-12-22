# Iron Forge — Sitio web para gimnasio

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Demo en vivo:** <https://gym-web-iron-forge.vercel.app>

Sitio web de una sola página para **Iron Forge**, un centro de acondicionamiento físico. Presenta las instalaciones, los entrenadores, los planes de membresía y la ubicación del gimnasio, y convierte a los visitantes en prospectos al enviar su solicitud de inscripción directamente al WhatsApp del gimnasio.

El sitio está escrito en HTML, CSS y JavaScript puro: sin frameworks ni paso de compilación. Incluye un pequeño servidor Express para ejecutarlo en local y se despliega en Vercel como sitio estático.

## Secciones

| Sección | Qué muestra |
| --- | --- |
| **Inicio** (portada) | Video de fondo en bucle, titular, botones de llamada a la acción y cuatro estadísticas animadas (miembros, entrenadores, años y horas). |
| **Instalaciones** | Carrusel horizontal de 7 áreas: pesas, cardio, clases grupales, zona funcional, alberca, área de alimentos y casilleros. |
| **Entrenadores** | Tarjetas de 4 entrenadores certificados con su especialidad y biografía. |
| **Planes** | 3 membresías: Mensual ($549/mes), Semestral ($449/mes, destacada) y Anual ($379/mes), con lo que incluye cada una. |
| **Ubicación** | Mapa de Google incrustado, dirección, horarios y datos de contacto. |
| **Contacto** (pie de página) | Información de la marca, redes sociales, navegación rápida y datos de contacto. |

## Características

- **Formulario de inscripción por WhatsApp:** cada botón "Únete ahora" / "Elegir plan" abre un formulario emergente (nombre, teléfono, correo, plan, entrenador preferido y mensaje). El plan elegido aparece preseleccionado y, al enviar, los datos se convierten en un mensaje que se abre en WhatsApp mediante un enlace `wa.me`. No necesita backend ni base de datos.
- **Barra de navegación fija:** se vuelve sólida y difuminada cuando la portada sale de la vista (`IntersectionObserver`).
- **Menú móvil:** botón de hamburguesa con los estados `aria-expanded` / `aria-label`; se cierra al pulsar un enlace o al desplazarse.
- **Contadores animados:** las estadísticas suben con una curva de desaceleración la primera vez que aparecen en pantalla.
- **Aparición al desplazarse:** los elementos marcados con `data-aos` aparecen gradualmente mediante un observador propio y ligero (sin librerías externas).
- **Carrusel táctil:** pista con `scroll-snap` nativo que se desliza en el móvil o se mueve con los botones anterior/siguiente en escritorio.
- **Diseño adaptable, pensado primero para móvil:** puntos de quiebre en 640, 720, 768, 900 y 1024 px.
- **Accesibilidad:** secciones semánticas, controles etiquetados, texto `alt` en las imágenes y soporte completo de `prefers-reduced-motion`.
- **Identidad visual oscura:** paleta casi negra con acento naranja (`#FF4D1C`), títulos en Anton y texto en Inter, definidos como propiedades personalizadas de CSS.

## Tecnologías

| Capa | Herramientas |
| --- | --- |
| Estructura | HTML5 semántico |
| Estilos | CSS3: propiedades personalizadas, Flexbox, Grid, scroll-snap, `backdrop-filter` |
| Lógica | JavaScript puro (ES6+), `IntersectionObserver`, `requestAnimationFrame` |
| Fuentes e iconos | Google Fonts (Anton, Inter) y Material Symbols |
| Servidor local | Node.js + Express 5 |
| Alojamiento | Vercel (estático) |

## Estructura del proyecto

```
gym-web/
├── index.html        # Toda la página: secciones, formulario emergente y pie
├── css/
│   └── styles.css    # Variables de diseño, distribución, componentes y puntos de quiebre
├── js/
│   └── main.js       # Navegación, menú, contadores, animaciones, carrusel y formulario de WhatsApp
├── public/
│   └── favicon.ico
├── server.js         # Servidor Express para desarrollo local
├── vercel.json       # Reescritura del favicon en Vercel
└── package.json
```

## Ejecutarlo en local

Requisitos: [Node.js](https://nodejs.org/) 18 o más reciente.

```bash
git clone https://github.com/jp-software-dev/gym-web.git
cd gym-web
npm install
npm start
```

Después abre <http://localhost:3000>. Puedes cambiar el puerto con la variable de entorno `PORT`.

Como el sitio es estático, también puedes abrir `index.html` en el navegador o servir la carpeta con cualquier servidor estático.

## Personalización

- **Número de WhatsApp:** cambia `targetPhone` en `js/main.js` y el enlace de WhatsApp en el pie de `index.html`.
- **Colores y fuentes:** edita las variables del bloque `:root` al inicio de `css/styles.css`.
- **Planes, entrenadores e instalaciones:** edita sus tarjetas directamente en `index.html`. Si cambias el nombre de un plan o de un entrenador, actualiza también la `<option>` correspondiente del formulario.
- **Mapa:** reemplaza el `src` del `<iframe>` de Google Maps en la sección *Ubicación*.

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y de producción. |
| `development` | Trabajo diario; se integra en `main` para publicar. |

## Despliegue

El proyecto se despliega en Vercel sin más configuración que `vercel.json`. `.vercelignore` excluye `server.js` y los archivos de Node, de modo que Vercel sirve el sitio como archivos estáticos.
