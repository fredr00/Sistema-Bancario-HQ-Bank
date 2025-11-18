<<<<<<< HEAD
// ===========================
//     ALERTAS SIMPLES
// ===========================
=======
>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
function mostrarAlerta(tipo, titulo, mensaje) {
    const $contenedor = $('#contenedor-alertas');

    const $alerta = $('<div>').addClass('alerta');
    const $icono = $('<i>');
    const $contenido = $('<div>').addClass('contenido');
    const $titulo = $('<h4>').text(titulo);
    const $mensaje = $('<p>').text(mensaje);

    switch (tipo) {
        case 'exito':
            $alerta.addClass('alerta_success');
            $icono.addClass('bi bi-check2-circle');
            break;
<<<<<<< HEAD

=======
>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
        case 'advertencia':
            $alerta.addClass('alerta_warning');
            $icono.addClass('bi bi-exclamation-circle');
            break;
<<<<<<< HEAD

=======
>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
        case 'error':
            $alerta.addClass('alerta_error');
            $icono.addClass('bi bi-exclamation-triangle');
            break;
    }

    $contenido.append($titulo, $mensaje);
    $alerta.append($icono, $contenido);
    $contenedor.append($alerta);

    setTimeout(() => {
        $alerta.fadeOut(400, function () {
            $(this).remove();
        });
    }, 4000);
}


<<<<<<< HEAD
// ===========================
//   ALERTA DE CONFIRMACIÓN
// ===========================
=======
>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
function mostrarAlertaConfirmacion(titulo, mensaje, callbackConfirmar) {
    const $contenedor = $('#contenedor-alertas');

    const $alerta = $('<div>').addClass('alerta alerta_warning');
<<<<<<< HEAD
=======

>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
    const $icono = $('<i>').addClass('bi bi-exclamation-circle');

    const $contenido = $('<div>').addClass('contenido');
    const $titulo = $('<h4>').text(titulo);
    const $mensaje = $('<p>').text(mensaje);

    const $botones = $('<div>').css({
        marginTop: '10px',
        display: 'flex',
        gap: '10px'
    });

    const $btnConfirmar = $('<button>')
        .text('Sí, desactivar')
        .css({ background: '#d97706', color: '#fff' })
        .click(() => {
            $alerta.remove();
            callbackConfirmar();
        });

    const $btnCancelar = $('<button>')
        .text('Cancelar')
        .css({ background: '#374151', color: '#fff' })
        .click(() => {
            $alerta.remove();
        });

    $botones.append($btnConfirmar, $btnCancelar);
<<<<<<< HEAD
=======

>>>>>>> a26c8ea7a67960e4760bac7705744fa9350b09de
    $contenido.append($titulo, $mensaje, $botones);
    $alerta.append($icono, $contenido);
    $contenedor.append($alerta);
}
