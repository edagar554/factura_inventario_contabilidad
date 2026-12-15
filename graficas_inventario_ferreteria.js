/* ==========================================
   GRÁFICAS DE INVENTARIO - FERRETERÍA
   ========================================== */

(() => {
  "use strict";

  const CLAVE_INVENTARIO = "productosInventarioFerreteria";
  const ID_CANVAS_STOCK = "graficaStock";
  const ID_CANVAS_VALOR = "graficaValor";

  const INSTANCIAS = new Map();

  const PALETA = [
    "#2563eb",
    "#d97706",
    "#059669",
    "#dc2626",
    "#7c3aed",
    "#0891b2",
    "#ca8a04",
    "#4b5563"
  ];

  function leerInventarioFerreteria() {
    if (Array.isArray(window.productosInventarioFerreteria) && window.productosInventarioFerreteria.length > 0) {
      return window.productosInventarioFerreteria;
    }

    try {
      const raw = localStorage.getItem(CLAVE_INVENTARIO);
      if (!raw) return [];
      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed)) return parsed;
      if (parsed && Array.isArray(parsed.productos)) return parsed.productos;
      if (parsed && typeof parsed === "object") {
        const valores = Object.values(parsed);
        if (valores.length > 0 && typeof valores[0] === "object") return valores;
      }
    } catch (err) {
      console.error("[Ferretería] Error al leer productosInventarioFerreteria:", err);
    }

    return [];
  }

  function limpiarNumero(valor) {
    if (typeof valor === "number") return Number.isFinite(valor) ? valor : 0;
    if (typeof valor === "string") {
      const normalizado = valor.trim().replace(/\s+/g, "");
      if (!normalizado) return 0;

      // Soporta formatos como "1.250,50" o "1,250.50" o "1500"
      let limpio = normalizado.replace(/[^0-9.,-]/g, "");
      if (limpio.includes(",") && limpio.includes(".")) {
        if (limpio.lastIndexOf(",") > limpio.lastIndexOf(".")) {
          limpio = limpio.replace(/\./g, "").replace(",", ".");
        } else {
          limpio = limpio.replace(/,/g, "");
        }
      } else if (limpio.includes(",")) {
        const partes = limpio.split(",");
        limpio = partes[partes.length - 1].length === 3 && partes.length === 2
          ? limpio.replace(",", "")
          : limpio.replace(",", ".");
      }

      const num = Number(limpio);
      return Number.isFinite(num) ? num : 0;
    }
    return 0;
  }

  function normalizarItem(item, index) {
    const nombre = String(
      item?.nombre ??
      item?.producto ??
      item?.descripcion ??
      item?.nombreProducto ??
      item?.name ??
      `Producto ${index + 1}`
    ).trim();

    const stock = Math.max(
      0,
      limpiarNumero(
        item?.stock ??
        item?.stockActual ??
        item?.cantidad ??
        item?.cant ??
        item?.existencias ??
        item?.unidades ??
        item?.saldo ??
        item?.disponible ??
        item?.qty ??
        0
      )
    );

    const precio = Math.max(
      0,
      limpiarNumero(
        item?.precio ??
        item?.precioVenta ??
        item?.precio_unitario ??
        item?.precioUnitario ??
        item?.valor ??
        item?.costo ??
        0
      )
    );

    const valorDirecto = limpiarNumero(item?.valorTotal ?? item?.subtotal ?? 0);
    const valorInventario = valorDirecto > 0 ? valorDirecto : stock * precio;

    return {
      nombre,
      stock,
      precio,
      valorInventario
    };
  }

  function destruirInstancia(canvasId) {
    const previa = INSTANCIAS.get(canvasId);
    if (previa) {
      previa.destroy();
      INSTANCIAS.delete(canvasId);
    }
  }

  function setEstado(mensaje) {
    const el = document.getElementById("estadoChart") || document.querySelector(".estado-chart");
    if (el) {
      el.textContent = mensaje;
    }
  }

  function agruparTop(items, campoValor, maximo = 8, etiquetaOtros = "Otros") {
    const filtrados = items
      .filter((item) => item[campoValor] > 0)
      .sort((a, b) => b[campoValor] - a[campoValor]);

    if (filtrados.length <= maximo) {
      return filtrados.map((item) => ({
        label: item.nombre,
        value: item[campoValor]
      }));
    }

    const visibles = filtrados.slice(0, maximo).map((item) => ({
      label: item.nombre,
      value: item[campoValor]
    }));

    const sumaResto = filtrados
      .slice(maximo)
      .reduce((acc, item) => acc + item[campoValor], 0);

    visibles.push({
      label: `${etiquetaOtros} (${filtrados.length - maximo})`,
      value: sumaResto
    });

    return visibles;
  }

  function formatearMonedaCOP(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(valor);
  }

  function crearGraficaPastel(canvasId, datos, esMoneda) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return;

    destruirInstancia(canvasId);

    if (!Array.isArray(datos) || datos.length === 0) return;

    const labels = datos.map((d) => d.label);
    const values = datos.map((d) => d.value);
    const colors = labels.map((_, idx) => PALETA[idx % PALETA.length]);

    const chart = new Chart(canvas.getContext("2d"), {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderColor: "#ffffff",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.15,
        animation: {
          duration: 300
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 14,
              padding: 12
            }
          },
          tooltip: {
            callbacks: {
              label(ctx) {
                const label = ctx.label || "";
                const val = Number(ctx.parsed) || 0;
                const total = ctx.dataset.data.reduce((a, b) => a + (Number(b) || 0), 0);
                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : "0.0";
                const textoVal = esMoneda ? formatearMonedaCOP(val) : `${val} und.`;
                return `${label}: ${textoVal} (${pct}%)`;
              }
            }
          }
        }
      }
    });

    INSTANCIAS.set(canvasId, chart);
  }

  function renderizarTodo() {
    const crudos = leerInventarioFerreteria();
    const productos = crudos.map(normalizarItem);

    if (productos.length === 0) {
      setEstado("Sin datos de inventario de ferretería cargados todavía.");
      return;
    }

    const datosStock = agruparTop(productos, "stock", 8, "Otros");
    const datosValor = agruparTop(productos, "valorInventario", 8, "Otros");

    if (datosStock.length === 0 && datosValor.length === 0) {
      setEstado(`Se encontraron ${productos.length} producto(s), pero todos tienen stock y valor en 0.`);
      return;
    }

    setEstado(
      `Inventario cargado: ${productos.length} producto(s) | Con stock: ${datosStock.length} | Con valor: ${datosValor.length}`
    );

    crearGraficaPastel(ID_CANVAS_STOCK, datosStock, false);
    crearGraficaPastel(ID_CANVAS_VALOR, datosValor, true);
  }

  window.actualizarGraficasFerreteria = renderizarTodo;

  document.addEventListener("DOMContentLoaded", renderizarTodo);
})();