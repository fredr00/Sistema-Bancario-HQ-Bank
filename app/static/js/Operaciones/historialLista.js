// =============================
// LISTA DOBLEMENTE ENLAZADA
// =============================

// Nodo de la lista
class NodoHistorial {
    constructor(data) {
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

// Lista doblemente enlazada
class ListaHistorial {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    // Insertar al final
    insertar(data) {
        const nuevo = new NodoHistorial(data);

        if (!this.head) {
            this.head = nuevo;
            this.tail = nuevo;
            return;
        }

        this.tail.next = nuevo;
        nuevo.prev = this.tail;
        this.tail = nuevo;
    }

    // Buscar coincidencia en cualquier campo (full JSON search)
    buscar(criterio) {
        let actual = this.head;
        const resultados = [];

        criterio = criterio.toLowerCase();

        while (actual) {
            const registro = JSON.stringify(actual.data).toLowerCase();
            if (registro.includes(criterio)) {
                resultados.push(actual.data);
            }
            actual = actual.next;
        }

        return resultados;
    }

    // Obtener todos
    obtenerTodo() {
        let actual = this.head;
        const lista = [];

        while (actual) {
            lista.push(actual.data);
            actual = actual.next;
        }

        return lista;
    }
}

// Instancia global que usa el sistema
const listaHistorial = new ListaHistorial();
