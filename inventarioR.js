document.addEventListener("DOMContentLoaded", () => {
  // === 1. MENÚ RESPONSIVE ===
  const menuToggle = document.getElementById("menu-toggle");
  const navUl = document.querySelector(".navbar nav ul");

  if (menuToggle && navUl) {
    menuToggle.addEventListener("click", () => {
      navUl.classList.toggle("active"); // Asegúrate de tener .active en tu CSS
    });
  }

  // === 2. REFERENCIAS DEL DOM ===
  const formInventario = document.getElementById("formInventario");
  const inputNombre = document.getElementById("nombreProducto");
  const selectCategoria = document.getElementById("categoriaProducto");
  const inputStock = document.getElementById("stockProducto");
  const inputPrecio = document.getElementById("precioProducto");
  const btnGuardar = formInventario.querySelector("button[type='submit']");
  const tablaBody = document.getElementById("tablaInventarioBody");

  // Clave de almacenamiento (puedes cambiarla por tenant si luego manejas IDs de cliente)
  const STORAGE_KEY = "saas_tenant_inventario";

  // Variable para controlar si estamos editando un producto existente
  let codigoEnEdicion = null;

  // === 3. DATOS INICIALES (Base limpia para que el cliente configure) ===
  const inventarioInicial = [
    { codigo: "PROD-001", nombre: "Producto Ejemplo 1", categoria: "carnicos", stock: 0, precio: 0 },
    { codigo: "PROD-002", nombre: "Producto Ejemplo 2", categoria: "cervezas", stock: 0, precio: 0 },
    { codigo: "PROD-003", nombre: "Producto Ejemplo 3", categoria: "refrescos y bebidas", stock: 0, precio: 0 }
  ];

  // Cargar inventario desde localStorage o usar el inicial
  let inventario = JSON.parse(localStorage.getItem(STORAGE_KEY)) || inventarioInicial;

  // === 4. FUNCIONES AUXILIARES ===
  function guardarEnStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventario));
  }

  function formatearMoneda(valor) {
    return "$ " + Number(valor).toLocaleString("es-CO");
  }

  function obtenerEstadoStock(stock) {
    const cantidad = Number(stock);
    if (cantidad === 0) {
      return '<span class="stock-bajo">Sin Stock</span>';
    } else if (cantidad <= 10) {
      return '<span class="stock-bajo">Stock Bajo</span>';
    } else {
      return '<span class="stock-optimo">Óptimo</span>';
    }
  }

  function generarNuevoCodigo() {
    if (inventario.length === 0) return "PROD-001";
    const numeros = inventario.map(item => {
      const partes = item.codigo.split("-");
      return parseInt(partes[1], 10) || 0;
    });
    const maxNum = Math.max(...numeros);
    return `PROD-${String(maxNum + 1).padStart(3, "0")}`;
  }

  // === 5. RENDERIZAR TABLA ===
  function renderizarTabla() {
    tablaBody.innerHTML = "";

    inventario.forEach((prod) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${prod.codigo}</td>
        <td>${prod.nombre}</td>
        <td>${prod.categoria}</td>
        <td>${prod.stock}</td>
        <td>${formatearMoneda(prod.precio)}</td>
        <td>${obtenerEstadoStock(prod.stock)}</td>
        <td style="display: flex; gap: 6px;">
          <button type="button" class="btn btn-editar" data-codigo="${prod.codigo}" style="padding: 4px 8px; font-size: 12px;">Editar</button>
          <button type="button" class="btn btn-eliminar" data-codigo="${prod.codigo}" style="padding: 4px 8px; font-size: 12px; background-color: #c0392b; color: #fff;">Eliminar</button>
        </td>
      `;

      tablaBody.appendChild(tr);
    });
  }

  // === 6. GUARDAR O ACTUALIZAR PRODUCTO ===
  formInventario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    const categoria = selectCategoria.value;
    const stock = parseInt(inputStock.value, 10) || 0;
    const precio = parseFloat(inputPrecio.value) || 0;

    if (!nombre || !categoria) return;

    if (codigoEnEdicion) {
      // Actualizar producto existente
      const index = inventario.findIndex(p => p.codigo === codigoEnEdicion);
      if (index !== -1) {
        inventario[index] = {
          codigo: codigoEnEdicion,
          nombre,
          categoria,
          stock,
          precio
        };
      }
      codigoEnEdicion = null;
      btnGuardar.textContent = "Guardar Producto";
    } else {
      // Crear producto nuevo
      const nuevoProducto = {
        codigo: generarNuevoCodigo(),
        nombre,
        categoria,
        stock,
        precio
      };
      inventario.push(nuevoProducto);
    }

    guardarEnStorage();
    renderizarTabla();
    formInventario.reset();
  });

  // === 7. ACCIONES DE TABLA (EDITAR Y ELIMINAR) ===
  tablaBody.addEventListener("click", (e) => {
    const target = e.target;
    const codigo = target.getAttribute("data-codigo");
    if (!codigo) return;

    // Acción: Editar
    if (target.classList.contains("btn-editar")) {
      const producto = inventario.find(p => p.codigo === codigo);
      if (producto) {
        inputNombre.value = producto.nombre;
        selectCategoria.value = producto.categoria;
        inputStock.value = producto.stock;
        inputPrecio.value = producto.precio;

        codigoEnEdicion = producto.codigo;
        btnGuardar.textContent = `Actualizar (${producto.codigo})`;
        inputNombre.focus();
      }
    }

    // Acción: Eliminar
    if (target.classList.contains("btn-eliminar")) {
      if (confirm(`¿Seguro que deseas eliminar el producto ${codigo}?`)) {
        inventario = inventario.filter(p => p.codigo !== codigo);
        
        // Si justo estaba editando ese producto, resetear el formulario
        if (codigoEnEdicion === codigo) {
          codigoEnEdicion = null;
          btnGuardar.textContent = "Guardar Producto";
          formInventario.reset();
        }

        guardarEnStorage();
        renderizarTabla();
      }
    }
  });

  // Inicializar vista al cargar la página
  renderizarTabla();
});