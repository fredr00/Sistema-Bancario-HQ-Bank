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
        $alerta.fadeOut(400, function() { $(this).remove(); });
    }, 4000);
}
window.mostrarAlerta = mostrarAlerta;
