document.addEventListener("DOMContentLoaded", () => {
  const CLAVE_INVENTARIO = "productosInventarioMiscelanea";
  const UMBRAL_BAJO_STOCK = 5;

  // Referencias al DOM
  const btnNuevoProducto = document.getElementById("btn-nuevo-producto");
  const btnGenerarCodigo = document.getElementById("btn-generar-codigo");
  const btnCancelarModal = document.getElementById("btn-cancelar-modal");
  const modalProducto = document.getElementById("modal-producto");
  const formProducto = document.getElementById("form-producto");
  const modalTitulo = document.getElementById("modal-titulo");

  const inputBuscar = document.getElementById("buscar-producto");
  const selectFiltroCategoria = document.getElementById("filtrar-categoria");

  const statTotalProd = document.getElementById("stat-total-prod");
  const statBajoStock = document.getElementById("stat-bajo-stock");
  const statValorTotal = document.getElementById("stat-valor-total");
  const tbodyInventario = document.getElementById("tabla-inventario-body");

  const inputCodigo = document.getElementById("prod-codigo-barras");
  const inputNombre = document.getElementById("prod-nombre");
  const selectProdCategoria = document.getElementById("prod-categoria");
  const inputPrecioCompra = document.getElementById("prod-precio-compra");
  const inputPrecioVenta = document.getElementById("prod-precio");
  const inputStock = document.getElementById("prod-stock");

  let productos = cargarProductos();
  let idEditando = null;

  function cargarProductos() {
    try {
      const raw = localStorage.getItem(CLAVE_INVENTARIO);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Error cargando inventario de miscelánea:", error);
      return [];
    }
  }

  function guardarProductos() {
    localStorage.setItem(CLAVE_INVENTARIO, JSON.stringify(productos));
  }

  function formatearMoneda(monto) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(monto) || 0);
  }

  function escaparHTML(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function generarCodigoInterno() {
    const sufijo = Math.floor(100000 + Math.random() * 900000);
    return `MIS-${sufijo}`;
  }

  function sincronizarFiltroCategorias() {
    if (!selectFiltroCategoria) return;

    const valorActual = selectFiltroCategoria.value;
    const categoriasBase = ["general", "papeleria", "regalos", "variedades", "juguetes", "aseo"];
    const categoriasGuardadas = productos
      .map((p) => String(p.categoria || "").trim().toLowerCase())
      .filter(Boolean);

    const todas = Array.from(new Set([...categoriasBase, ...categoriasGuardadas]));

    selectFiltroCategoria.innerHTML = `<option value="">Todas las categorías</option>`;
    todas.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      selectFiltroCategoria.appendChild(option);
    });

    if (valorActual && todas.includes(valorActual)) {
      selectFiltroCategoria.value = valorActual;
    }
  }

  function abrirModal(modo = "nuevo", producto = null) {
    if (!modalProducto || !formProducto) return;

    formProducto.reset();

    if (modo === "editar" && producto) {
      idEditando = producto.id;
      if (modalTitulo) modalTitulo.textContent = "Editar Producto de Miscelánea";
      if (inputCodigo) inputCodigo.value = producto.codigo || "";
      if (inputNombre) inputNombre.value = producto.nombre || "";
      if (selectProdCategoria) selectProdCategoria.value = producto.categoria || "general";
      if (inputPrecioCompra) inputPrecioCompra.value = Number(producto.precioCompra) || 0;
      if (inputPrecioVenta) inputPrecioVenta.value = Number(producto.precio) || 0;
      if (inputStock) inputStock.value = Number(producto.stock) || 0;
    } else {
      idEditando = null;
      if (modalTitulo) modalTitulo.textContent = "Registrar Nuevo Producto";
      if (selectProdCategoria) selectProdCategoria.value = "general";
      if (inputPrecioCompra) inputPrecioCompra.value = "0";
      if (inputStock) inputStock.value = "0";
    }

    try {
      if (typeof modalProducto.showModal === "function") {
        modalProducto.showModal();
      } else {
        modalProducto.setAttribute("open", "");
      }
    } catch (_) {
      modalProducto.setAttribute("open", "");
    }
    modalProducto.classList.add("modal-abierto");

    setTimeout(() => {
      if (inputCodigo) inputCodigo.focus();
    }, 50);
  }

  function cerrarModal() {
    if (!modalProducto) return;
    try {
      if (typeof modalProducto.close === "function" && modalProducto.open) {
        modalProducto.close();
      }
    } catch (_) {
      // Ignorar si ya estaba cerrado
    }
    modalProducto.removeAttribute("open");
    modalProducto.classList.remove("modal-abierto");
    idEditando = null;
  }

  function eliminarProducto(idProd) {
    const prod = productos.find((p) => String(p.id) === String(idProd));
    if (!prod) return;

    const ok = confirm(`¿Seguro que deseas eliminar "${prod.nombre}"?`);
    if (!ok) return;

    productos = productos.filter((p) => String(p.id) !== String(idProd));
    guardarProductos();
    renderizarTodo();
  }

  function actualizarEstadisticas() {
    const totalProd = productos.length;
    const bajoStock = productos.filter((p) => (Number(p.stock) || 0) <= UMBRAL_BAJO_STOCK).length;
    const valorTotal = productos.reduce((acc, p) => {
      const precio = Number(p.precio) || 0;
      const stock = Number(p.stock) || 0;
      return acc + precio * stock;
    }, 0);

    if (statTotalProd) statTotalProd.textContent = String(totalProd);
    if (statBajoStock) statBajoStock.textContent = String(bajoStock);
    if (statValorTotal) statValorTotal.textContent = formatearMoneda(valorTotal);
  }

  function obtenerEstadoStock(stock) {
    if (stock <= 0) {
      return { texto: "Sin stock", clase: "estado-agotado" };
    }
    if (stock <= UMBRAL_BAJO_STOCK) {
      return { texto: "Bajo stock", clase: "estado-bajo" };
    }
    return { texto: "Disponible", clase: "estado-ok" };
  }

  function renderizarTabla() {
    if (!tbodyInventario) return;

    productos = cargarProductos();
    const termino = (inputBuscar?.value || "").trim().toLowerCase();
    const categoriaSel = (selectFiltroCategoria?.value || "").trim().toLowerCase();

    const filtrados = productos.filter((p) => {
      const codigo = String(p.codigo || "").toLowerCase();
      const nombre = String(p.nombre || "").toLowerCase();
      const categoria = String(p.categoria || "general").toLowerCase();

      const cumpleTexto = !termino || codigo.includes(termino) || nombre.includes(termino);
      const cumpleCategoria = !categoriaSel || categoria === categoriaSel;
      return cumpleTexto && cumpleCategoria;
    });

    tbodyInventario.innerHTML = "";

    if (filtrados.length === 0) {
      tbodyInventario.innerHTML = `
        <tr>
          <td colspan="8">No hay productos registrados en el inventario de miscelánea.</td>
        </tr>
      `;
      return;
    }

    filtrados.forEach((prod) => {
      const stock = Number(prod.stock) || 0;
      const estado = obtenerEstadoStock(stock);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escaparHTML(prod.codigo || "-")}</td>
        <td>${escaparHTML(prod.nombre || "Sin nombre")}</td>
        <td>${escaparHTML(prod.categoria || "general")}</td>
        <td>${formatearMoneda(prod.precioCompra)}</td>
        <td>${formatearMoneda(prod.precio)}</td>
        <td>${stock}</td>
        <td><span class="badge-estado ${estado.clase}">${estado.texto}</span></td>
        <td class="acciones-celda">
          <button type="button" class="btn-secondary btn-editar">✏️ Editar</button>
          <button type="button" class="btn-secondary btn-eliminar">🗑️ Eliminar</button>
        </td>
      `;

      tr.querySelector(".btn-editar").addEventListener("click", () => abrirModal("editar", prod));
      tr.querySelector(".btn-eliminar").addEventListener("click", () => eliminarProducto(prod.id));
      tbodyInventario.appendChild(tr);
    });
  }

  function renderizarTodo() {
    sincronizarFiltroCategorias();
    actualizarEstadisticas();
    renderizarTabla();
  }

  // Eventos del modal y formulario
  if (btnNuevoProducto) {
    btnNuevoProducto.addEventListener("click", () => abrirModal("nuevo"));

    }

  if (btnGenerarCodigo) {
    btnGenerarCodigo.addEventListener("click", () => {
      if (inputCodigo) {
        inputCodigo.value = generarCodigoInterno();
        if (inputNombre) inputNombre.focus();
      }
    });
  }

 if (btnCancelarModal) {
    btnCancelarModal.addEventListener("click", cerrarModal);
  }

  if (modalProducto) {
    modalProducto.addEventListener("cancel", (event) => {
      event.preventDefault();
      cerrarModal();
    });
  }

  function guardarProductoDesdeFormulario(event) {
    event.preventDefault();

    const codigo = (inputCodigo?.value || "").trim() || generarCodigoInterno();
    const nombre = (inputNombre?.value || "").trim();
    const categoria = (selectProdCategoria?.value || "general").trim().toLowerCase();
    const precioCompra = Math.max(0, Number(inputPrecioCompra?.value) || 0);
    const precio = Math.max(0, Number(inputPrecioVenta?.value) || 0);
    const stock = Math.max(0, Math.floor(Number(inputStock?.value) || 0));

    if (!nombre) {
      alert("Por favor ingresa el nombre del producto.");
      if (inputNombre) inputNombre.focus();
      return;
    }

    if (idEditando !== null) {
      productos = productos.map((prod) => {
        if (String(prod.id) !== String(idEditando)) return prod;
        return {
          ...prod,
          codigo,
          nombre,
          categoria,
          precioCompra,
          precio,
          stock,
          actualizadoEn: new Date().toISOString()
        };
      });
    } else {
      const nuevoProducto = {
        id: `prod_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        codigo,
        nombre,
        categoria,
        precioCompra,
        precio,
        stock,
        creadoEn: new Date().toISOString()
      };
      productos.unshift(nuevoProducto);
    }

    guardarProductos();
    cerrarModal();
    renderizarTodo();
  }
  // --- Fin guardarProductoDesdeFormulario ---

  if (formProducto) {
    formProducto.addEventListener("submit", guardarProductoDesdeFormulario);
  }

  if (inputBuscar) {
    inputBuscar.addEventListener("input", renderizarTabla);
  }

  if (selectFiltroCategoria) {
    selectFiltroCategoria.addEventListener("change", renderizarTodo);
  }

  // Renderizado inicial al cargar la página
  renderizarTodo();
});
// --- Fin DOMContentLoaded ---