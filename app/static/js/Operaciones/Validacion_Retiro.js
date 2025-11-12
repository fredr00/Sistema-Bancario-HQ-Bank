$(document).ready(function () {
  $("#formRetiro").on("submit", function (e) {
    e.preventDefault();

    let valido = true;
    let vacios = 0;
    let errores = 0;

    $("input, select").css("box-shadow", "none").css("outline", "none");
    $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
    $(".mensaje-error").remove();

    $("#formRetiro input, #formRetiro select").each(function () {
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
          case "cuenta":
            // ✅ Solo valida número de cuenta (8 a 12 dígitos)
            campoValido = /^[0-9]{8,12}$/.test(valor);
            if (!campoValido) mensaje = "El número de cuenta debe tener entre 8 y 12 dígitos.";
            break;

          case "montoRetiro":
            campoValido = parseFloat(valor) > 0;
            if (!campoValido) mensaje = "El monto debe ser un número positivo.";
            break;

          case "fechaRetiro":
            campoValido = valor !== "";
            if (!campoValido) mensaje = "Debe ingresar una fecha válida.";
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

  // Tooltip flotante solo para número de cuenta
  $("#cuenta").on("focus", function () {
    const tooltip = $('<div class="tooltip-mensaje">Formato: Solo números (8 a 12 dígitos)</div>');
    $(this).parent().append(tooltip);
    tooltip.fadeIn(200);
  }).on("blur", function () {
    $(this).siblings(".tooltip-mensaje").fadeOut(200, function () { $(this).remove(); });
  });
});
