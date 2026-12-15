window.onload = function () {

    const estado = document.getElementById("estadoChart");
  
    // 🔹 MISMA FUENTE QUE INVENTARIO (CLAVE)
    const materiales = JSON.parse(localStorage.getItem("materialesGuardados")) || {};
    const totalIngresos = Number(localStorage.getItem("totalVentas")) || 0;
    const totalEgresos  = Number(localStorage.getItem("totalCompras")) || 0;
  
    if (!Object.keys(materiales).length) {
      if (estado) estado.textContent = "⚠️ No hay datos para mostrar";
      return;
    }
  
    // 🔹 Preparar datos
    const etiquetas = [];
    const gastos = [];
    const kilos = [];
  
    Object.keys(materiales).forEach(nombre => {
      etiquetas.push(nombre);
      gastos.push(materiales[nombre].totalInvertido || 0);
      kilos.push(materiales[nombre].kilos || 0);
    });
  
    // 📊 Gasto total por material
    new Chart(document.getElementById("graficaGastos"), {
      type: "bar",
      data: {
        labels: etiquetas,
        datasets: [{
          label: "Gasto total ($)",
          data: gastos
        }]
      }
    });
  
    // ⚖ Kilos comprados
    new Chart(document.getElementById("graficaKilos"), {
      type: "pie",
      data: {
        labels: etiquetas,
        datasets: [{
          label: "Kilos comprados",
          data: kilos
        }]
      }
    });
  
    // 📈 Resumen contable (ESTE YA FUNCIONA)
    new Chart(document.getElementById("graficaContabilidad"), {
      type: "bar",
      data: {
        labels: ["Ingresos", "Egresos", "Saldo"],
        datasets: [{
          label: "Resumen financiero",
          data: [
            totalIngresos,
            totalEgresos,
            totalIngresos - totalEgresos
          ]
        }]
      }
    });
  
    if (estado) estado.textContent = "✅ Gráficas generadas correctamente";
  };
  