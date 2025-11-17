$(document).ready(function () {
  $("#formRetiro").on("submit", function (e) {
    e.preventDefault();

    let valido = true;
    let vacios = 0;
    let errores = 0;

    // Limpiar estilos e íconos previos
    $("input, select").css("box-shadow", "none").css("outline", "none");
    $(".input-icon i").removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
    $(".mensaje-error").remove();

    const operacionSeleccionada = $("#operaciones").val();

    // Validar cada campo
    $("#formRetiro input, #formRetiro select").each(function () {
      const campo = $(this);
      const valor = campo.val() === null ? "" : String(campo.val()).trim();
      const icono = campo.siblings("i");
      const id = campo.attr("id");
      let campoValido = true;
      let mensaje = "";

      if (id === "beneficiario" && operacionSeleccionada !== "Transferencia") {
        campo.css({ "outline": "none", "box-shadow": "none" });
        icono.removeClass("bi-exclamation-circle bi-check2-circle").css("color", "");
        return;
      }

      if (valor === "") {
        campoValido = false;
        vacios++;
      } else {
        switch (id) {
          case "cuenta":
            campoValido = /^[0-9]{7,12}$/.test(valor);
            if (!campoValido) mensaje = "El número de cuenta debe tener entre 8 y 12 dígitos.";
            break;

          case "beneficiario":
            campoValido = /^[0-9]{7,12}$/.test(valor);
            if (!campoValido) mensaje = "El número de cuenta del beneficiario debe tener entre 8 y 12 dígitos.";
            break;

          case "montoRetiro":
            campoValido = parseFloat(valor) > 0;
            if (!campoValido) mensaje = "El monto debe ser un número positivo.";
            break;

          
        }
      }

      if (!campoValido) {
        valido = false;
        if (valor !== "") errores++;

        campo.css({
          "outline": "2px solid #DC2626",
          "box-shadow": "0 0 6px #DC2626"
        });
        icono.removeClass().addClass("bi bi-exclamation-circle").css("color", "#DC2626");

        const msg = $(`<div class="mensaje-error" style="color:#DC2626;font-size:0.8em;margin-top:4px;margin-left:35px;">${mensaje || "Campo obligatorio"}</div>`);
        campo.parent().after(msg);
      } else {
        campo.css({
          "outline": "2px solid #16A34A",
          "box-shadow": "0 0 6px #16A34A"
        });
        icono.removeClass().addClass("bi bi-check2-circle").css("color", "#16A34A");
      }
    });

    // Si todo es válido, enviar datos al backend
    if (valido && vacios === 0 && errores === 0) {
      const datos = {
        cuenta: $("#cuenta").val(),
        
        operaciones: $("#operaciones").val(),
        montoRetiro: $("#montoRetiro").val(),
        beneficiario: $("#beneficiario").val() || null
      };

      fetch("/guardar_transaccion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
      })
      .then(res => res.json())
      .then(respuesta => {
        if (respuesta.status === "ok") {
          mostrarAlerta("exito", "Registro exitoso", "La transacción se guardó correctamente.");
          $("#formRetiro")[0].reset(); // limpiar formulario
        } else {
          mostrarAlerta("error", "Error al guardar", respuesta.mensaje);
        }
      })
      .catch(err => {
        mostrarAlerta("error", "Error en la comunicación", err);
      });
    } else if (vacios > 0 && errores === 0) {
      mostrarAlerta("advertencia", "Campos vacíos", "Por favor completa todos los campos.");
    } else if (errores > 0) {
      mostrarAlerta("error", "Errores en el formulario", "Algunos datos no cumplen con el formato requerido.");
    }
  });

  // Tooltip del campo cuenta
  $("#cuenta").on("focus", function () {
    const tooltip = $('<div class="tooltip-mensaje">Formato: Solo números (8 a 12 dígitos)</div>');
    $(this).parent().append(tooltip);
    tooltip.fadeIn(200);
  }).on("blur", function () {
    $(this).siblings(".tooltip-mensaje").fadeOut(200, function () { $(this).remove(); });
  });

  // Mostrar/Ocultar campo de beneficiario
  const selectElement = document.getElementById("operaciones");
  const inputBeneficiario = document.getElementById("beneficiario");
  const contenedorBeneficiario = inputBeneficiario.closest(".input-icon");

  contenedorBeneficiario.style.display = "none";
  contenedorBeneficiario.style.transition = "all 0.3s ease";

  selectElement.addEventListener("change", function () {
    if (this.value === "Transferencia") {
      contenedorBeneficiario.style.display = "flex";
      setTimeout(() => (contenedorBeneficiario.style.opacity = "1"), 50);
    } else {
      contenedorBeneficiario.style.opacity = "0";
      setTimeout(() => (contenedorBeneficiario.style.display = "none"), 300);
    }
  });
});
