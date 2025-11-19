$(document).ready(function () {

    $("#formLogin").on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        let vacios = 0;
        let errores = 0;

        $("input").css("box-shadow", "none").css("outline", "none");
        $(".mensaje-error").remove();

        const cuenta = $("#cuenta");
        const vCuenta = cuenta.val().trim();
        let cuentaValida = true;
        let mensajeCuenta = "";

        if (vCuenta === "") {
            cuentaValida = false;
            vacios++;
        } else {
            cuentaValida = /^[0-9]{8,12}$/.test(vCuenta);
            if (!cuentaValida)
                mensajeCuenta = "Solo números (8-12 dígitos).";
        }

        if (!cuentaValida) {
            valido = false;
            if (vCuenta !== "") errores++;

            cuenta.css({
                "outline": "2px solid #DC2626",
                "box-shadow": "0 0 6px #DC2626"
            });

            cuenta.after(`
                <p class="mensaje-error" 
                style="color:#DC2626;font-size:0.85em;margin-top:4px;">
                    ${mensajeCuenta || "Este campo es obligatorio"}
                </p>
            `);
        } else {
            cuenta.css({
                "outline": "2px solid #16A34A",
                "box-shadow": "0 0 6px #16A34A"
            });
        }

        const pass = $("#password");
        const vPass = pass.val().trim();
        let passValida = true;
        let mensajePass = "";

        if (vPass === "") {
            passValida = false;
            vacios++;
        } else {
            passValida = vPass.length >= 6;
            if (!passValida)
                mensajePass = "Mínimo 6 caracteres.";
        }

        if (!passValida) {
            valido = false;
            if (vPass !== "") errores++;

            pass.css({
                "outline": "2px solid #DC2626",
                "box-shadow": "0 0 6px #DC2626"
            });

            pass.parent().after(`
                <p class="mensaje-error" 
                style="color:#DC2626;font-size:0.85em;margin-top:4px;">
                    ${mensajePass || "Este campo es obligatorio"}
                </p>
            `);
        } else {
            pass.css({
                "outline": "2px solid #16A34A",
                "box-shadow": "0 0 6px #16A34A"
            });
        }

        if (vacios > 0 && errores === 0) {
            mostrarAlerta(
                "advertencia",
                "Campos vacíos",
                "Por favor completa todos los campos antes de continuar."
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
                    "Inicio exitoso",
                    "Datos validados correctamente."
                );
                // Redirige a base.html
                window.location.href = "/base";
            }


        if (!valido) {
            $("html, body").animate(
                { scrollTop: $(".mensaje-error:first").offset().top - 100 },
                500
            );
        }

    });

    $("input").on("input", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).parent().next(".mensaje-error").remove();
    });

});
