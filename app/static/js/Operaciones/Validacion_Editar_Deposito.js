$(document).ready(function () {
    $("#formDeposito").on("submit", function (e) {
        e.preventDefault();
        let valido = true;
        let vacios = 0;
        let errores = 0;

        // 1. Limpiar estilos e íconos previos
        $("input, select").css("box-shadow", "none").css("outline", "none");
        $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(".mensaje-error").remove();

        $("#formDeposito input, #formDeposito select").each(function () {
            const input = $(this);
            // CORRECCIÓN: Usar || '' para asegurarse de que siempre se tenga una cadena antes de llamar a .trim() y evitar el error "Cannot read properties of null (reading 'trim')"
            const valor = (input.val() || '').trim();
            const icono = input.siblings("i");
            const id = input.attr("id");
            let campoValido = true;
            let mensaje = "";

            if (valor !== "") {
                switch (id) {
                    case "dui":
                        // Validación para DUI (XXXXXXXX-X) o Número de Cuenta (9 a 12 dígitos)
                        campoValido = /^[0-9]{8}-[0-9]$/.test(valor) || /^[0-9]{9,12}$/.test(valor);
                        if (!campoValido) mensaje = "Ingrese un DUI o número de cuenta válido.";
                        break;

                    case "monto":
                        // El monto debe ser un número mayor que 0
                        campoValido = parseFloat(valor) > 0;
                        if (!campoValido) mensaje = "El monto debe ser mayor que 0.";
                        break;
                    
                    // Nota: 'fecha' y 'tipo' han sido eliminados del switch. Su única validación es 'no vacío',
                    // lo cual es manejado en el bloque 'else' a continuación para simplificar la lógica.
                }
            } else {
                // Campo vacío detectado
                campoValido = false;
                vacios++;
                
                // Asignar mensaje específico de campo vacío
                switch(id) {
                    case "dui":
                        mensaje = "Ingrese DUI o número de cuenta.";
                        break;
                    case "monto":
                        mensaje = "Ingrese un monto para el depósito.";
                        break;
                    case "fecha":
                        mensaje = "Seleccione una fecha para el depósito.";
                        break;
                    case "tipo":
                        mensaje = "Seleccione un tipo de depósito.";
                        break;
                    default:
                        break;
                }
            }

            // 2. Aplicar estilos de Error (Rojo) o Éxito (Verde)
            if (!campoValido) {
                valido = false;
                // Si el valor NO está vacío, pero la validación falló (error de formato/monto), se cuenta como error.
                if (valor !== "") errores++; 
                
                // Estilos Rojos
                input.css({
                    "outline": "2px solid #DC2626",
                    "box-shadow": "0 0 6px #DC2626"
                });
                icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");
                
                // Mostrar mensaje de error 
                if (mensaje)
                    input.parent().after(
                        `<p class="mensaje-error" style="color:#DC2626;font-size:0.85em;margin:4px 0 10px 35px;">${mensaje}</p>`
                    );
            } else {
                // Estilos Verdes
                input.css({
                    "outline": "2px solid #16A34A",
                    "box-shadow": "0 0 6px #16A34A"
                });
                icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
            }
        });

        // 3. Mostrar la alerta general según el resultado de la validación
        if (vacios > 0 && errores === 0) {
            mostrarAlerta("advertencia", "Campos vacíos", "Por favor completa todos los campos.");
        } else if (errores > 0) {
            mostrarAlerta("error", "Errores en el formulario", "Algunos datos son inválidos.");
        } else if (valido) {
            mostrarAlerta("exito", "Depósito exitoso", "El depósito fue registrado correctamente.");
            // this.submit(); // Descomenta si quieres que el formulario se envíe al servidor
        }
    });

    // 4. Limpiar estilos al interactuar
    $("#formDeposito input, #formDeposito select").on("input change", function () {
        $(this).css("outline", "none").css("box-shadow", "none");
        $(this).siblings("i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        $(this).parent().next(".mensaje-error").remove();
    });
});