$(document).ready(function () {

    // Evento de envío del formulario
    $("#formCliente").on("submit", function (e) {
        e.preventDefault(); // Evita que el formulario se envíe
        validarCliente();
    });

    // Función principal de validación
    function validarCliente() {

        let valido = true;
        let vacios = 0;
        let errores = 0;

        // limpiar
        $("input").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(".mensaje-error").remove();

        // Recorre todos los inputs del formulario
        $("#formCliente input").each(function () {

            const input = $(this);
            const valor = input.val().trim();
            const icono = input.siblings("i");
            const id = input.attr("id");

            let campoValido = true;
            let mensaje = "";

            if (valor !== "") {

                switch (id) {

                    case "usuario":
                        campoValido = /^[A-Za-z0-9_]{4,20}$/.test(valor);
                        if (!campoValido) mensaje = "4-20 caracteres (letras o números).";
                        break;

                    case "password":
                        campoValido = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/.test(valor);
                        if (!campoValido) mensaje = "Debe tener +9 caracteres, mayúsculas, minúsculas, número y símbolo.";
                        break;

                    case "dui":
                        campoValido = /^[0-9]{8}-[0-9]{1}$/.test(valor);
                        if (!campoValido) mensaje = "Formato correcto: ########-#";
                        break;
                }

            } else {
                campoValido = false;
                vacios++;
            }

            // Mostrar estilos e iconos
            if (!campoValido) {
                valido = false;
                if (valor !== "") errores++;

                input.css({
                    "outline": "2px solid #DC2626",
                    "box-shadow": "0 0 6px #DC2626"
                });

                icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");

                if (mensaje)
                    input.parent().after(
                        `<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje}</p>`
                    );

            } else {
                // Correcto
                input.css({
                    "outline": "2px solid #16A34A",
                    "box-shadow": "0 0 6px #16A34A"
                });

                icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
            }
        });

        // Validación de términos
        const terminos = $("#aceptarTerminos").is(":checked");
        if (!terminos) {
            valido = false;
            vacios++;
            mostrarAlerta("advertencia", "Términos y Condiciones", "Debes aceptar los términos para continuar.");
        }

        // Mensajes principales
        if (vacios > 0 && errores === 0) {
            mostrarAlerta(
                "advertencia",
                "Campos vacíos",
                "Completa todos los campos antes de continuar."
            );
        } else if (errores > 0) {
            mostrarAlerta(
                "error",
                "Errores en el formulario",
                "Algunos datos no cumplen los requisitos."
            );
        } else if (valido) {
            mostrarAlerta(
                "exito",
                "Registro válido",
                "Todos los datos fueron verificados correctamente."
            );
        }

        // Enfoca el primer error
        if (!valido) {
            $("html, body").animate({ scrollTop: $(".mensaje-error:first").offset()?.top - 100 }, 500);
        }
    }

    // Limpiar errores al escribir
    $("#formCliente input").on("input", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).siblings("i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(this).parent().next(".mensaje-error").remove();
    });
});