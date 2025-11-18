document.addEventListener("DOMContentLoaded", function () {

    function filtrarTabla() {
        let input = document.getElementById("busquedaUsuarios").value.toLowerCase();
        let filas = document.querySelectorAll("table tbody tr");

        let dep = 0, ret = 0, trans = 0, pres = 0;
        let total = 0;


        filas.forEach(fila => {

            let numeroCuenta = fila.children[2].textContent.toLowerCase(); 
            let tipo = fila.children[3].textContent.toLowerCase(); 

            // ✔ Mostrar si coincide número de cuenta O tipo de transacción
            if (numeroCuenta.includes(input) || tipo.includes(input)) {
                fila.style.display = "";

                if (tipo.includes("deposito") || tipo.includes("depósito")) dep++;
                if (tipo.includes("retiro")) ret++;
                if (tipo.includes("transferencia")) trans++;
                if (tipo.includes("prestamo") || tipo.includes("préstamo")) pres++;
                total++;

            } else {
                fila.style.display = "none";
            }
        });

        document.getElementById("totalDepositos").textContent = dep;
        document.getElementById("totalRetiros").textContent = ret;
        document.getElementById("totalTransferencias").textContent = trans;
        document.getElementById("totalPrestamos").textContent = pres;
    }

    // Buscar mientras escribe
    document.getElementById("busquedaUsuarios").addEventListener("keyup", filtrarTabla);

    // Lupa como botón
    document.getElementById("btnBuscar").addEventListener("click", function () {
        filtrarTabla();
        document.getElementById("busquedaUsuarios").value = "";
    });

});
