/* ============================================================
   VALIDACIÓN BOOTSTRAP + SOMBREADO POR CAMPOS VACÍOS
   ============================================================ */
(() => {
    'use strict';

    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', (e) => {

            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }

            form.classList.add('was-validated');

            // Validación personalizada
            validarCampos(form, e);

        }, false);
    });
})();

/* ============================================================
   VALIDACIÓN PERSONALIZADA (COLORES) + ALERTAS
   ============================================================ */
function validarCampos(form, e) {

    let vacios = 0;
    let correctos = 0;

    const campos = form.querySelectorAll("input, select");

    campos.forEach(campo => {
        campo.style.boxShadow = "none";

        if (campo.hasAttribute("required") && campo.value.trim() === "") {
            campo.style.boxShadow = "0 0 6px red";
            vacios++;
        } else {
            campo.style.boxShadow = "0 0 6px green";
            correctos++;
        }
    });

    // Si hay campos vacíos → cancelar envío
    if (vacios > 0) {
        e.preventDefault();
        mostrarAlerta(
            "error",
            "Campos vacíos",
            `Tienes ${vacios} campos sin completar.`
        );
        return false;
    }

    // Si todo bien
    if (correctos > 0) {
        mostrarAlerta(
            "exito",
            "Validación correcta",
            "Todos los datos fueron validados correctamente."
        );
    }

    return true;
}



/* ============================================================
   BUSCADOR EN TABLA DE CUENTAS (LISTAR)
   ============================================================ */

window.initTablaCuentas = function () {

    const tbl = document.getElementById('tablaCuentas');
    if (!tbl) return;

    const rows = Array.from(tbl.querySelectorAll('tbody tr'));
    const inputBuscar = document.getElementById('busquedaCuentas');

    const filtrar = () => {
        const term = (inputBuscar?.value || "").toLowerCase();

        rows.forEach(tr => {
            const texto = tr.innerText.toLowerCase();

            tr.style.display = texto.includes(term) ? "" : "none";
        });
    };

    if (inputBuscar)
        inputBuscar.addEventListener("input", filtrar);

    filtrar();
};



/* ============================================================
   ACCIÓN CAMBIAR ESTADO (SI SE USA)
   ============================================================ */

document.addEventListener("click", async (e) => {

    const btn = e.target.closest(".toggle-estado");
    if (!btn) return;

    const cuentaId = btn.dataset.id;

    try {
        const res = await fetch(`/cambiar_estado_cuenta/${cuentaId}`, {
            method: "POST"
        });

        const data = await res.json();

        if (data.success) {

            const fila = btn.closest("tr");
            const badge = fila.querySelector(".badge");

            // Actualizar texto
            badge.textContent = data.nuevo_estado;

            // Colores
            badge.classList.remove("bg-success", "bg-secondary", "bg-danger");

            if (data.nuevo_estado === "Activa") {
                badge.classList.add("bg-success");
            } else {
                badge.classList.add("bg-secondary");
            }

            mostrarAlerta("exito", "Estado actualizado", `La cuenta ahora está: ${data.nuevo_estado}`);
        }

    } catch (error) {
        console.error(error);
        mostrarAlerta("error", "Error", "No se pudo cambiar el estado.");
    }
});
