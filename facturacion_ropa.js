/* =========================================================
   FACTURACION_ROPA.JS
   Lógica del Módulo de Facturación / POS — Ropa
   ========================================================= */

const ROPA_STORAGE_PREFIX = "saas_pos_ropa";

const CATALOGO_ROPA_BASE = [
    {
        id: "ROP-001",
        codigo: "7701001001",
        nombre: "Camiseta Básica Algodón",
        talla: "M",
        color: "Negro",
        precio: 38000,
        stock: 25
    },
    {
        id: "ROP-002",
        codigo: "7701001002",
        nombre: "Jean Clásico Slim Fit",
        talla: "32",
        color: "Azul Medio",
        precio: 95000,
        stock: 15
    },
    {
        id: "ROP-003",
        codigo: "7701001003",
        nombre: "Buzo Hoodie Unisex",
        talla: "L",
        color: "Gris Melange",
        precio: 82000,
        stock: 12
    },
    {
        id: "ROP-004",
        codigo: "7701001004",
        nombre: "Camisa Manga Larga Oxford",
        talla: "M",
        color: "Blanco",
        precio: 74000,
        stock: 18
    },
    {
        id: "ROP-005",
        codigo: "7701001005",
        nombre: "Vestido Casual Midi",
        talla: "S",
        color: "Terracota",
        precio: 89000,
        stock: 10
    },
    {
        id: "ROP-006",
        codigo: "7701001006",
        nombre: "Chaqueta Rompevientos",
        talla: "L",
        color: "Azul Marino",
        precio: 118000,
        stock: 8
    }
];

const CONFIG_TICKET_DEFAULT = {
    negocio: "Mi Tienda de Ropa",
    nit: "NIT: 000000000-0",
    dir: "Dirección Principal",
    tel: "Tel: 0000000",
    ivaPorcentaje: 0
};

let estadoRopa = {
    productos: [],
    carrito: [],
    ventasDia: [],
    configTicket: { ...CONFIG_TICKET_DEFAULT }
};

function obtenerClaveTenantRopa(sufijo) {
    const tenantId =
        window.TENANT_ACTUAL?.id ||
        window.tenantActual?.id ||
        localStorage.getItem("tenant_activo") ||
        "default";
    return `${ROPA_STORAGE_PREFIX}_${tenantId}_${sufijo}`;
}

// --- Fin obtenerClaveTenantRopa ---

function formatearMonedaRopa(valor) {
    const num = Number(valor) || 0;
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(num);
}

// --- Fin formatearMonedaRopa ---

function cargarEstadoRopa() {
    const prodGuardados = localStorage.getItem(obtenerClaveTenantRopa("productos"));
    const ventasGuardadas = localStorage.getItem(obtenerClaveTenantRopa("ventas_dia"));
    const configGuardada = localStorage.getItem(obtenerClaveTenantRopa("config_ticket"));

    if (prodGuardados) {
        try {
            estadoRopa.productos = JSON.parse(prodGuardados);
        } catch (err) {
            estadoRopa.productos = CATALOGO_ROPA_BASE.map((p) => ({ ...p }));
        }
    } else {
        estadoRopa.productos = CATALOGO_ROPA_BASE.map((p) => ({ ...p }));
    }

    if (ventasGuardadas) {
        try {
            estadoRopa.ventasDia = JSON.parse(ventasGuardadas);
        } catch (err) {
            estadoRopa.ventasDia = [];
        }
    }

    if (configGuardada) {
        try {
            estadoRopa.configTicket = {
                ...CONFIG_TICKET_DEFAULT,
                ...JSON.parse(configGuardada)
            };
        } catch (err) {
            estadoRopa.configTicket = { ...CONFIG_TICKET_DEFAULT };
        }
    }

    estadoRopa.carrito = [];
}

// --- Fin cargarEstadoRopa ---

function guardarEstadoRopa() {
    localStorage.setItem(
        obtenerClaveTenantRopa("productos"),
        JSON.stringify(estadoRopa.productos)
    );
    localStorage.setItem(
        obtenerClaveTenantRopa("ventas_dia"),
        JSON.stringify(estadoRopa.ventasDia)
    );
    localStorage.setItem(
        obtenerClaveTenantRopa("config_ticket"),
        JSON.stringify(estadoRopa.configTicket)
    );
}

// --- Fin guardarEstadoRopa ---

function renderizarCatalogoRopa(filtro = "") {
    const grid = document.getElementById("pos-productos-grid");
    if (!grid) return;

    const consulta = String(filtro || "").toLowerCase().trim();
    const filtrados = estadoRopa.productos.filter((item) => {
        if (!consulta) return true;
        return (
            String(item.nombre).toLowerCase().includes(consulta) ||
            String(item.codigo).toLowerCase().includes(consulta) ||
            String(item.talla).toLowerCase().includes(consulta) ||
            String(item.color).toLowerCase().includes(consulta) ||
            String(item.id).toLowerCase().includes(consulta)
        );
    });

    grid.textContent = "";

    if (filtrados.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "cart-empty-msg";
        vacio.textContent = "No se encontraron prendas con ese criterio.";
        grid.appendChild(vacio);
        return;
    }

    filtrados.forEach((prod) => {
        const card = document.createElement("div");
        card.className = "producto-card";
        card.dataset.id = prod.id;

        const titulo = document.createElement("strong");
        titulo.textContent = prod.nombre;

        const detalle = document.createElement("span");
        detalle.textContent = `Talla: ${prod.talla} · ${prod.color}`;

        const codigo = document.createElement("small");
        codigo.textContent = `Cód: ${prod.codigo}`;

        const precio = document.createElement("div");
        precio.textContent = formatearMonedaRopa(prod.precio);

        const stock = document.createElement("small");
        stock.textContent = `Stock: ${prod.stock}`;

        const btnAgregar = document.createElement("button");
        btnAgregar.type = "button";
        btnAgregar.className = "btn-secondary";
        btnAgregar.textContent = prod.stock > 0 ? "Agregar" : "Sin stock";
        btnAgregar.disabled = prod.stock <= 0;
        btnAgregar.addEventListener("click", () => agregarAlCarritoRopa(prod.id));

        card.appendChild(titulo);
        card.appendChild(detalle);
        card.appendChild(codigo);
        card.appendChild(precio);
        card.appendChild(stock);
        card.appendChild(btnAgregar);

        grid.appendChild(card);
    });
}

// --- Fin renderizarCatalogoRopa ---

function agregarAlCarritoRopa(productoId) {
    const producto = estadoRopa.productos.find((p) => p.id === productoId);
    if (!producto || producto.stock <= 0) return;

    const existente = estadoRopa.carrito.find((item) => item.id === productoId);
    if (existente) {
        if (existente.cantidad >= producto.stock) return;
        existente.cantidad += 1;
    } else {
        estadoRopa.carrito.push({
            id: producto.id,
            codigo: producto.codigo,
            nombre: producto.nombre,
            talla: producto.talla,
            color: producto.color,
            precio: producto.precio,
            cantidad: 1
        });
    }

    renderizarCarritoRopa();
}

// --- Fin agregarAlCarritoRopa ---

function cambiarCantidadCarritoRopa(productoId, delta) {
    const indice = estadoRopa.carrito.findIndex((item) => item.id === productoId);
    if (indice === -1) return;

    const producto = estadoRopa.productos.find((p) => p.id === productoId);
    const maxStock = producto ? producto.stock : 0;
    const nuevaCant = estadoRopa.carrito[indice].cantidad + delta;

    if (nuevaCant <= 0) {
        estadoRopa.carrito.splice(indice, 1);
    } else if (nuevaCant <= maxStock) {
        estadoRopa.carrito[indice].cantidad = nuevaCant;
    }

    renderizarCarritoRopa();
}

// --- Fin cambiarCantidadCarritoRopa ---

function calcularTotalesRopa() {
    const subtotal = estadoRopa.carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );
    const ivaPct = Number(estadoRopa.configTicket.ivaPorcentaje) || 0;
    const iva = Math.round(subtotal * (ivaPct / 100));
    const total = subtotal + iva;
    const totalUnidades = estadoRopa.carrito.reduce(
        (acc, item) => acc + item.cantidad,
        0
    );

    return { subtotal, ivaPct, iva, total, totalUnidades };
}

// --- Fin calcularTotalesRopa ---

function renderizarCarritoRopa() {
    const lista = document.getElementById("cart-items-list");
    const contador = document.getElementById("cart-item-count");
    const elSubtotal = document.getElementById("cart-subtotal");
    const elLabelIva = document.getElementById("label-iva-txt");
    const elIva = document.getElementById("cart-iva");
    const elTotal = document.getElementById("cart-total");
    const btnCobrar = document.getElementById("btn-cobrar");

    if (!lista) return;

    const { subtotal, ivaPct, iva, total, totalUnidades } = calcularTotalesRopa();
    lista.textContent = "";

    if (estadoRopa.carrito.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "cart-empty-msg";
        vacio.textContent = "El carrito está vacío";
        lista.appendChild(vacio);
    } else {
        estadoRopa.carrito.forEach((item) => {
            const fila = document.createElement("div");
            fila.className = "producto-card";

            const info = document.createElement("div");
            const nombre = document.createElement("strong");
            nombre.textContent = `${item.nombre} (${item.talla})`;
            const sub = document.createElement("div");
            sub.textContent = `${formatearMonedaRopa(item.precio)} x ${item.cantidad} = ${formatearMonedaRopa(item.precio * item.cantidad)}`;
            info.appendChild(nombre);
            info.appendChild(sub);

            const controles = document.createElement("div");
            const btnMenos = document.createElement("button");
            btnMenos.type = "button";
            btnMenos.className = "btn-secondary";
            btnMenos.textContent = "-";
            btnMenos.addEventListener("click", () => cambiarCantidadCarritoRopa(item.id, -1));

            const btnMas = document.createElement("button");
            btnMas.type = "button";
            btnMas.className = "btn-secondary";
            btnMas.textContent = "+";
            btnMas.addEventListener("click", () => cambiarCantidadCarritoRopa(item.id, 1));

            controles.appendChild(btnMenos);
            controles.appendChild(btnMas);

            fila.appendChild(info);
            fila.appendChild(controles);
            lista.appendChild(fila);
        });
    }

    if (contador) {
        contador.textContent = `${totalUnidades} ${totalUnidades === 1 ? "ítem" : "ítems"}`;
    }
    if (elSubtotal) elSubtotal.textContent = formatearMonedaRopa(subtotal);
    if (elLabelIva) elLabelIva.textContent = `Impuestos (IVA ${ivaPct}%)`;
    if (elIva) elIva.textContent = formatearMonedaRopa(iva);
    if (elTotal) elTotal.textContent = formatearMonedaRopa(total);
    if (btnCobrar) btnCobrar.disabled = estadoRopa.carrito.length === 0;
}

// --- Fin renderizarCarritoRopa ---

function prepararEImprimirTicketRopa(venta) {
    const cfg = estadoRopa.configTicket;
    const elNegocio = document.getElementById("print-negocio");
    const elNit = document.getElementById("print-nit");
    const elDir = document.getElementById("print-dir");
    const elTel = document.getElementById("print-tel");
    const elFecha = document.getElementById("print-fecha");
    const tbody = document.getElementById("print-items-body");
    const elSub = document.getElementById("print-subtotal");
    const elLblIva = document.getElementById("print-label-iva");
    const elIva = document.getElementById("print-iva");
    const elTot = document.getElementById("print-total");

    if (elNegocio) elNegocio.textContent = cfg.negocio;
    if (elNit) elNit.textContent = cfg.nit;
    if (elDir) elDir.textContent = cfg.dir;
    if (elTel) elTel.textContent = cfg.tel;
    if (elFecha) elFecha.textContent = venta.fecha;

    if (tbody) {
        tbody.textContent = "";
        venta.items.forEach((item) => {
            const tr = document.createElement("tr");
            const tdDesc = document.createElement("td");
            tdDesc.textContent = `${item.cantidad} x ${item.nombre} (${item.talla})`;

            const tdTotal = document.createElement("td");
            tdTotal.textContent = formatearMonedaRopa(item.precio * item.cantidad);

            tr.appendChild(tdDesc);
            tr.appendChild(tdTotal);
            tbody.appendChild(tr);
        });
    }

    if (elSub) elSub.textContent = formatearMonedaRopa(venta.subtotal);
    if (elLblIva) elLblIva.textContent = `IVA (${venta.ivaPct}%)`;
    if (elIva) elIva.textContent = formatearMonedaRopa(venta.iva);
    if (elTot) elTot.textContent = formatearMonedaRopa(venta.total);

    window.print();
}

// --- Fin prepararEImprimirTicketRopa ---

function procesarCobroRopa() {
    if (estadoRopa.carrito.length === 0) return;

    const totales = calcularTotalesRopa();

    estadoRopa.carrito.forEach((itemCarrito) => {
        const prod = estadoRopa.productos.find((p) => p.id === itemCarrito.id);
        if (prod) {
            prod.stock = Math.max(0, prod.stock - itemCarrito.cantidad);
        }
    });

    const venta = {
        id: `FAC-${Date.now()}`,
        fecha: new Date().toLocaleString("es-CO"),
        items: estadoRopa.carrito.map((i) => ({ ...i })),
        subtotal: totales.subtotal,
        ivaPct: totales.ivaPct,
        iva: totales.iva,
        total: totales.total
    };

    estadoRopa.ventasDia.push(venta);
    estadoRopa.carrito = [];
    guardarEstadoRopa();

    const buscador = document.getElementById("pos-buscar");
    renderizarCatalogoRopa(buscador ? buscador.value : "");
    renderizarCarritoRopa();
    prepararEImprimirTicketRopa(venta);
}

// --- Fin procesarCobroRopa ---

function nuevaVentaRopa() {
    estadoRopa.carrito = [];
    const buscador = document.getElementById("pos-buscar");
    if (buscador) {
        buscador.value = "";
        buscador.focus();
    }
    renderizarCatalogoRopa("");
    renderizarCarritoRopa();
}

// --- Fin nuevaVentaRopa ---

function configurarDatosTicketRopa() {
    const actual = estadoRopa.configTicket;
    const nuevoNegocio = window.prompt("Nombre de la tienda de ropa:", actual.negocio);
    if (nuevoNegocio === null) return;

    const nuevoNit = window.prompt("NIT del negocio:", actual.nit);
    if (nuevoNit === null) return;

    const nuevaDir = window.prompt("Dirección:", actual.dir);
    if (nuevaDir === null) return;

    const nuevoTel = window.prompt("Teléfono:", actual.tel);
    if (nuevoTel === null) return;

    const nuevoIva = window.prompt("Porcentaje de IVA (ej. 0 o 19):", String(actual.ivaPorcentaje));
    if (nuevoIva === null) return;

    const ivaNum = Number(nuevoIva);

    estadoRopa.configTicket = {
        negocio: nuevoNegocio.trim() || CONFIG_TICKET_DEFAULT.negocio,
        nit: nuevoNit.trim() || CONFIG_TICKET_DEFAULT.nit,
        dir: nuevaDir.trim() || CONFIG_TICKET_DEFAULT.dir,
        tel: nuevoTel.trim() || CONFIG_TICKET_DEFAULT.tel,
        ivaPorcentaje: Number.isFinite(ivaNum) && ivaNum >= 0 ? ivaNum : 0
    };

    guardarEstadoRopa();
    renderizarCarritoRopa();
}

// --- Fin configurarDatosTicketRopa ---

function exportarReporteDiarioExcel() {
    const encabezados = ["Factura", "Fecha", "Prendas", "Subtotal", "IVA", "Total"];
    const filas = estadoRopa.ventasDia.map((v) => {
        const resumenPrendas = v.items
            .map((i) => `${i.cantidad}x ${i.nombre} (${i.talla})`)
            .join(" | ");
        return [
            `"${v.id}"`,
            `"${v.fecha}"`,
            `"${resumenPrendas.replace(/"/g, '""')}"`,
            v.subtotal,
            v.iva,
            v.total
        ].join(",");
    });

    const csvContenido = [encabezados.join(","), ...filas].join("\n");
    const blob = new Blob(["\uFEFF" + csvContenido], {
        type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `facturacion_ropa_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
}

// --- Fin exportarReporteDiarioExcel ---

function manejarBusquedaRopa(event) {
    const input = event.currentTarget;
    const valor = input.value;
    renderizarCatalogoRopa(valor);

    if (event.key === "Enter" && valor.trim()) {
        const codigoExacto = estadoRopa.productos.find(
            (p) => String(p.codigo).toLowerCase() === valor.trim().toLowerCase()
        );
        if (codigoExacto) {
            agregarAlCarritoRopa(codigoExacto.id);
            input.value = "";
            renderizarCatalogoRopa("");
        }
    }
}

// --- Fin manejarBusquedaRopa ---

document.addEventListener("DOMContentLoaded", () => {
    cargarEstadoRopa();
    renderizarCatalogoRopa("");
    renderizarCarritoRopa();

    const inputBuscar = document.getElementById("pos-buscar");
    inputBuscar?.addEventListener("input", manejarBusquedaRopa);
    inputBuscar?.addEventListener("keydown", manejarBusquedaRopa);

    document.getElementById("btn-cobrar")?.addEventListener("click", procesarCobroRopa);
    document.getElementById("btn-nueva-venta")?.addEventListener("click", nuevaVentaRopa);
    document.getElementById("btn-config")?.addEventListener("click", configurarDatosTicketRopa);
    document.getElementById("btn-exportar-excel")?.addEventListener("click", exportarReporteDiarioExcel);
});