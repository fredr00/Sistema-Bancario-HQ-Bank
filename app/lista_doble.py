# lista_doble.py
class Nodo:
    def __init__(self, data):
        self.data = data  # aquí va la transacción
        self.next = None
        self.prev = None


class ListaDoble:
    def __init__(self):
        self.head = None
        self.tail = None

    def agregar(self, data):
        nuevo = Nodo(data)

        if not self.head:
            self.head = self.tail = nuevo
        else:
            self.tail.next = nuevo
            nuevo.prev = self.tail
            self.tail = nuevo

    def recorrer(self):
        """Devuelve cada transacción de la lista en orden."""
        actual = self.head
        while actual:
            yield actual.data
            actual = actual.next

    def buscar(self, texto):
        texto = texto.lower()
        actual = self.head
        resultados = []

        while actual:
            t = actual.data

            if (
                texto in str(t.Numero_Cuenta).lower()
                or texto in t.Tipo_Transaccion.lower()
            ):
                resultados.append(t)

            actual = actual.next

        return resultados

    def obtener_todos(self):
        actual = self.head
        elementos = []
        while actual:
            elementos.append(actual.data)
            actual = actual.next
        return elementos


if __name__ == "__main__":
    from datetime import datetime

    # Crear la lista
    lista = ListaDoble()

    # Crear transacciones de prueba (simulando tu modelo real)
    class FakeTransaccion:
        def __init__(self, num, tipo, monto):
            self.Numero_Cuenta = num
            self.Tipo_Transaccion = tipo
            self.Monto = monto
            self.Fecha = datetime.now()

        def __repr__(self):
            return f"{self.Numero_Cuenta} - {self.Tipo_Transaccion} - ${self.Monto}"

    t1 = FakeTransaccion("12345678", "Deposito", 50)
    t2 = FakeTransaccion("87654321", "Retiro", 25)
    t3 = FakeTransaccion("12345678", "Transferencia", 100)

    lista.agregar(t1)
    lista.agregar(t2)
    lista.agregar(t3)

