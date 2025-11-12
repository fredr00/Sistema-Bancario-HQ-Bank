// Validación Bootstrap + feedback simple (UI)
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', e => {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();

// Búsqueda y filtros en la tabla (client-side)
window.initTablaCuentas = function(){
  const tbl = document.getElementById('tablaCuentas');
  if(!tbl) return;

  const rows = Array.from(tbl.querySelectorAll('tbody tr'));
  const q = document.getElementById('buscar');
  const fTipo = document.getElementById('filtroTipo');
  const fEstado = document.getElementById('filtroEstado');

  const aplica = () => {
    const term = (q?.value || '').toLowerCase();
    const tipo = fTipo?.value || '';
    const estado = fEstado?.value || '';

    rows.forEach(tr=>{
      const tds = tr.querySelectorAll('td,th');
      const texto = (tds[1]?.innerText + tds[3]?.innerText + tds[9]?.innerText).toLowerCase();
      const tipoTd = tr.querySelector('td:nth-child(9)')?.innerText || ''; // si tuvieras columna tipo
      const estadoTd = tr.querySelector('td:nth-child(11)')?.innerText || '';

      const matchTexto = !term || texto.includes(term);
      const matchTipo = !tipo || tipoTd === tipo;
      const matchEstado = !estado || estadoTd.trim() === estado;

      tr.style.display = (matchTexto && matchTipo && matchEstado) ? '' : 'none';
    });
  };

  [q, fTipo, fEstado].forEach(el => el && el.addEventListener('input', aplica));
  aplica();
};
