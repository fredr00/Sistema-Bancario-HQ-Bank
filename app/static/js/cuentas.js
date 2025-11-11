// Validación Bootstrap + filtros de tabla (listar) + simulación submit
document.addEventListener('DOMContentLoaded', () => {
  // ===== Validación de formularios =====
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', e => {
      if (!form.checkValidity()) {
        e.preventDefault(); e.stopPropagation();
      } else {
        // Simulación: aquí harías fetch POST a tu API/Flask
        e.preventDefault();
        alert('✅ Datos validados. Integra aquí tu POST a la API/BD.');
      }
      form.classList.add('was-validated');
    }, false);
  });

  // ===== Filtros (solo en listar) =====
  const inputBusqueda = document.getElementById('busqueda');
  const filtroTipo    = document.getElementById('filtroTipo');
  const filtroEstado  = document.getElementById('filtroEstado');
  const tbody         = document.getElementById('tablaCuentas');

  function normaliza(s){ return (s || '').toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, ''); }

  function aplicaFiltros() {
    if (!tbody) return;
    const q = normaliza(inputBusqueda?.value || '');
    const tipo = filtroTipo?.value || '';
    const est  = filtroEstado?.value || '';

    Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
      const cliente = normaliza(tr.querySelector('.cliente')?.textContent);
      const numero  = normaliza(tr.querySelector('.numero')?.textContent);
      const tipoTd  = tr.querySelector('.tipo')?.textContent.trim();
      const estTd   = tr.querySelector('.estado')?.textContent.trim();

      const coincideTexto = (!q || cliente.includes(q) || numero.includes(q));
      const coincideTipo  = (!tipo || tipoTd === tipo);
      const coincideEst   = (!est || estTd === est);

      tr.style.display = (coincideTexto && coincideTipo && coincideEst) ? '' : 'none';
    });
  }

  inputBusqueda?.addEventListener('input', aplicaFiltros);
  filtroTipo?.addEventListener('change', aplicaFiltros);
  filtroEstado?.addEventListener('change', aplicaFiltros);
});
