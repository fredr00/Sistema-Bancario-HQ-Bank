/* ===== VALIDACIÓN BOOTSTRAP PARA FORMULARIOS =====
   Aplica a cualquier <form> con class="needs-validation"
   o con id="formRegistro" / "formEditar"
*/
(function () {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation, #formRegistro, #formEditar');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();

/* ===== FILTRO/BÚSQUEDA EN LISTADO =====
   Requiere:
   - una tabla <tbody id="tablaCuentas"> ... </tbody>
   - un input de búsqueda <input id="busqueda">
   - (opcional) <select id="filtroTipo"> y <select id="filtroEstado">
*/
(function () {
  const tbody = document.getElementById('tablaCuentas');
  if (!tbody) return; // no estamos en la vista de listado

  const rows = () => Array.from(tbody.querySelectorAll('tr'));
  const q = document.getElementById('busqueda');
  const fTipo = document.getElementById('filtroTipo');
  const fEstado = document.getElementById('filtroEstado');

  function normaliza(txt) {
    return (txt || '').toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  }

  function aplicaFiltros() {
    const term = normaliza(q ? q.value : '');
    const tipo = fTipo ? fTipo.value : '';
    const estado = fEstado ? fEstado.value : '';

    rows().forEach(tr => {
      const txt = normaliza(tr.innerText);
      const tipoCell = tr.querySelector('.tipo')?.innerText?.trim() || '';
      const estadoCell = tr.querySelector('.estado')?.innerText?.trim() || '';

      const pasaTexto = term === '' || txt.includes(term);
      const pasaTipo = !tipo || tipoCell === tipo;
      const pasaEstado = !estado || estadoCell.includes(estado);

      tr.style.display = (pasaTexto && pasaTipo && pasaEstado) ? '' : 'none';
    });
  }

  if (q) q.addEventListener('input', aplicaFiltros);
  if (fTipo) fTipo.addEventListener('change', aplicaFiltros);
  if (fEstado) fEstado.addEventListener('change', aplicaFiltros);
})();
