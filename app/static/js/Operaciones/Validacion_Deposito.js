$(document).ready(function () {
    $("#formDeposito").on("submit", function (e) {
        e.preventDefault();
        let valido = true;
        let vacios = 0;
        let errores = 0;

        $("input, select").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(".mensaje-error").remove();

        $("#formDeposito input, #formDeposito select").each(function () {
            const input = $(this);
            const valor = input.val().trim();
            const icono = input.siblings("i");
            const id = input.attr("id");
            let campoValido = true;
            let mensaje = "";

            if (valor !== "") {
                switch (id) {
                    case "dui":
                        campoValido = /^[0-9]{8}-[0-9]$/.test(valor) || /^[0-9]{9,12}$/.test(valor);
                        if (!campoValido) mensaje = "Ingrese un DUI o número de cuenta válido.";
                        break;

                    case "monto":
                        campoValido = parseFloat(valor) > 0;
                        if (!campoValido) mensaje = "El monto debe ser mayor que 0.";
                        break;

                    case "fecha":
                        campoValido = valor !== "";
                        if (!campoValido) mensaje = "Seleccione una fecha válida.";
                        break;

                    case "tipo":
                        campoValido = valor !== "";
                        if (!campoValido) mensaje = "Seleccione un tipo de depósito.";
                        break;
                }
            } else {
                campoValido = false;
                vacios++;
            }

            if (!campoValido) {
                valido = false;
                if (valor !== "") errores++;
                input.css({
                    "outline": "2px solid #DC2626",
                    "box-shadow": "0 0 6px #DC2626"
                });
                icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");
                if (mensaje)
                    // CORRECCIÓN APLICADA: Se usaron acentos graves (`) para el template string
                    input.parent().after(
                        `<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje}</p>`
                    );
            } else {
                input.css({
                    "outline": "2px solid #16A34A",
                    "box-shadow": "0 0 6px #16A34A"
                });
                icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
            }
        });

        if (vacios > 0 && errores === 0) {
            mostrarAlerta("advertencia", "Campos vacíos", "Por favor completa todos los campos.");
        } else if (errores > 0) {
            mostrarAlerta("error", "Errores en el formulario", "Algunos datos son inválidos.");
        } else if (valido) {
            mostrarAlerta("exito", "Depósito exitoso", "El depósito fue registrado correctamente.");
            // this.submit(); // Descomenta si quieres que el formulario se envíe al servidor
        }
    });

    $("#formDeposito input, #formDeposito select").on("input change", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).siblings("i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(this).parent().next(".mensaje-error").remove();
    });
});