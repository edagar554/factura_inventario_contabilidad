document.addEventListener("DOMContentLoaded", () => {
    // Clave única para la contabilidad del SaaS de abarrotes
    const STORAGE_KEY_CONTA = "contabilidad_saas_abarrotes";

    // Elementos del DOM
    const tablaBody = document.getElementById("tabla-contabilidad-body");
    const statIngresos = document.getElementById("stat-ingresos");
    const statGastos = document.getElementById("stat-gastos");
    const statUtilidad = document.getElementById("stat-utilidad");
    const btnNuevaTransaccion = document.getElementById("btn-nueva-transaccion");

    // Cargar transacciones guardadas o iniciar array vacío
    let transacciones = JSON.parse(localStorage.getItem(STORAGE_KEY_CONTA)) || [];

    // Función principal para renderizar la tabla y calcular estadísticas
    function renderContabilidad() {
        if (!tablaBody) return;
        tablaBody.innerHTML = "";

        let totalIngresos = 0;
        let totalGastos = 0;

        if (transacciones.length === 0) {
            tablaBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 20px; color: #666;">No hay transacciones registradas.</td></tr>`;
        }

        transacciones.forEach((tx, index) => {
            const monto = Number(tx.monto) || 0;
            const esIngreso = tx.tipo === "ingreso";

            if (esIngreso) {
                totalIngresos += monto;
            } else {
                totalGastos += monto;
            }

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${tx.fecha || 'Sin fecha'}</td>
                <td><strong>${tx.descripcion || 'Sin descripción'}</strong></td>
                <td>
                    <span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; background: ${esIngreso ? '#dcfce7; color: #16a34a;' : '#fee2e2; color: #dc2626;'}">
                        ${esIngreso ? 'Ingreso' : 'Egreso'}
                    </span>
                </td>
                <td>${tx.categoria || 'General'}</td>
                <td style="font-weight: bold; color: ${esIngreso ? '#16a34a' : '#dc2626'};">
                    ${esIngreso ? '+' : '-'}$${monto.toLocaleString()}
                </td>
                <td>
                    <button type="button" class="btn-icon btn-eliminar-tx" data-index="${index}" title="Eliminar" style="background:none; border:none; cursor:pointer; font-size:16px;">🗑️</button>
                </td>
            `;
            tablaBody.appendChild(tr);
        });

        // Calcular Utilidad Neta
        const utilidadNeta = totalIngresos - totalGastos;

        // Actualizar tarjetas de resumen superior
        if (statIngresos) statIngresos.textContent = `$${totalIngresos.toLocaleString()}`;
        if (statGastos) statGastos.textContent = `$${totalGastos.toLocaleString()}`;
        if (statUtilidad) {
            statUtilidad.textContent = `$${utilidadNeta.toLocaleString()}`;
            statUtilidad.style.color = utilidadNeta >= 0 ? "#0284c7" : "#dc2626";
        }
    }

    // Botón para agregar nueva transacción (prompt rápido o puedes conectarlo a un modal si lo prefieres)
    if (btnNuevaTransaccion) {
        btnNuevaTransaccion.addEventListener("click", () => {
            const descripcion = prompt("Descripción de la transacción (ej. Venta de mercancía, Pago de servicios):");
            if (!descripcion) return;

            const tipoInput = prompt("Tipo de transacción (escribe 'ingreso' o 'egreso'):", "ingreso");
            if (!tipoInput || (tipoInput.toLowerCase() !== "ingreso" && tipoInput.toLowerCase() !== "egreso")) {
                alert("⚠️ Tipo inválido. Debe ser 'ingreso' o 'egreso'.");
                return;
            }

            const montoInput = prompt("Monto en pesos ($):");
            const monto = parseFloat(montoInput);
            if (isNaN(monto) || monto <= 0) {
                alert("⚠️ Monto inválido.");
                return;
            }

            const categoria = prompt("Categoría (ej. Ventas, Proveedores, Servicios, Varios):", "General");
            
            // Obtener fecha actual en formato YYYY-MM-DD
            const fechaHoy = new Date().toISOString().split('T')[0];

            const nuevaTx = {
                fecha: fechaHoy,
                descripcion: descripcion.trim(),
                tipo: tipoInput.toLowerCase(),
                categoria: categoria ? categoria.trim() : "General",
                monto: monto
            };

            transacciones.push(nuevaTx);
            localStorage.setItem(STORAGE_KEY_CONTA, JSON.stringify(transacciones));
            renderContabilidad();
        });
    }

    // Eliminar transacción de la tabla
    if (tablaBody) {
        tablaBody.addEventListener("click", (e) => {
            if (e.target.classList.contains("btn-eliminar-tx") || e.target.closest(".btn-eliminar-tx")) {
                const btn = e.target.classList.contains("btn-eliminar-tx") ? e.target : e.target.closest(".btn-eliminar-tx");
                const index = btn.getAttribute("data-index");
                if (confirm("¿Estás seguro de eliminar esta transacción del registro contable?")) {
                    transacciones.splice(index, 1);
                    localStorage.setItem(STORAGE_KEY_CONTA, JSON.stringify(transacciones));
                    renderContabilidad();
                }
            }
        });
    }

    // Render inicial al cargar la página
    renderContabilidad();
});