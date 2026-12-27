# Invitaciones digitales

Portada de venta y tres muestras de invitación de boda. Es HTML, CSS y JavaScript sin instalación: se sube la carpeta completa a cualquier hosting.

| Carpeta | Qué hay |
| --- | --- |
| `index.html` y `sitio/` | La portada: vista previa con los nombres del cliente, comparativa y pedido por WhatsApp |
| `muestras/` | Básico, Medio y Premium. Cada una tiene su diseño y su `CONFIG` |
| `comun/` | Lo que comparten todas: motor, estilos base, flores e iconos, QR |
| `clientes/` | Una carpeta por cada invitación vendida |

## Cambiar precios o teléfono

Solo en `comun/negocio.js`. La portada y las muestras lo leen de ahí. La tabla de lo que incluye cada paquete está en `sitio/portada.js`, en `filas`.

## Hacer la invitación de un cliente

1. Copia la carpeta del paquete, por ejemplo `muestras/medio`, a `clientes/ana-y-marco` (si `clientes/` no existe, créala). Debe quedar directamente dentro de `clientes/` para que encuentre `comun/`.
2. En su `index.html`, dentro de `CONFIG`:
   - `muestra: false` quita el precio, el botón de pedir y el selector de colores.
   - Cambia nombres, fecha, lugares, mapa e itinerario.
   - `whatsappConfirmaciones` lleva el número **del cliente**: 52 y 10 dígitos, sin espacios.
   - `paleta` es el color elegido: 0 es el primero de `PALETAS`.
   - Pon las fotos en `fotos/` y la canción en la misma carpeta, y escribe sus rutas en `fotos` y `musica`.
3. Arriba, en `<head>`, cambia el título y las líneas `description` y `og:`. Es lo que se ve al mandar el enlace por WhatsApp.
4. En la galería, cambia el texto "Aquí van las fotos de los novios" (paquete Medio).

### Datos de `CONFIG`

| Dato | Paquetes | Para qué sirve |
| --- | --- | --- |
| `muestra` | Todos | `true` solo en las muestras, `false` en la de un cliente |
| `paquete`, `notaColores` | Todos | Textos de la barra y del selector de colores de la muestra |
| `novios` | Todos | Los dos nombres. Las iniciales y el tamaño de letra se ajustan solos |
| `fecha` | Todos | Día y hora de inicio, por ejemplo `2027-06-12T17:00:00-06:00` |
| `duracionHoras` | Todos | Cuánto dura el evento al agregarlo al calendario |
| `ceremonia`, `recepcion` | Todos | Hora y lugar, como se leen en la invitación |
| `mapa` | Todos | Enlace de Google Maps del botón de ubicación |
| `paleta` | Todos | Posición del color en `PALETAS`, empezando en 0 |
| `diasParaConfirmar` | Medio, Premium | Días antes de la boda para la fecha límite de confirmación |
| `whatsappConfirmaciones` | Medio, Premium | Número que recibe las confirmaciones |
| `musica` | Medio, Premium | Ruta del mp3. Vacío: suena una melodía de demostración |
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

## Antes de tocar `comun/`

Las invitaciones ya entregadas también usan esos archivos. Después de un cambio ahí, abre las tres muestras y alguna invitación de `clientes/` para revisar que sigan bien.

## Cómo se conecta la portada

El celular de la portada carga la muestra real en un `iframe` con `?vista=1`. La portada le manda nombres, fecha y color, y la muestra le responde con sus colores disponibles. Por eso un color nuevo en `PALETAS` aparece solo en la portada.

Las muestras también aceptan esos datos en el enlace: `?n1=Ana&n2=Luis&fecha=2027-11-20&color=1`. Las invitaciones con `muestra: false` los ignoran.

## Pendiente

- Imagen al compartir por WhatsApp: falta agregar `og:image`, que necesita la dirección web definitiva.

## Verla en tu computadora

```
python3 -m http.server 8000
```

Y abre `http://localhost:8000`.
