/*
 * Usos del DOM y JavaScript libre de la tienda.
 *
 *   USO DEL DOM #1 -> js/validacion.js (mensajes de error creados junto a cada campo)
 *   USO DEL DOM #2 -> carrito.php: recalcula subtotales y total al cambiar la cantidad
 *   USO DEL DOM #3 -> admin/producto.php: vista previa de la portada y contador de caracteres
 *   USO DEL DOM #4 -> login.php / registro.php: botón para mostrar u ocultar la contraseña
 *   JS LIBRE       -> index.php: buscador del catálogo en tiempo real + botón "volver arriba"
 */

const formatoMoneda = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- USO DEL DOM #2: total del carrito en vivo ---------- */
(function () {
    const total = document.getElementById('total-carrito');
    if (!total) return;
    const aviso = document.getElementById('aviso-cambios');
    const filas = document.querySelectorAll('tr[data-precio]');

    function recalcular() {
        let suma = 0;
        filas.forEach(function (fila) {
            const input = fila.querySelector('input[name="cantidad"]');
            const precio = parseFloat(fila.dataset.precio);
            const cantidad = /^\d+$/.test(input.value) ? parseInt(input.value, 10) : 0;
            const subtotal = precio * cantidad;
            fila.querySelector('.subtotal').textContent = '$' + formatoMoneda.format(subtotal);
            fila.classList.toggle('fila-modificada', input.value !== input.defaultValue);
            suma += subtotal;
        });
        total.textContent = formatoMoneda.format(suma);
        aviso.hidden = !document.querySelector('.fila-modificada');
    }

    filas.forEach(function (fila) {
        fila.querySelector('input[name="cantidad"]').addEventListener('input', recalcular);
    });
})();

/* ---------- USO DEL DOM #3: vista previa de la portada y contador ---------- */
(function () {
    const inputImagen = document.getElementById('imagen');
    const vistaPrevia = document.getElementById('vista-previa');
    if (inputImagen && vistaPrevia) {
        inputImagen.addEventListener('change', function () {
            const archivo = inputImagen.files[0];
            if (!archivo || !/\.(jpe?g|png|webp)$/i.test(archivo.name)) return;
            const lector = new FileReader();
            lector.onload = function (e) {
                vistaPrevia.innerHTML = '';                       // quitar la imagen o el texto anterior
                const img = document.createElement('img');
                img.src = e.target.result;
                img.alt = 'Vista previa de ' + archivo.name;
                vistaPrevia.appendChild(img);
            };
            lector.readAsDataURL(archivo);
        });
    }

    const descripcion = document.getElementById('descripcion');
    const contador = document.getElementById('contador-descripcion');
    if (descripcion && contador) {
        const actualizar = function () {
            contador.textContent = '(' + descripcion.value.length + ' / 1000)';
        };
        descripcion.addEventListener('input', actualizar);
        actualizar();
    }
})();

/* ---------- USO DEL DOM #4: mostrar / ocultar contraseña ---------- */
document.querySelectorAll('input[type="password"]').forEach(function (input) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'ver-password';
    boton.textContent = 'Mostrar';
    boton.setAttribute('aria-label', 'Mostrar contraseña');

    const envoltura = document.createElement('div');
    envoltura.className = 'password-envoltura';
    input.parentNode.insertBefore(envoltura, input);
    envoltura.appendChild(input);
    envoltura.appendChild(boton);

    boton.addEventListener('click', function () {
        const oculto = input.type === 'password';
        input.type = oculto ? 'text' : 'password';
        boton.textContent = oculto ? 'Ocultar' : 'Mostrar';
        boton.setAttribute('aria-label', oculto ? 'Ocultar contraseña' : 'Mostrar contraseña');
        input.focus();
    });
});

/* ---------- JS LIBRE: buscador del catálogo en tiempo real ---------- */
(function () {
    const buscador = document.getElementById('buscar-libro');
    if (!buscador) return;
    const resultado = document.getElementById('buscador-resultado');
    const libros = document.querySelectorAll('.libros .libro');

    // Quita acentos y pasa a minúsculas para que "dracula" encuentre "Drácula"
    const normalizar = function (t) {
        return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    };

    buscador.addEventListener('input', function () {
        const texto = normalizar(buscador.value);
        let visibles = 0;
        libros.forEach(function (libro) {
            const titulo = libro.querySelector('h3').textContent;
            const autor = libro.querySelector('.libro-autor').textContent;
            const coincide = normalizar(titulo + ' ' + autor).includes(texto);
            libro.hidden = !coincide;
            if (coincide) visibles++;
        });
        if (texto === '') resultado.textContent = '';
        else if (visibles === 0) resultado.textContent = 'No encontramos libros para "' + buscador.value.trim() + '".';
        else resultado.textContent = visibles + (visibles === 1 ? ' libro encontrado.' : ' libros encontrados.');
    });
})();

/* ---------- JS LIBRE: botón "volver arriba" ---------- */
(function () {
    const boton = document.getElementById('volver-arriba');
    if (!boton) return;
    window.addEventListener('scroll', function () {
        boton.classList.toggle('visible', window.scrollY > 600);
    });
    boton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();
