window.addEventListener("load", () => {
  const estado = document.getElementById("estadoChart");
  if (estado) estado.textContent = "⏳ Generando gráficas...";

  if (typeof Chart === "undefined") {
    if (estado) estado.textContent = "❌ Chart.js NO está cargado";
    return;
  }

  // Intenta leer "historial" directo y, si está vacío, busca alguna clave de historial en localStorage
  let rawHistorial = localStorage.getItem("historial");
  let movimientos = [];

  try {
    movimientos = rawHistorial ? JSON.parse(rawHistorial) : [];
  } catch (e) {
    movimientos = [];
  }

  if (!Array.isArray(movimientos) || !movimientos.length) {
    for (let i = 0; i < localStorage.length; i++) {
      const clave = localStorage.key(i);
      if (clave && clave.toLowerCase().includes("historial")) {
        try {
          const candidato = JSON.parse(localStorage.getItem(clave));
          if (Array.isArray(candidato) && candidato.length) {
            movimientos = candidato;
            break;
          }
        } catch (e) {
          // Ignorar claves que no sean JSON válido
        }
      }
    }
  }

  if (!movimientos.length) {
    if (estado) estado.textContent = "⚠️ No hay movimientos registrados en localStorage";
    return;
  }

  let totalIngresos = 0; // Ventas
  let totalEgresos = 0;  // Compras totales

  movimientos.forEach(m => {
    const tipo = String(m.tipo || "").toUpperCase().trim();
    const monto = Number(m.total ?? m.subtotal ?? 0) || 0;

    if (tipo === "VENTA") {
      totalIngresos += monto;
    }
    if (tipo === "COMPRA") {
      totalEgresos += monto;
    }
  }); // fin movimientos.forEach totales

  // --- RESUMEN POR MATERIAL (COMPRAS) ---
  const resumen = {};
  movimientos.forEach(m => {
    const tipo = String(m.tipo || "").toUpperCase().trim();
    if (tipo !== "COMPRA") return;

    const material = String(m.material || "Sin material").trim();
    const dinero = Number(m.total ?? m.subtotal ?? 0) || 0;
    const kilos = Number(m.kilos ?? m.kg ?? 0) || 0;

    if (!resumen[material]) {
      resumen[material] = { dinero: 0, kilos: 0 };
    }
    resumen[material].dinero += dinero;
    resumen[material].kilos += kilos;
  }); // fin movimientos.forEach resumen por material

  const etiquetas = Object.keys(resumen);
  const datosDinero = etiquetas.map(e => resumen[e].dinero);
  const datosKilos = etiquetas.map(e => resumen[e].kilos);

  // --- GRÁFICA 1: GASTOS POR MATERIAL ---
  const canvasGastos = document.getElementById("graficaGastos");
  if (canvasGastos) {
    const previaGastos = Chart.getChart(canvasGastos);
    if (previaGastos) previaGastos.destroy();

    new Chart(canvasGastos, {
      type: "bar",
      data: {
        labels: etiquetas.length ? etiquetas : ["Sin compras"],
        datasets: [{
          label: "Dinero invertido por material ($)",
          data: etiquetas.length ? datosDinero : [0],
          backgroundColor: "rgba(255, 159, 64, 0.7)"
        }]
      },
      options: {
        responsive: true
      }
    });
  } // fin graficaGastos

  // --- GRÁFICA 2: KILOS ---
  const canvasKilos = document.getElementById("graficaKilos");
  if (canvasKilos) {
    const previaKilos = Chart.getChart(canvasKilos);
    if (previaKilos) previaKilos.destroy();

    new Chart(canvasKilos, {
      type: "doughnut",
      data: {
        labels: etiquetas.length ? etiquetas : ["Sin compras"],
        datasets: [{
          label: "Kilos comprados",
          data: etiquetas.length ? datosKilos : [0],
          backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#C9CBCF"]
        }]
      },
      options: {
        responsive: true
      }
    });
  } // fin graficaKilos

  // --- GRÁFICA 3: BALANCE GENERAL ---
  const canvasBalance = document.getElementById("graficaContabilidad");
  if (canvasBalance) {
    const previaBalance = Chart.getChart(canvasBalance);
    if (previaBalance) previaBalance.destroy();

    new Chart(canvasBalance, {
      type: "bar",
      data: {
        labels: ["Ventas (Ingresos)", "Compras (Egresos)"],
        datasets: [{
          label: "Balance ($)",
          data: [totalIngresos, totalEgresos],
          backgroundColor: [
            "rgba(54, 162, 235, 0.7)",
            "rgba(255, 99, 132, 0.7)"
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });
  } // fin graficaContabilidad

  if (estado) {
    estado.textContent = etiquetas.length
      ? "✅ Reporte actualizado"
      : "⚠️ Hay movimientos, pero no se encontraron compras por material";
  }
}); // fin window load