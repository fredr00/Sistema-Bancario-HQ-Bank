// ===== LISTA DOBLEMENTE ENLAZADA DEL HISTORIAL =====
class Nodo {
    constructor(texto, resultados) {
        this.data = { texto, resultados };
        this.next = null;
        this.prev = null;
    }
}

class HistorialBusquedas {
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
        if (this.actual && this.actual.prev) {
            this.actual = this.actual.prev;
        }
        return this.actual.data;
    }

    siguiente() {
        if (this.actual && this.actual.next) {
            this.actual = this.actual.next;
        }
        return this.actual.data;
    }

    tieneAnterior() {
        return this.actual && this.actual.prev;
    }

    tieneSiguiente() {
        return this.actual && this.actual.next;
    }
}

const historialBusquedas = new HistorialBusquedas();
