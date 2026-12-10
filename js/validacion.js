/*
 * Validación del lado del cliente para TODOS los formularios del proyecto.
 *
 * Cada campo a validar lleva el atributo data-regla="nombreDeLaRegla".
 * Se revisa:
 *   1) Campo vacío  -> si el campo tiene el atributo "required".
 *   2) Formato      -> con la expresión regular de su regla.
 *
 * Los formularios llevan "novalidate" para que el navegador no muestre sus
 * propios avisos y se vea esta validación. Formularios cubiertos:
 *   login.php, registro.php, checkout.php, carrito.php y admin/producto.php
 */

const LETRAS = 'A-Za-zÁÉÍÓÚÜáéíóúüÑñ';

const REGLAS = {
    nombre: {
        regex: new RegExp('^(?=.{2,60}$)[' + LETRAS + ']+(?: [' + LETRAS + ']+)*$'),
        msg: 'Solo letras y espacios, de 2 a 60 caracteres.'
    },
    correo: {
        regex: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        msg: 'Escribe un correo válido, por ejemplo nombre@dominio.com.'
    },
    passwordLogin: {
        regex: /^.{6,}$/,
        msg: 'La contraseña tiene al menos 6 caracteres.'
    },
    password: {
        regex: /^(?=.*[A-Za-z])(?=.*\d)\S{6,30}$/,
        msg: 'De 6 a 30 caracteres, sin espacios, con al menos una letra y un número.'
    },
    confirmar: {
        regex: /^\S{6,30}$/,
        msg: 'Repite la contraseña.'
    },
    telefono: {
        regex: /^\d{10}$/,
        msg: 'El teléfono debe tener exactamente 10 dígitos, sin espacios ni guiones.'
    },
    direccion: {
        regex: /^(?=[\s\S]{15,300}$)(?=[\s\S]*\b\d{5}\b)[\s\S]+$/,
        msg: 'Escribe la dirección completa (mínimo 15 caracteres) e incluye un código postal de 5 dígitos.'
    },
    titulo: {
        regex: /^.{2,150}$/,
        msg: 'El título debe tener entre 2 y 150 caracteres.'
    },
    autor: {
        regex: new RegExp("^(?=.{2,120}$)[" + LETRAS + ".'\\- ]+$"),
        msg: 'Solo letras, espacios, puntos, guiones o apóstrofos (2 a 120 caracteres).'
    },
    precio: {
        regex: /^(?!0+(\.0+)?$)\d{1,8}(\.\d{1,2})?$/,
        msg: 'Precio mayor a 0, con máximo 2 decimales (ej. 349 o 349.50).'
    },
    precioAnterior: {
        regex: /^\d{1,8}(\.\d{1,2})?$/,
        msg: 'Precio con máximo 2 decimales (ej. 459 o 459.90).'
    },
    stock: {
        regex: /^\d{1,6}$/,
        msg: 'El stock debe ser un número entero mayor o igual a 0.'
    },
    descripcion: {
        regex: /^[\s\S]{0,1000}$/,
        msg: 'La descripción no puede pasar de 1000 caracteres.'
    },
    imagen: {
        regex: /\.(jpe?g|png|webp)$/i,
        msg: 'La imagen debe ser JPG, PNG o WEBP.'
    },
    cantidad: {
        regex: /^\d{1,3}$/,
        msg: 'La cantidad debe ser un número entero.'
    }
};

/* USO DEL DOM #1: crear, mostrar y quitar los mensajes de error junto a cada campo */
function mostrarErrorCampo(campo, mensaje) {
    const contenedor = campo.closest('.campo') || campo.parentElement;
    let aviso = contenedor.querySelector('.error-campo');
    if (!aviso) {
        aviso = document.createElement('p');
        aviso.className = 'error-campo';
        contenedor.appendChild(aviso);
    }
    aviso.textContent = mensaje;
    campo.classList.add('campo-invalido');
    campo.classList.remove('campo-valido');
    campo.setAttribute('aria-invalid', 'true');
}

function limpiarErrorCampo(campo) {
    const contenedor = campo.closest('.campo') || campo.parentElement;
    const aviso = contenedor.querySelector('.error-campo');
    if (aviso) aviso.remove();
    campo.classList.remove('campo-invalido');
    campo.removeAttribute('aria-invalid');
    if (campo.value.trim() !== '') campo.classList.add('campo-valido');
}

/* Valida un solo campo. Regresa true si es correcto. */
function validarCampo(campo) {
    const regla = REGLAS[campo.dataset.regla];
    if (!regla) return true;

    const valor = campo.type === 'file'
        ? (campo.files[0] ? campo.files[0].name : '')
        : campo.value.trim();

    // 1) Vacío
    if (valor === '') {
        if (campo.required) {
            const etiqueta = campo.closest('.campo')?.querySelector('label')?.textContent || 'Este campo';
            mostrarErrorCampo(campo, 'El campo "' + etiqueta.replace(/\s*\(.*\)|\s*—.*/g, '').trim() + '" es obligatorio.');
            return false;
        }
        limpiarErrorCampo(campo);           // opcional y vacío: es válido
        return true;
    }

    // 2) Expresión regular
    if (!regla.regex.test(valor)) {
        mostrarErrorCampo(campo, regla.msg);
        return false;
    }

    // 3) Reglas extra que dependen de otros campos
    if (campo.dataset.regla === 'confirmar') {
        const original = campo.form.querySelector('[data-regla="password"]');
        if (original && original.value !== campo.value) {
            mostrarErrorCampo(campo, 'Las contraseñas no coinciden.');
            return false;
        }
    }
    if (campo.dataset.regla === 'precioAnterior') {
        const precio = campo.form.querySelector('[data-regla="precio"]');
        if (precio && parseFloat(valor) <= parseFloat(precio.value)) {
            mostrarErrorCampo(campo, 'El precio anterior debe ser mayor al precio actual.');
            return false;
        }
    }
    if (campo.dataset.regla === 'cantidad' && campo.max !== '' && parseInt(valor, 10) > parseInt(campo.max, 10)) {
        mostrarErrorCampo(campo, 'Solo hay ' + campo.max + ' disponibles.');
        return false;
    }

    limpiarErrorCampo(campo);
    return true;
}

/* Valida todo un formulario. Regresa true si todos los campos son correctos. */
function validarFormulario(form) {
    const campos = form.querySelectorAll('[data-regla]');
    let primeroInvalido = null;
    campos.forEach(function (campo) {
        if (!validarCampo(campo) && !primeroInvalido) primeroInvalido = campo;
    });
    if (primeroInvalido) primeroInvalido.focus();
    return primeroInvalido === null;
}
window.validarFormulario = validarFormulario;   // lo usa checkout.php antes de crear la orden de PayPal

/* Conectar la validación a todos los formularios que tengan campos con data-regla */
document.querySelectorAll('form').forEach(function (form) {
    if (!form.querySelector('[data-regla]')) return;

    form.setAttribute('novalidate', '');

    form.addEventListener('submit', function (e) {
        if (!validarFormulario(form)) e.preventDefault();
    });

    form.querySelectorAll('[data-regla]').forEach(function (campo) {
        // Valida al salir del campo y, si ya tenía error, mientras se corrige
        campo.addEventListener('blur', function () { validarCampo(campo); });
        campo.addEventListener(campo.type === 'file' ? 'change' : 'input', function () {
            if (campo.classList.contains('campo-invalido') || campo.type === 'file') validarCampo(campo);
        });
    });
});
