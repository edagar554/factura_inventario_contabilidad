(() => {
  const CHARTS = {};

  function obtenerClaveTenant(baseKey) {
    // Si auth-tenant.js expone un tenant activo, úsalo; si no, cae a la clave base
    const tenantId =
      window.tenantActual?.id ||
      window.AUTH_TENANT?.tenantId ||
      localStorage.getItem("tenantActivo") ||
      "";
    return tenantId ? `${baseKey}_${tenantId}` : baseKey;
  }

  function leerTransacciones() {
    const clavesPosibles = [
      obtenerClaveTenant("transaccionesAbarrotes"),
      "transaccionesAbarrotes",
      obtenerClaveTenant("contabilidad_abarrotes"),
      "contabilidad_abarrotes"
    ];

    for (const clave of clavesPosibles) {
      try {
        const raw = localStorage.getItem(clave);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
        if (Array.isArray(parsed?.transacciones)) return parsed.transacciones;
      } catch (err) {
        console.warn("No se pudo parsear la clave:", clave, err);
      }
    }
    return [];
  }

  function filtrarPorPeriodo(transacciones, periodo) {
    if (periodo === "todo") return transacciones;

    const ahora = new Date();
    const inicioMesActual = new Date(ahora.getFullYear(), ahora.getMonth(), 1);

    if (periodo === "mes_actual") {
      return transacciones.filter((t) => new Date(t.fecha) >= inicioMesActual);
    }

    if (periodo === "ultimos_3_meses") {
      const limite3Meses = new Date(ahora.getFullYear(), ahora.getMonth() - 2, 1);
      return transacciones.filter((t) => new Date(t.fecha) >= limite3Meses);
    }

    if (periodo === "anio_actual") {
      const inicioAnio = new Date(ahora.getFullYear(), 0, 1);
      return transacciones.filter((t) => new Date(t.fecha) >= inicioAnio);
    }

    return transacciones;
  }

  function destruirGrafico(id) {
    if (CHARTS[id]) {
      CHARTS[id].destroy();
      delete CHARTS[id];
    }
  }

  function renderizarGraficos() {
    if (typeof Chart === "undefined") {
      console.error("Chart.js no está cargado. Revisa el <script> de Chart.js en el HTML.");
      return;
    }

    const filtroEl = document.getElementById("filtro-periodo");
    const periodo = filtroEl ? filtroEl.value : "todo";
    const todas = leerTransacciones();
    const datos = filtrarPorPeriodo(todas, periodo);

    let totalIngresos = 0;
    let totalGastos = 0;
    const gastosPorCategoria = {};
    const saldoPorMes = {};

    datos.forEach((tx) => {
      const monto = Math.abs(Number(tx.monto) || 0);
      const tipo = String(tx.tipo || "").toLowerCase();
      const categoria = tx.categoria || "General";

      const fechaObj = tx.fecha ? new Date(tx.fecha) : new Date();
      const claveMes = isNaN(fechaObj.getTime())
        ? "Sin fecha"
        : `${fechaObj.getFullYear()}-${String(fechaObj.getMonth() + 1).padStart(2, "0")}`;

      if (!saldoPorMes[claveMes]) {
        saldoPorMes[claveMes] = { ingresos: 0, gastos: 0 };
      }

      if (tipo === "ingreso" || tipo === "venta") {
        totalIngresos += monto;
        saldoPorMes[claveMes].ingresos += monto;
      } else {
        totalGastos += monto;
        saldoPorMes[claveMes].gastos += monto;
        gastosPorCategoria[categoria] = (gastosPorCategoria[categoria] || 0) + monto;
      }
    });

    const utilidadNeta = totalIngresos - totalGastos;

    // 1. Ingresos vs Gastos vs Utilidad Neta
    destruirGrafico("chart-ingresos-gastos");
    const ctxResumen = document.getElementById("chart-ingresos-gastos");
    if (ctxResumen) {
      CHARTS["chart-ingresos-gastos"] = new Chart(ctxResumen, {
        type: "bar",
        data: {
          labels: ["Ingresos", "Gastos", "Utilidad Neta"],
          datasets: [
            {
              label: "Monto ($)",
              data: [totalIngresos, totalGastos, utilidadNeta],
              backgroundColor: ["#16a34a", "#dc2626", "#0284c7"],
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }

    // 2. Gastos por categoría
    destruirGrafico("chart-gastos-categoria");
    const ctxCategorias = document.getElementById("chart-gastos-categoria");
    const categoriasLabels = Object.keys(gastosPorCategoria);
    const categoriasValores = Object.values(gastosPorCategoria);

    if (ctxCategorias) {
      CHARTS["chart-gastos-categoria"] = new Chart(ctxCategorias, {
        type: "doughnut",
        data: {
          labels: categoriasLabels.length ? categoriasLabels : ["Sin gastos"],
          datasets: [
            {
              label: "Gastos ($)",
              data: categoriasValores.length ? categoriasValores : [0],
              backgroundColor: [
                "#ef4444",
                "#f97316",
                "#eab308",
                "#8b5cf6",
                "#06b6d4",
                "#64748b"
              ]
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }

    // 3. Evolución mensual de utilidad neta
    destruirGrafico("chart-utilidad-evolucion");
    const ctxEvolucion = document.getElementById("chart-utilidad-evolucion");
    const mesesOrdenados = Object.keys(saldoPorMes).sort();
    const utilidadMensual = mesesOrdenados.map(
      (mes) => saldoPorMes[mes].ingresos - saldoPorMes[mes].gastos
    );

    if (ctxEvolucion) {
      CHARTS["chart-utilidad-evolucion"] = new Chart(ctxEvolucion, {
        type: "line",
        data: {
          labels: mesesOrdenados.length ? mesesOrdenados : ["Sin datos"],
          datasets: [
            {
              label: "Utilidad Neta ($)",
              data: utilidadMensual.length ? utilidadMensual : [0],
              borderColor: "#0284c7",
              backgroundColor: "rgba(2, 132, 199, 0.15)",
              fill: true,
              tension: 0.3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    const filtroEl = document.getElementById("filtro-periodo");
    if (filtroEl) {
      filtroEl.addEventListener("change", renderizarGraficos);
    }
    renderizarGraficos();
  });
})();