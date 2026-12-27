# Invitaciones digitales

Portada de venta y 21 muestras de invitación: boda, XV años, cumpleaños, bautizo, baby shower, graduación y posada, cada una en Básico, Medio y Premium. Es HTML, CSS y JavaScript sin instalación: se sube la carpeta completa a cualquier hosting.

## Carpetas

| Carpeta | Qué hay |
| --- | --- |
| `index.html` y `sitio/` | La portada: elección del evento, vista previa con los nombres del cliente, comparativa y pedido por WhatsApp |
| `terminos.html`, `privacidad.html` | Términos y condiciones y aviso de privacidad. Sus estilos están en `sitio/legal.css` |
| `404.html` | Lo que se ve si el enlace no existe |
| `muestras/` | `basico`, `medio` y `premium` son de boda. Las demás llevan el evento delante (`xv-`, `cumple-`, `bautizo-`, `baby-`, `graduacion-` o `posada-`), por ejemplo `xv-medio`. Cada una tiene su diseño y su `CONFIG` |
| `comun/` | Lo que comparten todas: motor, estilos base, flores e iconos, decoraciones, melodías, QR y datos del negocio |
| `videos/` | Videos para redes. **No se sube a GitHub** |
| `clientes/` | Una carpeta por cada invitación vendida. **No se sube a GitHub** (ver "Datos de los clientes") |

## Cambiar precios o teléfono

Solo en `comun/negocio.js`. La portada y las muestras lo leen de ahí. La tabla de lo que incluye cada paquete está en `sitio/portada.js`, en `filas`.

## Páginas legales

Antes de recibir pedidos, llena en `comun/negocio.js`:

- `responsable`: tu nombre completo o razón social.
- `domicilio`: la ley pide que el cliente lo conozca antes de contratar. Mientras esté vacío, no aparece en la página.
- `correo`: opcional.

Son datos públicos: los verá cualquiera que abra la página.

Las reglas de venta están escritas en varios lugares. Si cambias una, cámbiala en todos:

| Regla | Dónde está |
| --- | --- |
| Pago 50% y 50%, y cancelaciones | `terminos.html` (resumen, puntos 3 y 5) y preguntas de `index.html` |
| 5 días hábiles y 2 rondas de cambios | `terminos.html` (resumen y punto 4) y preguntas de `index.html` |
| 3 meses en línea después del evento | `terminos.html` (resumen y punto 7) y `privacidad.html` (punto 6) |
| El precio publicado es el total a pagar | `terminos.html` (punto 3) y debajo de la tabla de `index.html` |

Al cambiarlas, actualiza también la fecha de arriba de la página. Si agregas estadísticas, anuncios o un formulario que guarde datos, el aviso de privacidad debe decirlo.

A los 3 meses de cada evento, borra la carpeta del cliente de `clientes/`, de tus respaldos y del sitio publicado: es lo que promete el aviso.

Los textos se basan en la Ley Federal de Protección al Consumidor (artículos 7 Bis, 56, 76 Bis, 90, 92 Bis y 92 Ter) y en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (artículos 15, 16, 28 y 31), consultadas en diciembre de 2026. No los ha revisado un abogado.

## Hacer la invitación de un cliente

1. Copia la carpeta del evento y el paquete, por ejemplo `muestras/medio` (boda) o `muestras/xv-medio`, a `clientes/ana-y-marco` (si `clientes/` no existe, créala). Debe quedar directamente dentro de `clientes/` para que encuentre `comun/`.
2. En su `index.html`, dentro de `CONFIG`:
   - `muestra: false` quita el precio, el botón de pedir y el selector de colores, decoración y música.
   - Cambia nombres, fecha, lugares, mapa e itinerario.
   - `whatsappConfirmaciones` lleva el número **del cliente**: 52 y 10 dígitos, sin espacios.
   - `paleta` es el color elegido: 0 es el primero de `PALETAS`. En Premium, si pidió "a mi gusto (#1f8a8a)", escribe ese código entre comillas: `paleta: "#1f8a8a"`.
   - `decoracion` es la decoración elegida (Medio y Premium): 0 es la primera de su evento. La lista está abajo, en "Decoraciones".
   - `sonido` es la melodía elegida: 0 es la primera de su evento. Si mandan una canción propia o con permiso, va en `musica` y `sonido` no se usa. Las comerciales no se pueden usar: tienen derechos de autor.
   - Pon las fotos en `fotos/` y la canción en la misma carpeta, y escribe sus rutas en `fotos` y `musica`.
3. Arriba, en `<head>`, cambia el título y las líneas `description` y `og:`. Es lo que se ve al mandar el enlace por WhatsApp.
4. En la galería, cambia el texto que empieza con "Aquí van" (paquete Medio).
5. Fuera de las bodas, revisa también los textos escritos en el HTML: el código de vestimenta, "Mi cumpleaños" si quieren poner la edad ("Mis 30"), o "te invita a su" en las posadas, que en plural es "te invitan a su".

### Datos de `CONFIG`

| Dato | Paquetes | Para qué sirve |
| --- | --- | --- |
| `muestra` | Todos | `true` solo en las muestras, `false` en la de un cliente |
| `paquete`, `notaColores` | Todos | Textos de la barra y del selector de colores de la muestra |
| `evento` | Todos | `boda`, `xv`, `cumple`, `bautizo`, `baby`, `graduacion` o `posada`. Cambia los textos del calendario, de compartir y de las confirmaciones, y las ilustraciones de la galería. Si falta, es boda |
| `novios` | Todos | De quién es el evento. Boda: `["Ana", "Marco"]`. Posada: quién invita, `["la familia Ramírez"]`. Los demás llevan un nombre: `["Valentina"]`. El tamaño de letra se ajusta solo, y un nombre muy largo pasa a dos renglones |
| `fecha` | Todos | Día y hora de inicio, por ejemplo `2027-06-12T17:00:00-06:00` |
| `duracionHoras` | Todos | Cuánto dura el evento al agregarlo al calendario |
| `ceremonia`, `recepcion` | Todos | Hora y lugar, como se leen en la invitación |
| `mapa` | Todos | Enlace de Google Maps del botón de ubicación |
| `paleta` | Todos | Posición del color en `PALETAS`, empezando en 0. En Premium también acepta un tono propio, como `"#1f8a8a"` |
| `decoracion` | Medio y Premium | Posición de la decoración, empezando en 0 |
| `diasParaConfirmar` | Medio, Premium | Días antes del evento para la fecha límite de confirmación |
| `whatsappConfirmaciones` | Medio, Premium | Número que recibe las confirmaciones |
| `musica` | Medio, Premium | Ruta de un mp3 propio o con permiso. Vacío: suena la melodía de `sonido` |
| `sonido` | Medio, Premium | Posición de la melodía, empezando en 0 |
| `fotos` | Medio, Premium | Lista de rutas. Vacía: salen ilustraciones. Con 6 fotos la cuadrícula queda completa |
| `itinerario` | Medio, Premium | Lista de `["hora", "actividad"]` |
| `regalos` | Premium | `icono` (`regalo`, `bolsa` o `sobre`), `nombre`, `detalle` y, si quieres un botón, `enlace` (Ver) o `copiar` (Copiar) |
| `invitadoDemo`, `pasesDemo` | Premium | Lo que se muestra si el enlace no trae nombre ni pases |

El código de vestimenta y los demás textos se cambian directo en el HTML de cada invitación.

### Enlaces con nombre (Premium)

Cada invitado recibe el suyo:

```
https://tu-dominio/clientes/ana-y-marco/?inv=Familia%20Pérez&pases=4
```

El nombre y los pases viajan en el enlace, así que alguien podría editarlos. Para la entrada, compara el QR contra la lista de invitados.

## Datos de los clientes

Las invitaciones llevan nombres, domicilios y teléfonos. Mientras el repositorio sea público, cualquiera puede leer lo que haya en él, incluidas las versiones viejas. Por eso `clientes/` está en `.gitignore`: git la ignora y no se sube.

Para publicar esas invitaciones hay dos caminos:

1. **Repositorio privado.** Se cambia en GitHub, en Settings → General → Danger Zone → Change visibility. Cloudflare Pages también publica repositorios privados. Ya privado, quita `clientes/` de `.gitignore` y las invitaciones se publican solas.
2. **Sin pasar por GitHub.** Crea en Cloudflare un segundo proyecto de subida directa (arrastrar carpeta), solo para clientes. Junta lo necesario en una carpeta y arrástrala completa cada vez, porque cada subida reemplaza a la anterior:

```
mkdir -p ~/Desktop/para-subir && cp -R comun clientes ~/Desktop/para-subir/
```

Con el segundo camino no hay copia en GitHub: guarda un respaldo de `clientes/`.

La invitación publicada la puede abrir quien tenga el enlace. Pon solo los datos que los invitados necesitan.

## Antes de tocar `comun/`

Las invitaciones ya entregadas también usan esos archivos. Después de un cambio ahí, abre las muestras de cada evento y alguna invitación de `clientes/` para revisar que sigan bien.

## Cómo se conecta la portada

El celular de la portada carga la muestra real en un `iframe` con `?vista=1`. La portada le manda nombres, fecha, color, decoración y música, y la muestra le responde con lo que tiene disponible. Por eso un color nuevo en `PALETAS` o una decoración nueva aparecen solos en la portada.

Las muestras también aceptan esos datos en el enlace: `?n1=Ana&n2=Luis&fecha=2027-11-20&color=1&deco=2&sonido=1`. Fuera de las bodas solo se usa `n1`. Las invitaciones con `muestra: false` los ignoran.

### Enlaces para redes

La portada abre en el evento que diga el enlace. Úsalos en la publicación de cada video:

| Evento | Enlace |
| --- | --- |
| Boda | `https://invitaciones-digitales-mx.pages.dev/?evento=boda` |
| XV años | `https://invitaciones-digitales-mx.pages.dev/?evento=xv` |
| Cumpleaños | `https://invitaciones-digitales-mx.pages.dev/?evento=cumple` |
| Bautizo | `https://invitaciones-digitales-mx.pages.dev/?evento=bautizo` |
| Baby shower | `https://invitaciones-digitales-mx.pages.dev/?evento=baby` |
| Graduación | `https://invitaciones-digitales-mx.pages.dev/?evento=graduacion` |
| Posada | `https://invitaciones-digitales-mx.pages.dev/?evento=posada` |

Los textos, los datos de ejemplo y la carpeta de muestras de cada evento están en `sitio/portada.js`, en `EVENTOS`. Ahí mismo, `recomendado` dice qué paquete lleva la etiqueta "Recomendado" en cada evento. Los textos que usa la invitación están en `comun/invitacion.js`, en `TIPOS`.

## Decoraciones

Están en `comun/decoraciones.js`. El número es el que va en `decoracion`:

| Evento | Medio (0 a 3) | Premium (0 a 5) |
| --- | --- | --- |
| Boda | Flores, Follaje, Corazones, Luces y velas | Olivo, Flores, Anillos, Palomas, Corazones, Luces |
| XV años | Flores, Mariposas, Coronas, Estrellas | Olivo, Corona, Mariposas, Flores, Joyas, Estrellas |
| Cumpleaños | Globos, Pastel, Regalos, Dulces | Banderines, Globos, Pastel, Regalos, Estrellas, Brindis |
| Bautizo | Flores, Palomas, Espigas, Conchas | Olivo, Concha, Palomas, Espigas, Cirio, Flores |
| Baby shower | Luna, Osito, Arcoíris, Globos | Banderines, Osito, Carriola, Luna, Globos, Huellitas |
| Graduación | Confeti, Birretes, Laureles, Diplomas | Olivo, Birrete, Laurel, Diploma, Estrellas, Brindis |
| Posada | Nochebuenas, Piñata, Faroles, Papel picado | Olivo, Piñata, Nochebuenas, Faroles, Estrella, Campanas |

Si agregas o quitas alguna, actualiza también cuántas hay en la fila "Decoraciones" de `sitio/portada.js`. Agrega las nuevas al final de su lista: si cambias el orden, cambian las invitaciones ya entregadas.

En Premium, un tono muy claro se oscurece solo para que las letras doradas se lean.

## Melodías

Están en `comun/musica.js`. Las toca el navegador, sin archivos de audio. El número es el que va en `sonido`:

| Evento | Melodías (0 a 3) |
| --- | --- |
| Boda | Cajita musical, Canon de Pachelbel, Marcha nupcial, Vals Danubio azul |
| XV años | Cajita musical, Vals Danubio azul, Canon de Pachelbel, Fiesta |
| Cumpleaños | Cajita musical, Fiesta, Himno a la alegría, Minueto |
| Bautizo | Cajita musical, Canon de Pachelbel, Canción de cuna, Minueto |
| Baby shower | Cajita musical, Canción de cuna, Minueto, Fiesta |
| Graduación | Cajita musical, Himno a la alegría, Canon de Pachelbel, Fiesta |
| Posada | Cajita musical, Noche de paz, Cascabeles, Fiesta |

Son obras de autores muertos hace más de 100 años (Pachelbel, Petzold, Beethoven, Gruber, Strauss, Wagner, Pierpont y Brahms) y dos propias: Cajita musical y Fiesta. Si agregas otra, revisa antes que no tenga derechos de autor y ponla al final de su lista.

La guirnalda de luces de la portada está en `comun/decoraciones.js`, en `FIGURAS`: dos figuras por evento.

## La página publicada

Está en https://invitaciones-digitales-mx.pages.dev, en Cloudflare Pages. Se publica sola cada vez que cambia la rama `main`.

La imagen que sale al compartirla por WhatsApp es `sitio/compartir.jpg`. Si cambias de dominio, actualiza las líneas `og:url` y `og:image` de `index.html`.

Los colores de la portada y de las páginas legales están al inicio de `sitio/portada.css`. Los de `404.html` van dentro de ese archivo.

## Verla en tu computadora

```
python3 -m http.server 8000
```

Y abre `http://localhost:8000`.
