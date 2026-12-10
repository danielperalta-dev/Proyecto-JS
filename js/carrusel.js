/*
 * Carrusel de novedades hecho con jQuery (sin plugins).
 * - Desplazamiento animado con .animate()
 * - Botones anterior / siguiente
 * - Puntos de navegación generados con jQuery
 * - Avance automático cada 5 s, se pausa al pasar el mouse
 */
$(function () {
    const $carrusel = $('#carrusel');
    if (!$carrusel.length) return;          // solo existe en index.php

    const $pista   = $carrusel.find('.carrusel-pista');
    const $slides  = $pista.children('.slide');
    const $puntos  = $carrusel.find('.carrusel-puntos');
    const total    = $slides.length;
    const INTERVALO = 5000;
    let actual = 0;
    let timer  = null;

    if (total <= 1) { $carrusel.find('.carrusel-btn, .carrusel-puntos').hide(); return; }

    // Crear un punto por cada slide
    $slides.each(function (i) {
        $('<button type="button" class="carrusel-punto"></button>')
            .attr('aria-label', 'Ir al libro ' + (i + 1))
            .on('click', function () { irA(i); reiniciar(); })
            .appendTo($puntos);
    });

    function irA(indice, animar = true) {
        actual = (indice + total) % total;   // da la vuelta al llegar al final o al inicio
        const desplazamiento = -actual * $carrusel.width();
        $pista.stop(true);
        if (animar) $pista.animate({ left: desplazamiento }, 600, 'swing');
        else        $pista.css('left', desplazamiento);
        $puntos.children().removeClass('activo').eq(actual).addClass('activo');
    }

    function iniciar()   { timer = setInterval(function () { irA(actual + 1); }, INTERVALO); }
    function detener()   { clearInterval(timer); }
    function reiniciar() { detener(); iniciar(); }

    $carrusel.find('.carrusel-next').on('click', function () { irA(actual + 1); reiniciar(); });
    $carrusel.find('.carrusel-prev').on('click', function () { irA(actual - 1); reiniciar(); });

    // Pausa mientras el usuario está sobre el carrusel
    $carrusel.on('mouseenter', detener).on('mouseleave', iniciar);

    // Flechas del teclado cuando el carrusel tiene el foco
    $carrusel.attr('tabindex', 0).on('keydown', function (e) {
        if (e.key === 'ArrowRight') { irA(actual + 1); reiniciar(); }
        if (e.key === 'ArrowLeft')  { irA(actual - 1); reiniciar(); }
    });

    // Al cambiar el tamaño de la ventana, recolocar sin animación
    $(window).on('resize', function () { irA(actual, false); });

    irA(0, false);
    iniciar();
});
