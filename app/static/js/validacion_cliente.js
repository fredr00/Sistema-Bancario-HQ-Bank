$(document).ready(function () {
    $("form.form-usuario").on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        let vacios = 0;
        let errores = 0;

        // limpiar estilos previos
        $("input").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("fa-exclamation-circle fa-check-circle").css("color", "");
        $(".mensaje-error").remove();

        $("form.form-usuario input").each(function () {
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
                        if (!campoValido) mensaje = "4-20 caracteres (letras/números).";
                        break;

                    case "password":
                        campoValido = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/.test(valor);
                        if (!campoValido)
                            mensaje = "Debe tener +9 caracteres con mayúsculas, minúsculas, número y símbolo.";
                        break;

                    case "nombre":
                    case "apellidos":
                        campoValido = /^[a-zA-ZÀ-ÿ\s]{2,40}$/.test(valor);
                        if (!campoValido) mensaje = "Solo letras (2-40 caracteres).";
                        break;

                    case "documento":
                        campoValido = /^[A-Za-z0-9\-]{5,20}$/.test(valor);
                        if (!campoValido) mensaje = "5-20 caracteres alfanuméricos.";
                        break;

                    case "correo":
                        campoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
                        if (!campoValido) mensaje = "Correo no válido.";
                        break;

                    case "telefono":
                        campoValido = /^[0-9]{8,15}$/.test(valor);
                        if (!campoValido) mensaje = "Solo números (8-15 dígitos).";
                        break;

                    case "direccion":
                        campoValido = valor.length >= 5;
                        if (!campoValido) mensaje = "Mínimo 5 caracteres.";
                        break;
                }
            } else {
                campoValido = false;
                vacios++;
            }

            // marcar estilos e íconos
            if (!campoValido) {
                valido = false;
                if (valor !== "") errores++;
                input.css({
                    "outline": "2px solid #DC2626",
                    "box-shadow": "0 0 6px #DC2626"
                });
                icono.removeClass().addClass("fa-solid fa-exclamation-circle").css("color", "#DC2626");
                if (mensaje)
                    input.parent().after(
                        `<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje}</p>`
                    );
            } else {
                input.css({
                    "outline": "2px solid #16A34A",
                    "box-shadow": "0 0 6px #16A34A"
                });
                icono.removeClass().addClass("fa-solid fa-check-circle").css("color", "#16A34A");
            }
        });

        // Validación de términos y condiciones
        const terminos = $("#aceptarTerminos").is(":checked");
        if (!terminos) {
            valido = false;
            vacios++;
        }

        // mostrar alertas
        if (vacios > 0 && errores === 0) {
            mostrarAlerta(
                "advertencia",
                "Campos vacíos",
                "Completa todos los campos y acepta los términos antes de continuar."
            );
        } else if (errores > 0) {
            mostrarAlerta(
                "error",
                "Errores en el formulario",
                "Algunos datos no cumplen con el formato requerido."
            );
        } else if (valido) {
            mostrarAlerta(
                "exito",
                "Registro exitoso",
                "Todos los campos fueron validados correctamente."
            );
            this.submit();
        }

        // enfoca el primer error si existe
        if (!valido) {
            $("html, body").animate({ scrollTop: $(".mensaje-error:first").offset()?.top - 100 }, 500);
        }
    });

    // limpia cuando se escribe
    $("form.form-usuario input").on("input", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).siblings("i").removeClass("fa-exclamation-circle fa-check-circle").css("color", "");
        $(this).parent().next(".mensaje-error").remove();
    });
});