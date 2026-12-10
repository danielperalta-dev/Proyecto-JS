# El Rincón del Lector — Librería en línea

Tienda en PHP + MySQL con carrito, pago con PayPal (sandbox), recibo en PDF y panel de administración.

## Unidad 3: programación del lado del cliente

| Requisito | Dónde está |
|---|---|
| Carrusel con jQuery | `index.php` (sección *Novedades y destacados*) + `js/carrusel.js`. jQuery local en `js/jquery-3.7.1.min.js` |
| Validación (vacío + expresión regular) de todos los formularios | `js/validacion.js`. Formularios: `login.php`, `registro.php`, `checkout.php`, `carrito.php`, `admin/producto.php` |
| Uso del DOM #1 | `js/validacion.js`: crea y quita los mensajes de error junto a cada campo |
| Uso del DOM #2 | `js/app.js`: el carrito recalcula subtotales y total al cambiar la cantidad |
| Uso del DOM #3 | `js/app.js`: vista previa de la portada y contador de caracteres en `admin/producto.php` |
| Uso del DOM #4 (extra) | `js/app.js`: botón para mostrar u ocultar la contraseña |
| JS libre | `js/app.js`: buscador del catálogo en tiempo real y botón "volver arriba" |

## Instalación

1. Importa `sql/database.sql` en phpMyAdmin (crea la base, las tablas y los 12 libros).
   Si ya tenías la base con los 6 libros originales, importa solo `sql/libros_nuevos.sql`.
2. Revisa en `config.php` los datos de la base (puerto, usuario, contraseña) y de PayPal.
3. Abre `crear_admin.php` una vez para crear el administrador y después bórralo.
4. Las portadas van en `Img/`. Los libros sin imagen muestran "Agrega tu imagen"; súbela desde
   *Panel admin → Editar*.
