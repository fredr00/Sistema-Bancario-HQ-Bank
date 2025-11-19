# **Sistema Bancario HQ Bank (Flask + MySQL + JS)**

## **Descripción General del Proyecto**

**HQ Bank** es un sistema bancario desarrollado con **Flask (Python)**, **MySQL**, **SQLAlchemy**, **Jinja2**, **Bootstrap**, y **JavaScript**.
Está diseñado para simular las funciones principales de un banco moderno, incorporando:

* Gestión de usuarios
* Registro de clientes
* Administración de cuentas bancarias
* Transacciones financieras
* Historial detallado
* Tablas administrativas
* Seguridad y control de estados

El sistema implementa una arquitectura modular pensada para escalar y mantener la separación entre Frontend, Backend y Base de Datos.

---

# Vista Principal (Base Template)

La plantilla `base.html` funciona como **layout global**. Contiene:

* Barra de navegación
* Búsqueda
* Acceso a módulos principales
* Botones de autenticación
* Estructura adaptable a cada vista

> ![alt text](/app/static/img/Inicio.png)

Esta vista es el punto de acceso para todas las funcionalidades.

---

# **Arquitectura del Proyecto**

## **1. MVC Expandido (Modelo–Vista–Controlador + Lógica de Negocios)**

El sistema está inspirado en MVC, extendido a una arquitectura más limpia:

1. Modelos (Models)
    Representan entidades de BD: Usuario, Cliente, Cuenta, Transacción.

2. Controladores (Views/Blueprints)
    Manejan rutas, validaciones, respuestas JSON/HTML.

3. Vistas (Templates Jinja2)
   Interfaz gráfica del usuario.

4. Lógica de Negocio (JS + Controladores)
    Validaciones, búsquedas, filtros, manejo de arrays, estados.

5. Base de Datos (MySQL)
    Persistencia y relaciones entre entidades.


### Decisión de diseño

Se optó por separar módulos para:

* Facilitar mantenimiento
* Escalar funcionalidades
* Evitar código duplicado
* Hacer posible integrar REST APIs en el futuro

---

## **2. Blueprints por Módulo**

Los módulos están organizados de manera independiente:

* `clientes`
* `cuentas`
* `transacciones`
* `usuarios`
* `historial`

Esto permite:

* Rutas limpias
* Archivos más pequeños
* Reutilización de lógica
* Control de accesos por rol

---

## **3. JavaScript estructurado (arrays como capa de negocio)**

El proyecto utiliza JS **no solo para la UI**, sino como una **capa de lógica de negocios del lado del cliente**.

Ejemplo:
El módulo `usuarios.js` construye un **array del estado actual** de los usuarios y aplica:

* Filtros
* Normalización
* Conteo de coincidencias
* Control de estados
* Pago interactivo en tablas sin recargar

### Decisión de diseño

El array ahora actúa como:

```js
// static/js/usuarios.js
document.addEventListener("DOMContentLoaded", () => {
    const inputBusqueda = document.getElementById("busquedaUsuarios");
    if (!inputBusqueda) {
        console.error("usuarios.js -> No se encontró el input #busquedaUsuarios en el DOM.");
        return;
    }

    // Intenta seleccionar el tbody por id si existe; si no, busca el primer tbody
    let tbody = document.getElementById("tabla-usuarios-body");
    if (!tbody) {
        tbody = document.querySelector("table tbody");
    }
    if (!tbody) {
        console.error("usuarios.js -> No se encontró <tbody> en la página.");
        return;
    }

    // Selecciona todas las filas (solo las que están visibles al inicio)
    const filasHTML = Array.from(tbody.querySelectorAll("tr"));
    if (filasHTML.length === 0) {
        console.warn("usuarios.js -> No hay filas en la tabla (filasHTML.length === 0).");
    }

    // Normalizar texto: quitar tildes y pasar a lower case
    function normalize(str) {
        return str
            .toString()
            .normalize("NFD")           
            .replace(/[\u0300-\u036f]/g, "") 
            .toLowerCase()
            .trim();
    }

    // Construir array de usuarios desde las filas actuales
    const usuarios = filasHTML.map(fila => {
        // Combinar texto de celdas (evita incluir botones/inputs)
        const celdas = Array.from(fila.querySelectorAll("td, th"));
        const texto = celdas.map(td => td.innerText || td.textContent || "").join(" ");
        return {
            fila: fila,
            textoNormalizado: normalize(texto)
        };
    });

    console.log("usuarios.js -> Filas detectadas:", usuarios.length);
    if (usuarios.length > 0) {
        console.log("usuarios.js -> Primer registro (texto):", usuarios[0].textoNormalizado.slice(0, 120));
    }

    // Filtrado
    inputBusqueda.addEventListener("input", function () {
        const filtro = normalize(this.value);

        // Debug: mostrar filtro y número de coincidencias previstas
        console.log("usuarios.js -> Filtrando por:", filtro);

        let contadorVisibles = 0;
        usuarios.forEach(u => {
            const match = filtro === "" ? true : u.textoNormalizado.includes(filtro);
            u.fila.style.display = match ? "" : "none";
            if (match) contadorVisibles++;
        });

        console.log(`usuarios.js -> Filas visibles: ${contadorVisibles} / ${usuarios.length}`);
    });
});


function mostrarAlertaConfirmacion(titulo, mensaje, callbackConfirmar) {
    const $contenedor = $('#contenedor-alertas');

    const $alerta = $('<div>').addClass('alerta alerta_warning');

    const $icono = $('<i>').addClass('bi bi-exclamation-circle');

    const $contenido = $('<div>').addClass('contenido');
    const $titulo = $('<h4>').text(titulo);
    const $mensaje = $('<p>').text(mensaje);

    // BOTONES
    const $botones = $('<div>').css({
        marginTop: '10px',
        display: 'flex',
        gap: '10px'
    });

    const $btnConfirmar = $('<button>')
        .text('Sí, desactivar')
        .css({ background: '#16A34A', color: '#fff' })
        .click(() => {
            $alerta.remove();
            callbackConfirmar();
        });

    const $btnCancelar = $('<button>')
        .text('Cancelar')
        .css({ background: '#374151', color: '#fff' })
        .click(() => {
            $alerta.remove();
        });

    $botones.append($btnConfirmar, $btnCancelar);

    $contenido.append($titulo, $mensaje, $botones);
    $alerta.append($icono, $contenido);
    $contenedor.append($alerta);
}


document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".confirmar-desactivar");

    botones.forEach(boton => {
        boton.addEventListener("click", function () {

            const form = this.closest("form");

            mostrarAlertaConfirmacion(
                "Confirmar acción",
                "¿Está seguro que desea desactivar este usuario?",
                () => form.submit()
            );
        });
    });
});

```

Esto facilita:

* Paginación
* Búsqueda inteligente
* Ordenamiento
* Funciones complejas sin recargar la página

---

# **Módulos del Sistema**

A continuación se describen uno a uno:

---

# **1. Módulo Clientes**

![alt text](/app/static/img/Registro_cliente.png)

El módulo permite:

* Registrar un cliente mediante **DUI**
* Validar que no exista duplicado
* Registrar fecha de apertura automática
* Aceptar términos y condiciones (campo booleano obligatorio)
* Control de estados: activo / inactivo / suspendido

### Justificación

El DUI funciona como clave funcional nacional, por lo que es un buen identificador para evitar múltiples registros.

---

# **2. Módulo Lista de Cuentas**

![alt text](/app/static/img/Tabla_cuentas.png)

Aquí el **administrador** visualiza:

* Todas las cuentas creadas
* Estado
* Tipo
* Moneda
* Balance actual

### Justificación

Los administradores necesitan control total para detectar anomalías, revisar saldos o intervenir cuentas.

---

# **3. Registrar Cuenta**

![alt text](/app/static/img/Registro_cuentas.png)

El administrador puede registrar:

* Tipo (Ahorros, Corriente, Premium…)
* Moneda (USD, EUR, etc.)
* Estado (Activo, Bloqueado, Cerrado)
* Saldo inicial

 Incluye validación, conversión y control de duplicados.

---

# **4. Transacciones**

![alt text](/app/static/img/Transccion.png)

Este módulo permite:

* **Retiros**
* **Depósitos**
* **Transferencias**
* **Préstamos**

Para transferencias, el sistema solicita:

* Número de cuenta beneficiaria
* Validación cruzada
* Verificación de saldo suficiente

---

# **5. Historial de Transacciones**

![alt text](/app/static/img/Historial.png)

El usuario puede ver:

* Tipo de transacción
* Fecha y hora exacta
* Monto
* Cuenta origen/destino
* Saldo antes / después

Justificación:
La transparencia bancaria exige registros completos y detallados.

---

# **6. Tabla Clientes (Administrador)**

![alt text](/app/static/img/listas_clientes.png)

Funciones:

* Ver todos los clientes
* Editar en caso necesario
* Filtrar / buscar
* Cambiar estado

---

# **7. Tabla Usuarios (Administrador)**

![alt text](/app/static/img/user.png)

Incluye:

* Edición
* Cambio de estado activo/inactivo
* Confirmaciones por alerta personalizada
* Busqueda optimizada con arrays

---

# **Base de Datos**

Relaciones principales:

* **Usuario** (rol: admin/cliente)
* **Cliente** (1 usuario → 1 cliente)
* **Cuenta Bancaria** (1 cliente → N cuentas)
* **Transacciones** (1 cuenta → N transacciones)

 Se usaron claves foráneas y ON UPDATE / ON DELETE controlados.

---

# **Tecnologías Utilizadas**

* **Python 3**
* **Flask**
* **SQLAlchemy**
* **MySQL**
* **Bootstrap 5**
* **JavaScript** (módulos organizados)
* **Jinja2**
* **HTML + CSS**

---

# **Decisiones de Diseño y Justificación General**

### Plantilla base reutilizable

Para evitar duplicar la navegación y estilos.

### Blueprints

Para separar lógicamente los módulos y permitir escalabilidad.

### Arrays con lógica empresarial

Para mantener consistencia, búsquedas robustas y menor carga en el servidor.

### Alertas personalizadas

Mejor experiencia de usuario y coherencia visual.

### Control de estado

Cuentas y usuarios pueden activarse/desactivarse → requisito típico de sistemas financieros.

### Seguridad básica integrada

* Hash de contraseñas
* Validación por backend y frontend
* Evita ataques por manipulación de formularios

---

# **Instalación (para README)**

```bash
git clone <repositorio>

cd proyecto
pip install -r requirements.txt

python run.py
```

---