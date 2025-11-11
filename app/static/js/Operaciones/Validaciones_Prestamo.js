$(document).ready(function () {
    $("#formPrestamo").on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        let vacios = 0;
        let errores = 0;

        $("input, select").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(".mensaje-error").remove();

        $("#formPrestamo input, #formPrestamo select").each(function () {
            const campo = $(this);
            const valor = campo.val() === null ? "" : String(campo.val()).trim();
            const icono = campo.siblings("i");
            const id = campo.attr("id");
            let campoValido = true;
            let mensaje = "";

            if (valor === "") {
                campoValido = false;
                vacios++;
            } else {
                switch (id) {
                    case "dui":
                        campoValido = /^[A-Za-z0-9\-]{5,20}$/.test(valor);
                        if (!campoValido) mensaje = "DUI o N° de cuenta no válido (5-20 caracteres).";
                        break;
                    case "monto":
                        campoValido = parseFloat(valor) > 0;
                        if (!campoValido) mensaje = "El monto debe ser un número positivo.";
                        break;
                    case "tasa":
                        const tasaNum = parseFloat(valor);
                        campoValido = !isNaN(tasaNum) && tasaNum > 0 && tasaNum <= 100;
                        if (!campoValido) mensaje = "La tasa debe ser entre 0 y 100.";
                        break;
                    case "plazo":
                        const plazoNum = parseInt(valor);
                        campoValido = !isNaN(plazoNum) && plazoNum > 0 && Number.isInteger(plazoNum);
                        if (!campoValido) mensaje = "El plazo debe ser un número entero positivo.";
                        break;
                }
            }

            if (!campoValido) {
                valido = false;
                if (valor !== "") errores++;
                campo.css({ "outline": "2px solid #DC2626", "box-shadow": "0 0 6px #DC2626" });
                icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");
                campo.parent().after(`<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje || "Este campo es obligatorio."}</p>`);
            } else {
                campo.css({ "outline": "2px solid #16A34A", "box-shadow": "0 0 6px #16A34A" });
                icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
            }
        });

        if (vacios > 0 && errores === 0)
            mostrarAlerta("advertencia", "Campos vacíos", "Por favor completa todos los campos.");
        else if (errores > 0)
            mostrarAlerta("error", "Errores en el formulario", "Algunos datos no cumplen con el formato requerido.");
        else if (valido)
            mostrarAlerta("exito", "Registro exitoso", "Todos los campos fueron validados correctamente.");
    });
});
