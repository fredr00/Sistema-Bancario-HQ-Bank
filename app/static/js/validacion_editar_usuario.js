$(document).ready(function () {
    $("#formEditar").on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        let vacios = 0;
        let errores = 0;

        // Limpieza previa
        $("input, select").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(".mensaje-error").remove();

        // Validar todos los inputs y selects
        $("#formEditar input, #formEditar select").each(function () {
            const input = $(this);
            const valor = input.val()?.trim();
            const icono = input.siblings("i");
            const id = input.attr("id");
            let campoValido = true;
            let mensaje = "";

            // Omitir campos ocultos
            if (input.attr("type") === "hidden") return;

            // Validar si es requerido y está vacío
            const requerido = input.prop("required");
            if (requerido && valor === "") {
                campoValido = false;
                vacios++;
            } else if (valor !== "") {
                switch (id) {
                    case "nombre":
                    case "apellidos":
                        campoValido = /^[a-zA-ZÀ-ÿ\s]{2,40}$/.test(valor);
                        if (!campoValido) mensaje = "Solo letras (2-40 caracteres).";
                        break;

                    case "documento_identidad":
                        campoValido = /^[A-Za-z0-9\-]{5,20}$/.test(valor);
                        if (!campoValido) mensaje = "5-20 caracteres alfanuméricos.";
                        break;

                    case "correo":
                        campoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
                        if (!campoValido) mensaje = "Correo no válido.";
                        break;

                    case "telefono":
                        const telefonoLimpio = valor.replace(/[\s-]/g, "");
                        campoValido = telefonoLimpio === "" || /^[0-9]{8}$/.test(telefonoLimpio);
                        if (!campoValido)
                            mensaje = "Debe tener 8 dígitos (puede llevar espacios o guion).";
                        break;

                    case "direccion":
                        campoValido = valor.length >= 5 || valor === "";
                        if (!campoValido) mensaje = "Mínimo 5 caracteres.";
                        break;

                    case "usuario":
                        campoValido = /^[A-Za-z0-9_]{4,20}$/.test(valor);
                        if (!campoValido) mensaje = "4-20 caracteres válidos.";
                        break;

                    case "password":
                        // Contraseña OPCIONAL → si está vacía, no validar
                        if (valor === "") {
                            campoValido = true;
                            break;
                        }

                        // Validar solo si el admin escribió algo
                        campoValido =
                            /[a-z]/.test(valor) &&
                            /[A-Z]/.test(valor) &&
                            /\d/.test(valor) &&
                            /[@$!%*?&]/.test(valor) &&
                            valor.length >= 9;

                        if (!campoValido)
                            mensaje = "Debe tener mínimo 9 caracteres con mayúsculas, minúsculas, número y símbolo.";
                        break;

                    case "fecha_registro":
                        campoValido = valor !== "";
                        if (!campoValido) mensaje = "Selecciona una fecha válida.";
                        break;

                    case "rol":
                    case "estado":
                        campoValido = valor !== "";
                        if (!campoValido) mensaje = "Selecciona una opción.";
                        break;
                }
            }

            // Estilos e iconos
            if (!campoValido) {
                valido = false;
                if (valor !== "") errores++;

                input.css({
                    "outline": "2px solid #DC2626",
                    "box-shadow": "0 0 6px #DC2626"
                });

                if (icono.length)
                    icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");

                if (mensaje)
                    input.parent().after(
                        `<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje}</p>`
                    );
            } else {
                input.css({
                    "outline": "2px solid #16A34A",
                    "box-shadow": "0 0 6px #16A34A"
                });

                if (icono.length)
                    icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
            }
        });

        // Alertas
        if (vacios > 0 && errores === 0) {
            mostrarAlerta("advertencia", "Campos vacíos", "Completa los campos obligatorios.");
            return;
        }
        if (errores > 0) {
            mostrarAlerta("error", "Errores en el formulario", "Algunos datos no son válidos.");
            return;
        }

        // Si todo está ok
        if (valido) {
            mostrarAlerta("exito", "Guardando...", "Aplicando cambios...");

            // Esperar antes de enviar
            setTimeout(() => {
                // Enviar a la ruta definida en el form (la correcta)
                $("#formEditar")[0].submit();
            }, 1500);
        }
    });

    // Limpieza al escribir
    $("#formEditar input, #formEditar select").on("input change", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).siblings("i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(this).parent().next(".mensaje-error").remove();
    });
});
