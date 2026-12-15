/* ==========================================
   GRÁFICAS DE CONTABILIDAD - FERRETERÍA
   ========================================== */

(() => {
  "use strict";

  const ID_CANVAS_BALANCE = "graficaContabilidad";
  const ID_CANVAS_GASTOS = "graficaGastos";
  const ID_CANVAS_UNIDADES = "graficaUnidades";

  const CLAVES_MOVIMIENTOS = [
    "movimientosFerreteria",
    "ventasFerreteria",
    "facturasFerreteria",
    "comprasFerreteria",
    "contabilidadFerreteria"
  ];

  const CLAVE_INVENTARIO = "productosInventarioFerreteria";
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

  function limpiarNumero(valor) {
    if (typeof valor === "number") return Number.isFinite(valor) ? valor : 0;
    if (typeof valor === "string") {
      const normalizado = valor.trim().replace(/\s+/g, "");
      if (!normalizado) return 0;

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

  function formatearMonedaCOP(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(valor);
  }

  function leerArregloStorage(clave) {
    try {
      const raw = localStorage.getItem(clave);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && Array.isArray(parsed.items)) return parsed.items;
      if (parsed && Array.isArray(parsed.productos)) return parsed.productos;
      if (parsed && Array.isArray(parsed.movimientos)) return parsed.movimientos;
      if (parsed && typeof parsed === "object") {
        const vals = Object.values(parsed);
        if (vals.length > 0 && typeof vals[0] === "object") return vals;
      }
    } catch (err) {
      console.error(`[Contabilidad Ferretería] Error leyendo "${clave}":`, err);
    }
    return [];
  }

  function recolectarRegistros() {
    const registros = [];

    for (const clave of CLAVES_MOVIMIENTOS) {
      const lista = leerArregloStorage(clave);
      for (const item of lista) {
        if (item && typeof item === "object") {
          registros.push({ ...item, _origen: clave });
        }
      }
    }

    if (Array.isArray(window.movimientosFerreteria)) {
      for (const item of window.movimientosFerreteria) {
        if (item && typeof item === "object") {
          registros.push({ ...item, _origen: "window.movimientosFerreteria" });
        }
      }
    }

    return registros;
  }

  function normalizarRegistro(reg, idx) {
    const tipoRaw = String(reg?.tipo ?? reg?.movimiento ?? reg?.operacion ?? "").toLowerCase().trim();
    const producto = String(
      reg?.producto ??
      reg?.nombre ??
      reg?.descripcion ??
      reg?.categoria ??
      `Ítem ${idx + 1}`
    ).trim();

    const cantidad = Math.max(
      0,
      limpiarNumero(
        reg?.cantidad ??
        reg?.unidades ??
        reg?.und ??
        reg?.qty ??
        reg?.cant ??
        0
      )
    );

    const precioUnitario = Math.max(
      0,
      limpiarNumero(
        reg?.precio ??
        reg?.precioUnitario ??
        reg?.precio_unitario ??
        reg?.valorUnitario ??
        0
      )
    );

    const costoUnitario = Math.max(
      0,
      limpiarNumero(
        reg?.costo ??
        reg?.costoUnitario ??
        reg?.costo_unitario ??
        reg?.precioCompra ??
        0
      )
    );

    let venta = Math.max(
      0,
      limpiarNumero(
        reg?.venta ??
        reg?.ventas ??
        reg?.totalVenta ??
        reg?.ingreso ??
        reg?.ingresos ??
        0
      )
    );

    let compra = Math.max(
      0,
      limpiarNumero(
        reg?.compra ??
        reg?.compras ??
        reg?.gasto ??
        reg?.gastos ??
        reg?.inversion ??
        reg?.totalCompra ??
        0
      )
    );

    const totalGenerico = Math.max(0, limpiarNumero(reg?.total ?? reg?.subtotal ?? reg?.monto ?? 0));

    if (venta === 0 && (tipoRaw.includes("venta") || tipoRaw.includes("ingreso") || reg?._origen === "ventasFerreteria" || reg?._origen === "facturasFerreteria")) {
      venta = totalGenerico > 0 ? totalGenerico : cantidad * precioUnitario;
    }

    if (compra === 0 && (tipoRaw.includes("compra") || tipoRaw.includes("gasto") || tipoRaw.includes("inversion") || reg?._origen === "comprasFerreteria")) {
      compra = totalGenerico > 0 ? totalGenerico : (costoUnitario > 0 ? cantidad * costoUnitario : cantidad * precioUnitario);
    }

    if (venta === 0 && compra === 0 && totalGenerico > 0) {
      venta = totalGenerico;
    }

    return {
      producto,
      cantidad,
      venta,
      compra
    };
  }

  function calcularBalance(registros) {
    let totalVentas = 0;
    let totalCompras = 0;

    for (const r of registros) {
      totalVentas += r.venta;
      totalCompras += r.compra;
    }

    // Respaldo con inventario si aún no hay movimientos de caja/compras registrados
    if (totalVentas === 0 && totalCompras === 0) {
      const inventario = leerArregloStorage(CLAVE_INVENTARIO);
      for (const prod of inventario) {
        const cant = Math.max(0, limpiarNumero(prod?.stock ?? prod?.cantidad ?? 0));
        const costo = Math.max(0, limpiarNumero(prod?.costo ?? prod?.precio ?? prod?.valor ?? 0));
        const directo = Math.max(0, limpiarNumero(prod?.valorTotal ?? prod?.subtotal ?? 0));
        totalCompras += directo > 0 ? directo : cant * costo;
      }
    }

    const utilidadReal = totalVentas - totalCompras;

    return {
      totalVentas,
      totalCompras,
      utilidadReal
    };
  }

  function acumularPorProducto(registros, campo) {
    const mapa = new Map();

    for (const r of registros) {
      const val = Math.max(0, limpiarNumero(r[campo]));
      if (val <= 0) continue;
      mapa.set(r.producto, (mapa.get(r.producto) || 0) + val);
    }

    // Si se piden gastos y no hay compras registradas, usar valor de inventario como respaldo
    if (mapa.size === 0 && campo === "compra") {
      const inventario = leerArregloStorage(CLAVE_INVENTARIO);
      for (let i = 0; i < inventario.length; i++) {
        const prod = inventario[i];
        const nombre = String(prod?.nombre ?? prod?.producto ?? `Producto ${i + 1}`).trim();
        const cant = Math.max(0, limpiarNumero(prod?.stock ?? prod?.cantidad ?? 0));
        const costo = Math.max(0, limpiarNumero(prod?.costo ?? prod?.precio ?? prod?.valor ?? 0));
        const directo = Math.max(0, limpiarNumero(prod?.valorTotal ?? prod?.subtotal ?? 0));
        const total = directo > 0 ? directo : cant * costo;
        if (total > 0) {
          mapa.set(nombre, (mapa.get(nombre) || 0) + total);
        }
      }
    }

    // Si se piden unidades movidas y no hay movimientos, usar stock actual como respaldo
    if (mapa.size === 0 && campo === "cantidad") {
      const inventario = leerArregloStorage(CLAVE_INVENTARIO);
      for (let i = 0; i < inventario.length; i++) {
        const prod = inventario[i];
        const nombre = String(prod?.nombre ?? prod?.producto ?? `Producto ${i + 1}`).trim();
        const cant = Math.max(0, limpiarNumero(prod?.stock ?? prod?.cantidad ?? 0));
        if (cant > 0) {
          mapa.set(nombre, (mapa.get(nombre) || 0) + cant);
        }
      }
    }

    const ordenados = Array.from(mapa.entries())
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value);

    if (ordenados.length <= 8) return ordenados;

    const top = ordenados.slice(0, 8);
    const resto = ordenados.slice(8).reduce((acc, item) => acc + item.value, 0);
    top.push({
      label: `Otros (${ordenados.length - 8})`,
      value: resto
    });
    return top;
  }

  function destruirInstancia(canvasId) {
    const previa = INSTANCIAS.get(canvasId);
    if (previa) {
      previa.destroy();
      INSTANCIAS.delete(canvasId);
    }
  }

  function renderizarBalance(balance) {
    const canvas = document.getElementById(ID_CANVAS_BALANCE);
    if (!canvas || typeof Chart === "undefined") return;

    destruirInstancia(ID_CANVAS_BALANCE);

    const valores = [balance.totalVentas, balance.totalCompras, balance.utilidadReal];
    const colores = [
      "#059669",
      "#dc2626",
      balance.utilidadReal >= 0 ? "#2563eb" : "#d97706"
    ];

    const chart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: ["Ventas", "Compras / Gastos", "Utilidad Real"],
        datasets: [
          {
            label: "Monto (COP)",
            data: valores,
            backgroundColor: colores,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2.1,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label(ctx) {
                return formatearMonedaCOP(Number(ctx.parsed?.y) || 0);
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback(valor) {
                return formatearMonedaCOP(Number(valor) || 0);
              }
            }
          }
        }
      }
    });

    INSTANCIAS.set(ID_CANVAS_BALANCE, chart);
  }

  function renderizarBarrasProducto(canvasId, datos, esMoneda, etiquetaSerie) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return;

    destruirInstancia(canvasId);

    const labels = datos.length > 0 ? datos.map((d) => d.label) : ["Sin registros"];
    const values = datos.length > 0 ? datos.map((d) => d.value) : [0];
    const colors = labels.map((_, i) => PALETA[i % PALETA.length]);

    const chart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: etiquetaSerie,
            data: values,
            backgroundColor: colors,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2.1,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label(ctx) {
                const val = Number(ctx.parsed?.y) || 0;
                return esMoneda ? formatearMonedaCOP(val) : `${val} und.`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback(valor) {
                const n = Number(valor) || 0;
                return esMoneda ? formatearMonedaCOP(n) : `${n}`;
              }
            }
          }
        }
      }
    });

    INSTANCIAS.set(canvasId, chart);
  }

  function renderizarTodo() {
    const crudos = recolectarRegistros();
    const registros = crudos.map(normalizarRegistro);
    const balance = calcularBalance(registros);
    const gastos = acumularPorProducto(registros, "compra");
    const unidades = acumularPorProducto(registros, "cantidad");

    renderizarBalance(balance);
    renderizarBarrasProducto(ID_CANVAS_GASTOS, gastos, true, "Compras / Gastos (COP)");
    renderizarBarrasProducto(ID_CANVAS_UNIDADES, unidades, false, "Unidades");
  }

  window.actualizarGraficasContabilidadFerreteria = renderizarTodo;

  document.addEventListener("DOMContentLoaded", renderizarTodo);
})();