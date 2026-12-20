window.onload = function () {
  // 1. Obtener datos sincronizados con las llaves seguras de REDCOO (con respaldo)
  const materiales = JSON.parse(localStorage.getItem("redcoo_materialesGuardados") || localStorage.getItem("materialesGuardados")) || {};
  const totalIngresos = Number(localStorage.getItem("redcoo_totalIngresos") || localStorage.getItem("totalVentas")) || 0;
  const totalEgresos  = Number(localStorage.getItem("redcoo_totalEgresos") || localStorage.getItem("totalCompras")) || 0;

  // 2. Preparar arrays para las etiquetas y los datos de materiales
  const etiquetas = [];
  const gastos = [];
  const kilos = [];

  Object.keys(materiales).forEach(nombre => {
    etiquetas.push(nombre);
    // Tomamos el gasto total invertido o calculamos kilos * precio promedio si aplica
    const gastoMat = materiales[nombre].totalInvertido || (materiales[nombre].kilos * (materiales[nombre].precio || 0)) || 0;
    gastos.push(gastoMat);
    kilos.push(materiales[nombre].kilos || 0);
  });

  // 3. GRÁFICA 1: Balance General (Ventas vs Compras)
  const elContabilidad = document.getElementById("graficaContabilidad");
  if (elContabilidad) {
    new Chart(elContabilidad, {
      type: "bar",
      data: {
        labels: ["Ingresos (Ventas)", "Egresos (Compras)", "Saldo Actual"],
        datasets: [{
          label: "Monto ($)",
          data: [totalIngresos, totalEgresos, totalIngresos - totalEgresos],
          backgroundColor: ["#10b981", "#ef4444", "#0284c7"],
          borderColor: ["#059669", "#dc2626", "#015a8a"],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } }
      }
    });
  }

  // 4. GRÁFICA 2: Gasto total por material (Compras)
  const elGastos = document.getElementById("graficaGastos");
  if (elGastos) {
    new Chart(elGastos, {
      type: "bar",
      data: {
        labels: etiquetas,
        datasets: [{
          label: "Gasto Total ($)",
          data: gastos,
          backgroundColor: "#f59e0b",
          borderColor: "#d97706",
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  // 5. GRÁFICA 3: Kilos comprados por material
  const elKilos = document.getElementById("graficaKilos");
  if (elKilos) {
    new Chart(elKilos, {
      type: "pie",
      data: {
        labels: etiquetas,
        datasets: [{
          label: "Kilos",
          data: kilos,
          backgroundColor: [
            "#ff6384", "#36a2eb", "#ffce56", "#4bc0c0", 
            "#9966ff", "#ff9f40", "#c9cbcf", "#059669",
            "#10b981", "#6366f1", "#f59e0b"
          ]
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  console.log("✅ Reporte contable y gráficas cargadas con éxito en REDCOO.");
};