document.addEventListener("DOMContentLoaded", function () {

    const $input = document.getElementById("busquedaUsuarios");
    const $tbody = document.getElementById("tablaResultados");
    const $btnAnterior = document.getElementById("btnAnterior");
    const $btnSiguiente = document.getElementById("btnSiguiente");

   
    // LISTA DOBLEMENTE ENLAZADA
    
    class Nodo {
        constructor(texto, resultados) {
            this.texto = texto;
            this.resultados = resultados;
            this.next = null;
            this.prev = null;
        }
    }

    class Historial {
        constructor() {
            this.actual = null;
        }

        agregar(texto, resultados) {
            const nuevo = new Nodo(texto, resultados);
            if (this.actual) {
                this.actual.next = nuevo;
                nuevo.prev = this.actual;
            }
            this.actual = nuevo;
        }

        anterior() {
            if (this.actual?.prev) {
                this.actual = this.actual.prev;
            }
            return this.actual;
        }

        siguiente() {
            if (this.actual?.next) {
                this.actual = this.actual.next;
            }
            return this.actual;
        }

        tieneAnterior() {
            return !!this.actual?.prev;
        }

        tieneSiguiente() {
            return !!this.actual?.next;
        }
    }

    const historial = new Historial();

    // GUARDAR DATOS ORIGINALES
 
    const datosOriginales = Array.from(document.querySelectorAll("tbody tr")).map(fila => {
        const c = fila.children;
        return {
            Id_Transaccion: c[0].innerText.trim(),
            Id_Cuenta: c[1].innerText.trim(),
            Numero_Cuenta: c[2].innerText.trim(),
            Tipo_Transaccion: c[3].innerText.trim(),
            Monto: c[4].innerText.trim(),
            Cuenta_Beneficiaria: c[5].innerText.trim(),
            Fecha: c[6].innerText.trim()
        };
    });

    // Mostrar tabla
    function render(data) {
        $tbody.innerHTML = "";
        data.forEach(t => {
            $tbody.innerHTML += `
                <tr>
                    <td>${t.Id_Transaccion}</td>
                    <td>${t.Id_Cuenta}</td>
                    <td>${t.Numero_Cuenta}</td>
                    <td>${t.Tipo_Transaccion}</td>
                    <td>${t.Monto}</td>
                    <td>${t.Cuenta_Beneficiaria}</td>
                    <td>${t.Fecha}</td>
                </tr>
            `;
        });

        actualizarBotones();
    }

    // Buscar
    function buscar(texto) {
        texto = texto.toLowerCase();
        return datosOriginales.filter(t =>
            t.Id_Transaccion.toLowerCase().includes(texto) ||
            t.Numero_Cuenta.toLowerCase().includes(texto) ||
            t.Tipo_Transaccion.toLowerCase().includes(texto)
        );
    }

    
    // EVENTO INPUT (BUSCAR Y GUARDAR)
  
    let timer = null;

    $input.addEventListener("input", function () {
        clearTimeout(timer);

        const txt = this.value.trim();
        const res = txt === "" ? datosOriginales : buscar(txt);

        render(res);

        timer = setTimeout(() => {
            historial.agregar(txt, res);
            actualizarBotones();
        }, 150);
    });

   
    // NAVEGACIÓN DEL HISTORIAL
 
    function actualizarBotones() {
        $btnAnterior.disabled = !historial.tieneAnterior();
        $btnSiguiente.disabled = !historial.tieneSiguiente();
    }

    $btnAnterior.addEventListener("click", () => {
        const nodo = historial.anterior();
        if (!nodo) return;
        $input.value = nodo.texto;
        render(nodo.resultados);
    });

    $btnSiguiente.addEventListener("click", () => {
        const nodo = historial.siguiente();
        if (!nodo) return;
        $input.value = nodo.texto;
        render(nodo.resultados);
    });

    // Inicial
    historial.agregar("", datosOriginales);
    actualizarBotones();
});
// BOTÓN (la lupa) — Guardar búsqueda SOLO al confirmar
btnBuscar.addEventListener("click", () => {
    const texto = inputBusqueda.value.trim();

    if (texto === "") return; 

    filtrarTabla(texto);      
    guardarEnHistorial(texto); 
});
inputBusqueda.addEventListener("input", () => {
    // SOLO muestra filtrado, NO guarda
    filtrarTabla(inputBusqueda.value);
});
