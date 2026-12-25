
(function () {
    const STORAGE_KEY_PRODS = "saas_ropa_productos_v2";
    const STORAGE_KEY_CART = "saas_ropa_carrito_web_v1";
    const STORAGE_KEY_TICKET_CFG = "saas_ropa_ticket_cfg_v1";

   const DEFAULT_PRODUCTS = [
        {
            id: "prod-1",
            name: "Prenda de Ejemplo",
            category: "jeans",
            material: "",
            cost: 0,
            price: 0,
            sizes: [],
            stock: {},
            image: "",
            desc: ""
        },
        {
            id: "prod-2",
            name: "Conjunto Deportivo Compresión",
            category: "ropa_deportiva",
            material: "",
            cost: 0,
            price: 0,
            sizes: [],
            stock: {},
            image: "",
            desc: ""
        },
        {
            id: "prod-3",
            name: "Camisa Lino Manga Corta",
            category: "camisas",
            material: "",
            cost: 0,
            price: 0,
            sizes: [],
            stock: {},
            image: "",
            desc: ""
        }
    ]; // --- Fin DEFAULT_PRODUCTS ---
    let productos = [];
    let carrito = [];
    let ticketConfig = { storeName: "Tu Marca Moda", whatsappRaw: "573000000000" };
    let imagenSubidaDataUrl = "";

    function escapeHtml(str = "") {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    } // --- Fin escapeHtml ---

    function fmtMoney(n = 0) {
        return `$${Number(n || 0).toLocaleString("es-CO")}`;
    } // --- Fin fmtMoney ---

    function obtenerStockTalla(prod, talla) {
        if (!prod || !prod.stock || typeof prod.stock !== "object") return 0;
        return Math.max(0, Number(prod.stock[talla]) || 0);
    } // --- Fin obtenerStockTalla ---

    function obtenerStockTotal(prod) {
        const tallas = Array.isArray(prod.sizes) && prod.sizes.length
            ? prod.sizes
            : Object.keys(prod.stock || {});
        return tallas.reduce((sum, t) => sum + obtenerStockTalla(prod, t), 0);
    } // --- Fin obtenerStockTotal ---

    function comprimirImagenArchivo(file, maxWidth = 450, quality = 0.65) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const scale = Math.min(1, maxWidth / (img.width || maxWidth));
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.max(1, Math.round((img.width || maxWidth) * scale));
                    canvas.height = Math.max(1, Math.round((img.height || maxWidth) * scale));
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.onerror = reject;
                img.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    } // --- Fin comprimirImagenArchivo ---

   
// ==========================================================
// EDGAR ROPA API
// INTERFAZ SEGURA PARA LA TIENDA ONLINE
// ==========================================================

function obtenerCatalogoPublico() {

    return productos.map((p) => {

        const tallas = Array.isArray(p.sizes)
            ? [...p.sizes]
            : Object.keys(p.stock || {});

        const stock = {};

        Object.entries(p.stock || {}).forEach(([talla, cantidad]) => {
            stock[talla] = Math.max(0, Number(cantidad) || 0);
        });

        return {
            id: String(p.id || ""),
            name: String(p.name || ""),
            category: String(p.category || ""),
            material: String(p.material || ""),
            price: Math.max(0, Number(p.price) || 0),
            sizes: tallas,
            stock: stock,
            stockTotal: obtenerStockTotal(p),
            image: String(p.image || ""),
            desc: String(p.desc || "")
        };

    });

}


// ==========================================================
// GUARDAR CATÁLOGO Y NOTIFICAR A LA TIENDA ONLINE
// ==========================================================

function guardarProductos() {

    localStorage.setItem(
        STORAGE_KEY_PRODS,
        JSON.stringify(productos)
    );

    window.dispatchEvent(
        new CustomEvent("edgar:ropa:catalogo-actualizado", {
            detail: obtenerCatalogoPublico()
        })
    );

}


// ==========================================================
// API PÚBLICA CONTROLADA
// ==========================================================

window.EdgarRopaAPI = Object.freeze({

    version: "1.0.0",

    obtenerCatalogo: function () {

        return obtenerCatalogoPublico();

    },

    obtenerProducto: function (id) {

        const producto = productos.find(
            (p) => String(p.id) === String(id)
        );

        if (!producto) return null;

        return obtenerCatalogoPublico().find(
            (p) => p.id === String(id)
        ) || null;

    },

    suscribirCatalogo: function (callback) {

        if (typeof callback !== "function") {
            return function () {};
        }

        const escucharCambios = (evento) => {

            callback(
                evento.detail || obtenerCatalogoPublico()
            );

        };

        window.addEventListener(
            "edgar:ropa:catalogo-actualizado",
            escucharCambios
        );

        // Entregar inmediatamente el catálogo actual.
        callback(obtenerCatalogoPublico());

        // Devolver función para cancelar la suscripción.
        return function () {

            window.removeEventListener(
                "edgar:ropa:catalogo-actualizado",
                escucharCambios
            );

        };

    }

});

console.log(
    "EDGAR ROPA API: conexión preparada correctamente."
);


    function guardarCarrito() {
        localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(carrito));
    } // --- Fin guardarCarrito ---

    function cargarDatos() {
        const raw = localStorage.getItem(STORAGE_KEY_PRODS);
        let parsed = [];
        if (raw !== null) {
            try {
                const temp = JSON.parse(raw);
                parsed = Array.isArray(temp) ? temp : [];
            } catch {
                parsed = [];
            }
        }

        if (parsed.length === 0) {
            productos = DEFAULT_PRODUCTS.map((p) => ({ ...p, stock: { ...p.stock } }));
            guardarProductos();
        } else {
            productos = parsed;
        }

        try {
            const c = JSON.parse(localStorage.getItem(STORAGE_KEY_CART) || "[]");
            carrito = Array.isArray(c) ? c : [];
        } catch {
            carrito = [];
        }

        try {
            const cfg = JSON.parse(localStorage.getItem(STORAGE_KEY_TICKET_CFG) || "null");
            if (cfg && typeof cfg === "object") {
                ticketConfig = { ...ticketConfig, ...cfg };
            }
            const tenantEl = document.getElementById("tenantName");
            if (ticketConfig.storeName && tenantEl) {
                tenantEl.textContent = ticketConfig.storeName;
            }
        } catch {}
    } // --- Fin cargarDatos ---

function eliminarProducto(prodId) {
        const prod = productos.find((p) => p.id === prodId);
        if (!prod) return;
        if (!confirm(`¿Seguro que deseas eliminar "${prod.name || "esta prenda"}" del catálogo?`)) return;

        productos = productos.filter((p) => p.id !== prodId);
        guardarProductos();
        carrito = carrito.filter((item) => item.id !== prodId);
        guardarCarrito();
        actualizarCarritoHeader();
        renderCards();
    } // --- Fin eliminarProducto ---

    function actualizarCarritoHeader() {
        const countEl = document.getElementById("cart-count");
        const totalEl = document.getElementById("cart-total-display");
        const totalUnidades = carrito.reduce((acc, item) => acc + (Number(item.cantidad) || 0), 0);
        const totalPesos = carrito.reduce((acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 0), 0);
        if (countEl) countEl.textContent = String(totalUnidades);
        if (totalEl) totalEl.textContent = fmtMoney(totalPesos);
    } // --- Fin actualizarCarritoHeader ---

    function renderCards() {
        const grid = document.getElementById("productGrid");
        const emptyMsg = document.getElementById("emptyCatalogMsg");
        if (!grid) return;

        const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
        const cat = document.getElementById("categoryFilter")?.value || "all";

        const filtrados = productos.filter((p) => {
            const matchCat = cat === "all" || p.category === cat;
            const texto = `${p.name || ""} ${p.category || ""} ${p.material || ""} ${p.desc || ""}`.toLowerCase();
            return matchCat && (!q || texto.includes(q));
        });

        if (filtrados.length === 0) {
            grid.innerHTML = "";
            emptyMsg?.classList.remove("hidden");
            return;
        }
        emptyMsg?.classList.add("hidden");

        grid.innerHTML = filtrados.map((p) => {
            const tallas = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : Object.keys(p.stock || {});
            const listaTallas = tallas.length ? tallas : ["Única"];
            const stockTotal = obtenerStockTotal(p);
            const disponible = stockTotal > 0;
            const opciones = listaTallas.map((t) => {
                const disp = obtenerStockTalla(p, t);
                return `<option value="${escapeHtml(t)}" ${disp <= 0 ? "disabled" : ""}>${escapeHtml(t)} (${disp})</option>`;
            }).join("");
            const imgHtml = p.image
                ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name || "Prenda")}" loading="lazy">`
                : `<div class="product-placeholder">${escapeHtml(p.name || "Prenda")}</div>`;

            return `<article class="product-card" data-id="${escapeHtml(p.id)}">
                <div class="product-img-wrapper">${imgHtml}</div>
                <div class="product-info">
                    <span class="product-category">${escapeHtml(String(p.category || "").replace(/_/g, " "))}</span>
                    <h4>${escapeHtml(p.name || "Prenda")}</h4>
                    ${p.material ? `<p class="product-desc">Tela: ${escapeHtml(p.material)}</p>` : ""}
                    ${p.desc ? `<p class="product-desc">${escapeHtml(p.desc)}</p>` : ""}
                    <div class="product-meta-row">
                        <span>${disponible ? `Stock: ${stockTotal}` : "Agotado"}</span>
                        <strong class="product-price">${fmtMoney(p.price)}</strong>
                    </div>
                    <div class="card-actions-inline">
                        <select class="size-select" ${disponible ? "" : "disabled"}>${opciones}</select>
                        <button type="button" class="btn-add-cart" ${disponible ? "" : "disabled"}>🛒 Agregar</button>
                        <button type="button" class="btn-delete-card" title="Eliminar prenda" aria-label="Eliminar prenda">🗑️</button>
                    </div>
                </div>
            </article>`;
        }).join("");
    } // --- Fin renderCards ---

    function agregarAlCarrito(prodId, talla) {
        const prod = productos.find((p) => p.id === prodId);
        if (!prod) return;
        const disp = obtenerStockTalla(prod, talla);
        if (disp <= 0) return alert(`Sin stock en talla ${talla}.`);

        const idx = carrito.findIndex((item) => item.id === prodId && item.talla === talla);
        if (idx >= 0) {
            if (carrito[idx].cantidad >= disp) return alert("No puedes agregar más unidades que el stock disponible.");
            carrito[idx].cantidad += 1;
        } else {
            carrito.push({ id: prod.id, nombre: prod.name || "Prenda", talla, precio: Number(prod.price) || 0, costo: Number(prod.cost) || 0, cantidad: 1 });
        }
        guardarCarrito();
        actualizarCarritoHeader();
    } // --- Fin agregarAlCarrito ---

    function renderResumenPedido() {
        const summaryEl = document.getElementById("orderSummary");
        if (!summaryEl) return;
        if (carrito.length === 0) {
            summaryEl.innerHTML = `<p class="empty-msg">Tu carrito está vacío.</p>`;
            return;
        }
        const total = carrito.reduce((acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 0), 0);
        summaryEl.innerHTML = `${carrito.map((item) => `<div class="order-item-row"><span>${item.cantidad}x ${escapeHtml(item.nombre)} (${escapeHtml(item.talla)})</span><strong>${fmtMoney(item.precio * item.cantidad)}</strong></div>`).join("")}<div class="order-total-row"><strong>Total:</strong><strong class="product-price">${fmtMoney(total)}</strong></div>`;
    } // --- Fin renderResumenPedido ---

document.addEventListener("DOMContentLoaded", () => {
        const catFilter = document.getElementById("categoryFilter");
        if (catFilter) catFilter.value = "all";

        cargarDatos();
        renderCards();
        actualizarCarritoHeader();

        document.getElementById("openNewProductModalBtn")?.addEventListener("click", () => {
            document.getElementById("productFormModal")?.classList.remove("hidden");
        });

        document.getElementById("openWebCartBtn")?.addEventListener("click", () => {
            renderResumenPedido();
            document.getElementById("orderModal")?.classList.remove("hidden");
        });

        document.querySelectorAll("[data-close]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.getAttribute("data-close");
                if (target) document.getElementById(target)?.classList.add("hidden");
            });
        });

        document.getElementById("searchInput")?.addEventListener("input", renderCards);
        document.getElementById("categoryFilter")?.addEventListener("change", renderCards);

        document.getElementById("productGrid")?.addEventListener("click", (e) => {
            const deleteBtn = e.target.closest(".btn-delete-card");
            if (deleteBtn) {
                const prodId = deleteBtn.closest(".product-card")?.dataset.id;
                if (prodId) eliminarProducto(prodId);
                return;
            }
            const btn = e.target.closest(".btn-add-cart");
            if (!btn) return;
            const prodId = btn.closest(".product-card")?.dataset.id;
            const talla = btn.closest(".product-card")?.querySelector(".size-select")?.value || "Única";
            if (prodId) agregarAlCarrito(prodId, talla);
        });

        document.getElementById("prodImageFile")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) {
                imagenSubidaDataUrl = "";
                return;
            }
            try {
                imagenSubidaDataUrl = await comprimirImagenArchivo(file);
            } catch {
                imagenSubidaDataUrl = "";
                alert("No se pudo procesar la imagen seleccionada.");
            }
        });

        document.getElementById("productCrudForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = (document.getElementById("prodName")?.value || "").trim();
            if (!name) return;

            const category = document.getElementById("prodCategory")?.value || "jeans";
            const material = (document.getElementById("prodMaterial")?.value || "").trim();
            const cost = Math.max(0, Number(document.getElementById("prodCost")?.value) || 0);
            const price = Math.max(0, Number(document.getElementById("prodPrice")?.value) || 0);
            const sizesRaw = (document.getElementById("prodSizes")?.value || "Única")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
            const sizes = sizesRaw.length ? sizesRaw : ["Única"];
            const stockTotal = Math.max(0, Number(document.getElementById("prodStock")?.value) || 0);
            const urlManual = (document.getElementById("prodImage")?.value || "").trim();
            const desc = (document.getElementById("prodDesc")?.value || "").trim();

            const stockObj = {};
            const base = Math.floor(stockTotal / sizes.length);
            let rem = stockTotal % sizes.length;
            sizes.forEach((t) => {
                stockObj[t] = base + (rem > 0 ? 1 : 0);
                if (rem > 0) rem -= 1;
            });

            const image = imagenSubidaDataUrl || urlManual || "";

            productos.unshift({
                id: `prod-${Date.now()}`,
                name,
                category,
                material,
                cost,
                price,
                sizes,
                stock: stockObj,
                image,
                desc
            });

            try {
                guardarProductos();
            } catch {
                productos.shift();
                alert("La imagen pesa demasiado para guardar en el navegador. Usa una URL o una imagen más liviana.");
                return;
            }

            if (catFilter) catFilter.value = "all";
            const searchEl = document.getElementById("searchInput");
            if (searchEl) searchEl.value = "";

            renderCards();
            imagenSubidaDataUrl = "";
            e.target.reset();
            document.getElementById("productFormModal")?.classList.add("hidden");
        }); // --- Fin submit productCrudForm ---

        document.getElementById("whatsappForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (carrito.length === 0) return alert("Agrega prendas al carrito primero.");
            const cliente = (document.getElementById("custName")?.value || "").trim();
            const direccion = (document.getElementById("custAddress")?.value || "").trim();
            const total = carrito.reduce((acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 0), 0);
            const itemsTxt = carrito.map((i) => `- ${i.cantidad}x ${i.nombre} (${i.talla}): ${fmtMoney(i.precio * i.cantidad)}`).join("\n");
            const msg = [
                `Hola *${ticketConfig.storeName || "Tienda"}*, quiero hacer este pedido:`,
                itemsTxt,
                `*Total:* ${fmtMoney(total)}`,
                `*Cliente:* ${cliente}`,
                `*Entrega:* ${direccion}`
            ].join("\n");

            const phone = (ticketConfig.whatsappRaw || "573000000000").replace(/\D/g, "");
        document.getElementById("whatsappForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (carrito.length === 0) return alert("Agrega prendas al carrito primero.");
            const cliente = (document.getElementById("custName")?.value || "").trim();
            const direccion = (document.getElementById("custAddress")?.value || "").trim();
            const total = carrito.reduce((acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 0), 0);
            const itemsTxt = carrito.map((i) => `- ${i.cantidad}x ${i.nombre} (${i.talla}): ${fmtMoney(i.precio * i.cantidad)}`).join("\n");
            const msg = [
                `Hola *${ticketConfig.storeName || "Tienda"}*, quiero hacer este pedido:`,
                itemsTxt,
                `*Total:* ${fmtMoney(total)}`,
                `*Cliente:* ${cliente}`,
                `*Entrega:* ${direccion}`
            ].join("\n");

            const phone = (ticketConfig.whatsappRaw || "573000000000").replace(/\D/g, "");

            // 👉 AQUÍ VA LA FRACCIÓN
            const ventasActuales = JSON.parse(localStorage.getItem("saas_moda_ventas_v1") || "[]");
            ventasActuales.unshift({
                id: Date.now().toString().slice(-6),
                date: new Date().toLocaleString("es-CO"),
                channel: "Web / WhatsApp",
                customerName: cliente || "Cliente Web",
                customerPhone: phone,
                paymentMethod: "WhatsApp",
                items: carrito.map((i) => ({
                    id: i.id,
                    name: i.nombre,
                    size: i.talla,
                    price: Number(i.precio) || 0,
                    qty: Number(i.cantidad) || 0
                })),
                subtotal: total,
                discount: 0,
                total
            });
            localStorage.setItem("saas_moda_ventas_v1", JSON.stringify(ventasActuales));

            window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`, "_blank");
        }); // --- Fin submit whatsappForm ---

            window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`, "_blank");
        }); // --- Fin submit whatsappForm ---
    }); // --- Fin DOMContentLoaded ---
})();
