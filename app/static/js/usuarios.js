// static/js/usuarios.js
document.addEventListener("DOMContentLoaded", () => {
    const inputBusqueda = document.getElementById("busquedaUsuarios");
    if (!inputBusqueda) {
        console.error("usuarios.js -> No se encontró el input #busquedaUsuarios en el DOM.");
        return;
    }

    // Intenta seleccionar el tbody por id si existe; si no, busca el primer tbody
    let tbody = document.getElementById("tabla-usuarios-body");
    if (!tbody) {
        tbody = document.querySelector("table tbody");
    }
    if (!tbody) {
        console.error("usuarios.js -> No se encontró <tbody> en la página.");
        return;
    }

    // Selecciona todas las filas (solo las que están visibles al inicio)
    const filasHTML = Array.from(tbody.querySelectorAll("tr"));
    if (filasHTML.length === 0) {
        console.warn("usuarios.js -> No hay filas en la tabla (filasHTML.length === 0).");
    }

    // Normalizar texto: quitar tildes y pasar a lower case
    function normalize(str) {
        return str
            .toString()
            .normalize("NFD")           
            .replace(/[\u0300-\u036f]/g, "") 
            .toLowerCase()
            .trim();
    }

    // Construir array de usuarios desde las filas actuales
    const usuarios = filasHTML.map(fila => {
        // Combinar texto de celdas (evita incluir botones/inputs)
        const celdas = Array.from(fila.querySelectorAll("td, th"));
        const texto = celdas.map(td => td.innerText || td.textContent || "").join(" ");
        return {
            fila: fila,
            textoNormalizado: normalize(texto)
        };
    });

    console.log("usuarios.js -> Filas detectadas:", usuarios.length);
    if (usuarios.length > 0) {
        console.log("usuarios.js -> Primer registro (texto):", usuarios[0].textoNormalizado.slice(0, 120));
    }

    // Filtrado
    inputBusqueda.addEventListener("input", function () {
        const filtro = normalize(this.value);

        // Debug: mostrar filtro y número de coincidencias previstas
        console.log("usuarios.js -> Filtrando por:", filtro);

        let contadorVisibles = 0;
        usuarios.forEach(u => {
            const match = filtro === "" ? true : u.textoNormalizado.includes(filtro);
            u.fila.style.display = match ? "" : "none";
            if (match) contadorVisibles++;
        });

        console.log(`usuarios.js -> Filas visibles: ${contadorVisibles} / ${usuarios.length}`);
    });
});


function mostrarAlertaConfirmacion(titulo, mensaje, callbackConfirmar) {
    const $contenedor = $('#contenedor-alertas');

    const $alerta = $('<div>').addClass('alerta alerta_warning');

    const $icono = $('<i>').addClass('bi bi-exclamation-circle');

    const $contenido = $('<div>').addClass('contenido');
    const $titulo = $('<h4>').text(titulo);
    const $mensaje = $('<p>').text(mensaje);

    // BOTONES
    const $botones = $('<div>').css({
        marginTop: '10px',
        display: 'flex',
        gap: '10px'
    });

    const $btnConfirmar = $('<button>')
        .text('Sí, desactivar')
        .css({ background: '#16A34A', color: '#fff' })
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


document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".confirmar-desactivar");

    botones.forEach(boton => {
        boton.addEventListener("click", function () {

            const form = this.closest("form");

            mostrarAlertaConfirmacion(
                "Confirmar acción",
                "¿Está seguro que desea desactivar este usuario?",
                () => form.submit()
            );
        });
    });
});
