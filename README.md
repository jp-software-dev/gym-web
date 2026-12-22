# Iron Forge — Página de aterrizaje para gimnasio

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Demo en vivo:** <https://gym-web-iron-forge.vercel.app>

Sitio de una sola página para **Iron Forge**, un centro de acondicionamiento físico. Presenta las instalaciones, entrenadores, planes de membresía y ubicación, y convierte a las visitas en prospectos enviando su solicitud de inscripción directo al WhatsApp del gimnasio.

El sitio está escrito en HTML, CSS y JavaScript puros, sin framework ni paso de compilación. Incluye un pequeño servidor Express para ejecutarlo en local y se despliega en Vercel como sitio estático.

## Secciones

| Sección | Qué muestra |
| --- | --- |
| **Inicio** | Video de fondo en bucle, titular, botones de acción y cuatro cifras animadas (miembros, entrenadores, años, horas). |
| **Instalaciones** | Carrusel horizontal de 7 áreas: pesas, cardio, clases grupales, zona funcional, alberca, área de alimentos y vestidores. |
| **Entrenadores** | Tarjetas de 4 entrenadores certificados con su especialidad y biografía. |
| **Planes** | 3 membresías: mensual ($549/mes), semestral ($449/mes, destacada) y anual ($379/mes), con lo que incluye cada una. |
| **Ubicación** | Mapa de Google incrustado, dirección, horarios y contacto. |
| **Contacto** (pie) | Información de la marca, redes sociales, navegación rápida y datos de contacto. |

## Funciones

- **Formulario de prospectos por WhatsApp:** cada botón «Únete ahora» o «Elegir plan» abre un formulario en ventana (nombre, teléfono, correo, plan, entrenador preferido y mensaje). El plan elegido aparece preseleccionado y al enviar los datos se arma un mensaje que se abre en WhatsApp con un enlace `wa.me`. No requiere backend ni base de datos.
- **Barra de navegación fija:** se vuelve sólida y con desenfoque cuando la portada sale de la vista (`IntersectionObserver`).
- **Menú móvil:** botón hamburguesa con estados `aria-expanded` / `aria-label` correctos; se cierra al elegir un enlace o desplazarse.
- **Contadores animados:** las cifras suben con una curva de salida suave la primera vez que entran en pantalla.
- **Aparición al desplazarse:** los elementos con `data-aos` aparecen gradualmente mediante un observador propio y ligero, sin bibliotecas externas.
- **Carrusel táctil:** pista con *scroll-snap* nativo que se desliza en móvil o se mueve con botones en escritorio.
- **Diseño adaptable pensado primero para móvil:** puntos de quiebre en 640, 720, 768, 900 y 1024 px.
- **Detalles de accesibilidad:** secciones semánticas, controles etiquetados, texto `alt` en imágenes y soporte completo de `prefers-reduced-motion`.
- **Identidad visual oscura:** paleta casi negra con acento naranja (`#FF4D1C`), tipografía Anton para títulos e Inter para texto, definidas como propiedades personalizadas de CSS.

## Tecnologías

| Capa | Herramientas |
| --- | --- |
| Marcado | HTML5 semántico |
| Estilos | CSS3: propiedades personalizadas, Flexbox, Grid, scroll-snap, `backdrop-filter` |
| Lógica | JavaScript puro (ES6+), `IntersectionObserver`, `requestAnimationFrame` |
| Fuentes e iconos | Google Fonts (Anton, Inter) y Material Symbols |
| Servidor local | Node.js + Express 5 |
| Alojamiento | Vercel (estático) |

## Estructura del proyecto

```
gym-web/
├── index.html        # Toda la página: secciones, ventana y pie
├── css/
│   └── styles.css    # Variables de diseño, disposición, componentes y puntos de quiebre
├── js/
│   └── main.js       # Navegación, menú, contadores, apariciones, carrusel y formulario
├── public/
│   └── favicon.ico
├── server.js         # Servidor Express para desarrollo local
├── vercel.json       # Reescritura del favicon en Vercel
└── package.json
```

## Ejecutarlo en local

Requisitos: [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/jp-software-dev/gym-web.git
cd gym-web
npm install
npm start
```

Después abre <http://localhost:3000>. Puedes cambiar el puerto con la variable de entorno `PORT`.

Como el sitio es estático, también puedes abrir `index.html` en el navegador o servir la carpeta con cualquier servidor estático.

## Personalización

- **Número de WhatsApp:** cambia `targetPhone` en `js/main.js` y el enlace de WhatsApp del pie en `index.html`.
- **Colores y fuentes:** edita las variables del bloque `:root` al inicio de `css/styles.css`.
- **Planes, entrenadores e instalaciones:** edita sus tarjetas directamente en `index.html`. Si renombras un plan o entrenador, actualiza también su `<option>` en el formulario.
- **Mapa:** reemplaza el `src` del `<iframe>` de Google Maps en la sección *Ubicación*.

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y producción. |
| `development` | Trabajo diario; se integra a `main` para publicar. |

## Despliegue

El proyecto se despliega en Vercel sin más configuración que `vercel.json`. `.vercelignore` deja fuera `server.js` y los archivos de Node, así que Vercel sirve el sitio como archivos estáticos.
