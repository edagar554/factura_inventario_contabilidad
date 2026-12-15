document.addEventListener("DOMContentLoaded", function () {
    // Referencias a elementos del DOM
    const btnNuevoProducto = document.getElementById("btn-nuevo-producto");
    const modalProducto = document.getElementById("modal-producto");
    const btnCancelarModal = document.getElementById("btn-cancelar-modal");
    const formProducto = document.getElementById("form-producto");
    const inputBuscar = document.getElementById("buscar-producto");
    const selectFiltro = document.getElementById("filtrar-categoria");
    const tablaBody = document.getElementById("tabla-inventario-body");

    // Estadísticas
    const statTotalProd = document.getElementById("stat-total-prod");
    const statBajoStock = document.getElementById("stat-bajo-stock");
    const statValorTotal = document.getElementById("stat-valor-total");

    // Clave de almacenamiento local exclusiva para la Tienda de Abarrotes
    const STORAGE_KEY = "productosInventarioA";

    // Cargar inventario inicial
    let productos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    // Abrir Modal
    if (btnNuevoProducto && modalProducto) {
        btnNuevoProducto.addEventListener("click", () => {
            formProducto.reset();
            // Generar código de barras automático provisional
            const codigoAuto = "ABAR-" + Math.floor(1000 + Math.random() * 9000);
            const inputCodigo = document.getElementById("prod-codigo-barras");
            if (inputCodigo) inputCodigo.value = codigoAuto;
            
            if (typeof modalProducto.showModal === "function") {
                modalProducto.showModal();
            } else {
                modalProducto.style.display = "block";
            }
        });
    }

    // Cerrar Modal
    if (btnCancelarModal && modalProducto) {
        btnCancelarModal.addEventListener("click", () => {
            modalProducto.close();
        });
    }

    // Guardar Producto
    if (formProducto) {
        formProducto.addEventListener("submit", (e) => {
            e.preventDefault();

            const codigo = document.getElementById("prod-codigo-barras").value.trim();
            const nombre = document.getElementById("prod-nombre").value.trim();
            const precio = parseFloat(document.getElementById("prod-precio").value) || 0;
            const stock = parseInt(document.getElementById("prod-stock").value) || 0;
            const categoria = "General"; // Categoría por defecto para abarrotes

            const nuevoProd = {
                id: Date.now(),
                codigo,
                nombre,
                categoria,
                precioCompra: precio * 0.7, // Estimado de compra a 70% del valor de venta
                precio,
                stock
            };

            productos.push(nuevoProd);
            guardarYActualizar();

            modalProducto.close();
            formProducto.reset();
        });
    }

    // Guardar en LocalStorage y refrescar vista
    function guardarYActualizar() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
        renderizarTabla(productos);
        actualizarEstadisticas();
    }

    // Renderizar Tabla
    function renderizarTabla(lista) {
        if (!tablaBody) return;
        tablaBody.innerHTML = "";

        if (lista.length === 0) {
            tablaBody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b; padding: 2rem;">No hay productos registrados.</td></tr>`;
            return;
        }

        lista.forEach((p, index) => {
            let estadoClase = "badge-normal";
            let estadoTexto = "Normal";

            if (p.stock === 0) {
                estadoClase = "badge-agotado";
                estadoTexto = "Agotado";
            } else if (p.stock <= 5) {
                estadoClase = "badge-bajo";
                estadoTexto = "Bajo Stock";
            }

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${p.codigo || 'N/A'}</td>
                <td><strong>${p.nombre}</strong></td>
                <td>${p.categoria || 'General'}</td>
                <td>$${(p.precioCompra || 0).toLocaleString()}</td>
                <td>$${Number(p.precio).toLocaleString()}</td>
                <td>${p.stock}</td>
                <td><span class="badge-stock ${estadoClase}">${estadoTexto}</span></td>
                <td>
                    <button class="btn-tabla danger" onclick="window.eliminarProducto(${p.id})">Eliminar</button>
                </td>
            `;
            tablaBody.appendChild(tr);
        });
    }

    // Actualizar Estadísticas Rápidas
    function actualizarEstadisticas() {
        const totalProd = productos.length;
        const bajoStock = productos.filter(p => p.stock > 0 && p.stock <= 5).length;
        const valorTotal = productos.reduce((acc, p) => acc + (p.stock * p.precio), 0);

        if (statTotalProd) statTotalProd.textContent = totalProd;
        if (statBajoStock) statBajoStock.textContent = bajoStock;
        if (statValorTotal) statValorTotal.textContent = `$${valorTotal.toLocaleString()}`;
    }

    // Eliminar Producto Global
    window.eliminarProducto = function(id) {
        if (confirm("¿Estás seguro de eliminar este producto del inventario?")) {
            productos = productos.filter(p => p.id !== id);
            guardarYActualizar();
        }
    };

    // Buscador interactivo
    if (inputBuscar) {
        inputBuscar.addEventListener("input", (e) => {
            const texto = e.target.value.toLowerCase();
            const filtrados = productos.filter(p => 
                p.nombre.toLowerCase().includes(texto) || 
                (p.codigo && p.codigo.toLowerCase().includes(texto))
            );
            renderizarTabla(filtrados);
        });
    }

    // Carga inicial al abrir la página
    renderizarTabla(productos);
    actualizarEstadisticas();
});