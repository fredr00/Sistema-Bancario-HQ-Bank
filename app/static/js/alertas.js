// ===========================
//     ALERTAS SIMPLES
// ===========================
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

        case 'advertencia':
            $alerta.addClass('alerta_warning');
            $icono.addClass('bi bi-exclamation-circle');
            break;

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


// ===========================
//   ALERTA DE CONFIRMACIÓN
// ===========================
function mostrarAlertaConfirmacion(titulo, mensaje, callbackConfirmar) {
    const $contenedor = $('#contenedor-alertas');

    const $alerta = $('<div>').addClass('alerta alerta_warning');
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
    $contenido.append($titulo, $mensaje, $botones);
    $alerta.append($icono, $contenido);
    $contenedor.append($alerta);
}
