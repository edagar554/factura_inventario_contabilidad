document.addEventListener("DOMContentLoaded", () => {
  if (typeof Chart === "undefined") {
    console.error("Chart.js no está disponible. Revisa la conexión o el script CDN.");
    return;
  }

  const selectPeriodo = document.getElementById("filtro-periodo");
  const canvases = {
    ingresosGastos: document.getElementById("chart-ingresos-gastos"),
    gastosCategoria: document.getElementById("chart-gastos-categoria"),
    utilidadEvolucion: document.getElementById("chart-utilidad-evolucion"),
  };

  if (
    !canvases.ingresosGastos ||
    !canvases.gastosCategoria ||
    !canvases.utilidadEvolucion
  ) {
    console.error("No se encontraron todos los elementos <canvas> en el HTML.");
    return;
  }

  const charts = {
    ingresosGastos: null,
    gastosCategoria: null,
    utilidadEvolucion: null,
  };

  // Datos de ejemplo por período (se usan si aún no conectas datos reales)
  const datosEjemploPorPeriodo = {
    mes_actual: {
      ingresos: 4850000,
      gastos: 3120000,
      categorias: {
        labels: ["Proveedores / Mercancía", "Servicios públicos", "Arriendo", "Empaques y aseo", "Otros"],
        valores: [1950000, 320000, 650000, 110000, 90000],
      },
      evolucion: {
        labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4"],
        utilidad: [340000, 410000, 490000, 490000],
      },
    },
    ultimos_3_meses: {
      ingresos: 14200000,
      gastos: 9450000,
      categorias: {
        labels: ["Proveedores / Mercancía", "Servicios públicos", "Arriendo", "Empaques y aseo", "Otros"],
        valores: [6100000, 940000, 1950000, 280000, 180000],
      },
      evolucion: {
        labels: ["Mes anterior -2", "Mes anterior -1", "Mes actual"],
        utilidad: [1420000, 1600000, 1730000],
      },
    },
    anio_actual: {
      ingresos: 54800000,
      gastos: 36900000,
      categorias: {
        labels: ["Proveedores / Mercancía", "Servicios públicos", "Arriendo", "Empaques y aseo", "Otros"],
        valores: [23800000, 3700000, 7800000, 950000, 650000],
      },
      evolucion: {
        labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov"],
        utilidad: [1200000, 1350000, 1480000, 1520000, 1610000, 1590000, 1720000, 1680000, 1750000, 1810000, 1730000],
      },
    },
    todo: {
      ingresos: 89300000,
      gastos: 60100000,
      categorias: {
        labels: ["Proveedores / Mercancía", "Servicios públicos", "Arriendo", "Empaques y aseo", "Otros"],
        valores: [39200000, 5900000, 12400000, 1550000, 1050000],
      },
      evolucion: {
        labels: ["2024 Q3", "2024 Q4", "2025 Q1", "2025 Q2", "2025 Q3", "2026"],
        utilidad: [3100000, 3650000, 4100000, 4450000, 4800000, 9100000],
      },
    },
  };

  function obtenerDatos(periodo) {
    // Si ya tienes una función global para cargar transacciones/resumen, puedes conectarla aquí.
    // Ejemplo: if (typeof window.obtenerResumenContable === "function") return window.obtenerResumenContable(periodo);
    return datosEjemploPorPeriodo[periodo] || datosEjemploPorPeriodo.mes_actual;
  }

  function destruirGraficos() {
    Object.keys(charts).forEach((key) => {
      if (charts[key]) {
        charts[key].destroy();
        charts[key] = null;
      }
    });
  }

  function renderizarGraficos(periodo) {
    const datos = obtenerDatos(periodo);
    destruirGraficos();

    // 1. Ingresos vs. Gastos (Barras)
    charts.ingresosGastos = new Chart(canvases.ingresosGastos, {
      type: "bar",
      data: {
        labels: ["Ingresos", "Gastos"],
        datasets: [
          {
            label: "Total ($)",
            data: [datos.ingresos, datos.gastos],
            backgroundColor: ["#16a34a", "#dc2626"],
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });

    // 2. Gastos por Categoría (Dona)
    charts.gastosCategoria = new Chart(canvases.gastosCategoria, {
      type: "doughnut",
      data: {
        labels: datos.categorias.labels,
        datasets: [
          {
            data: datos.categorias.valores,
            backgroundColor: ["#2563eb", "#f59e0b", "#8b5cf6", "#06b6d4", "#64748b"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom" },
        },
      },
    });

    // 3. Evolución de Utilidad Neta (Línea)
    charts.utilidadEvolucion = new Chart(canvases.utilidadEvolucion, {
      type: "line",
      data: {
        labels: datos.evolucion.labels,
        datasets: [
          {
            label: "Utilidad Neta ($)",
            data: datos.evolucion.utilidad,
            borderColor: "#0f766e",
            backgroundColor: "rgba(15, 118, 110, 0.15)",
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }

  // Render inicial y cambio de filtro
  renderizarGraficos(selectPeriodo ? selectPeriodo.value : "mes_actual");

  if (selectPeriodo) {
    selectPeriodo.addEventListener("change", (e) => {
      renderizarGraficos(e.target.value);
    });
  }
});