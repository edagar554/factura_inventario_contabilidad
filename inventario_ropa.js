/* =========================================================
   INVENTARIO_ROPA.JS — Lógica del Módulo de Inventario
   ========================================================= */

const STORAGE_KEY_PRODS = "saas_ropa_productos_v2";

function cerrarModalProducto() {
    const modal = document.getElementById("productFormModal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("active", "open");
}

function comprimirImagenArchivo(file, maxAncho = 800, calidad = 0.78) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith("image/")) {
            reject(new Error("Selecciona un archivo de imagen válido."));
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const escala = Math.min(1, maxAncho / img.width);
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(img.width * escala));
                canvas.height = Math.max(1, Math.round(img.height * escala));
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", calidad));
            };
            img.onerror = () => reject(new Error("No se pudo cargar la imagen."));
            img.src = ev.target.result;
        };
        reader.onerror = () => reject(new Error("Error al leer el archivo."));
        reader.readAsDataURL(file);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    cargarInventarioGeneral();

    const productModal = document.getElementById("productFormModal");

    // Abrir modal nuevo producto
    const btnOpenModal = document.getElementById("btnOpenNewProductModal");
    if (btnOpenModal) {
        btnOpenModal.addEventListener("click", () => {
            document.getElementById("productModalTitle").innerText = "➕ Nueva Prenda en Catálogo";
            document.getElementById("productCrudForm").reset();
            document.getElementById("prodId").value = "";
            productModal?.classList.remove("hidden");
        });
    }

    // Cerrar modal por ID, data-close o clase .close-modal
    document.querySelectorAll('#btnCloseModal, [data-close="productFormModal"], .close-modal').forEach((btn) => {
        btn.addEventListener("click", cerrarModalProducto);
    });

    // Cerrar al hacer clic fuera de la tarjeta del modal
    productModal?.addEventListener("click", (e) => {
        if (e.target === productModal) {
            cerrarModalProducto();
        }
    });

    // Cerrar con la tecla Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && productModal && !productModal.classList.contains("hidden")) {
            cerrarModalProducto();
        }
    });

    // Comprimir imagen seleccionada en base64 para guardar en localStorage
    const fileInput = document.getElementById("prodImageFile");
    if (fileInput) {
        fileInput.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const base64 = await comprimirImagenArchivo(file);
                const imgInput = document.getElementById("prodImage");
                if (imgInput) imgInput.value = base64;
            } catch (err) {
                alert(err.message || "No se pudo procesar la imagen.");
            }
        });
    }

    // Guardar o Actualizar producto (CRUD)
    const productForm = document.getElementById("productCrudForm");
    if (productForm) {
        productForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let productos = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODS)) || [];

            const id = document.getElementById("prodId").value;
            const name = document.getElementById("prodName").value.trim();
            const category = document.getElementById("prodCategory").value;
            const material = document.getElementById("prodMaterial").value.trim();
            const cost = parseFloat(document.getElementById("prodCost").value) || 0;
            const price = parseFloat(document.getElementById("prodPrice").value) || 0;
            const sizesArr = document.getElementById("prodSizes").value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
            const stockTotal = parseInt(document.getElementById("prodStock").value, 10) || 0;
            const desc = document.getElementById("prodDesc").value.trim();
            const imageUrl = document.getElementById("prodImage").value.trim();

            if (!name || sizesArr.length === 0) {
                alert("Completa el nombre de la prenda y al menos una talla.");
                return;
            }

            if (id) {
                const p = productos.find((item) => item.id === id);
                if (p) {
                    p.name = name;
                    p.category = category;
                    p.material = material;
                    p.cost = cost;
                    p.price = price;
                    p.sizes = sizesArr;
                    p.desc = desc;
                    p.image = imageUrl;
                }
            } else {
                const stockObj = {};
                const baseQty = Math.floor(stockTotal / sizesArr.length);
                const resto = stockTotal % sizesArr.length;
                sizesArr.forEach((s, idx) => {
                    stockObj[s] = baseQty + (idx < resto ? 1 : 0);
                });

                const nuevoProd = {
                    id: "prod_" + Date.now(),
                    name,
                    category,
                    material,
                    cost,
                    price,
                    sizes: sizesArr,
                    stock: stockObj,
                    image: imageUrl,
                    desc
                };
                productos.push(nuevoProd);
            }

            localStorage.setItem(STORAGE_KEY_PRODS, JSON.stringify(productos));
            cerrarModalProducto();
            cargarInventarioGeneral();
            alert("¡Inventario actualizado con éxito!");
        });
    }

    // Exportar Inventario a Excel
    const btnExportExcel = document.getElementById("btnExportInventoryExcel");
    if (btnExportExcel) {
        btnExportExcel.addEventListener("click", () => {
            const productos = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODS)) || [];
            if (productos.length === 0) {
                alert("No hay productos en el inventario.");
                return;
            }

            const dataToExport = productos.map((p) => {
                const totalUnits = Object.values(p.stock || {}).reduce((a, b) => a + (Number(b) || 0), 0);
                return {
                    ID: p.id,
                    Prenda: p.name,
                    Categoría: p.category,
                    Material: p.material,
                    "Costo Unitario ($)": p.cost,
                    "Precio Venta ($)": p.price,
                    "Stock Total (Unidades)": totalUnits,
                    "Valor Total Costo ($)": p.cost * totalUnits,
                    "Valor Total Venta ($)": p.price * totalUnits
                };
            });

            const worksheet = XLSX.utils.json_to_sheet(dataToExport);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Inventario General");
            XLSX.writeFile(workbook, "Reporte_Inventario_Moda.xlsx");
        });
    }
});

function cargarInventarioGeneral() {
    const productos = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODS)) || [];
    const tbody = document.getElementById("inventoryManagerTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";

    const totalRefs = productos.length;
    let totalUnits = 0;
    let valCost = 0;
    let valRetail = 0;

    if (productos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="empty-msg">No hay prendas registradas en el inventario.</td></tr>`;
    } else {
        productos.forEach((p) => {
            let pUnits = 0;
            let sizesHtml = "";

            (p.sizes || []).forEach((s) => {
                const qty = Number(p.stock?.[s]) || 0;
                pUnits += qty;
                sizesHtml += `<span class="tenant-badge" style="margin-right:4px;">${s}: <b>${qty}</b></span>`;
            });

            totalUnits += pUnits;
            valCost += (Number(p.cost) || 0) * pUnits;
            valRetail += (Number(p.price) || 0) * pUnits;

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><img src="${p.image || ""}" alt="" style="width:42px; height:42px; border-radius:6px; object-fit:cover;" onerror="this.src='imagenes/portada1.jpg'"></td>
                <td><strong>${p.name}</strong><br><small>${p.category}</small></td>
                <td>${p.material || "N/A"}</td>
                <td>${sizesHtml}</td>
                <td>$${(Number(p.cost) || 0).toLocaleString()}</td>
                <td>$${(Number(p.price) || 0).toLocaleString()}</td>
                <td><strong>${pUnits} un.</strong></td>
                <td>
                    <button class="btn-outline-sm" onclick="editarPrenda('${p.id}')">✏️ Editar</button>
                    <button class="btn-outline-sm" onclick="eliminarPrenda('${p.id}')" style="color:red; border-color:red;">🗑️</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    const refElem = document.getElementById("invTotalRefs");
    const unitsElem = document.getElementById("invTotalUnits");
    const costElem = document.getElementById("invValCost");
    const retailElem = document.getElementById("invValRetail");

    if (refElem) refElem.innerText = totalRefs;
    if (unitsElem) unitsElem.innerText = totalUnits;
    if (costElem) costElem.innerText = `$${valCost.toLocaleString()}`;
    if (retailElem) retailElem.innerText = `$${valRetail.toLocaleString()}`;
}

window.editarPrenda = function (prodId) {
    const productos = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODS)) || [];
    const p = productos.find((item) => item.id === prodId);
    if (!p) return;

    document.getElementById("productModalTitle").innerText = "✏️ Editar Prenda";
    document.getElementById("prodId").value = p.id;
    document.getElementById("prodName").value = p.name;
    document.getElementById("prodCategory").value = p.category;
    document.getElementById("prodMaterial").value = p.material || "";
    document.getElementById("prodCost").value = p.cost;
    document.getElementById("prodPrice").value = p.price;
    document.getElementById("prodSizes").value = (p.sizes || []).join(", ");
    document.getElementById("prodStock").value = Object.values(p.stock || {}).reduce((a, b) => a + (Number(b) || 0), 0);
    document.getElementById("prodDesc").value = p.desc || "";
    document.getElementById("prodImage").value = p.image || "";

    document.getElementById("productFormModal")?.classList.remove("hidden");
};

window.eliminarPrenda = function (prodId) {
    if (confirm("¿Estás seguro de eliminar esta prenda del inventario?")) {
        let productos = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODS)) || [];
        productos = productos.filter((p) => p.id !== prodId);
        localStorage.setItem(STORAGE_KEY_PRODS, JSON.stringify(productos));
        cargarInventarioGeneral();
    }
};