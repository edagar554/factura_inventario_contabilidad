document.addEventListener("DOMContentLoaded", () => {
    // 1. OBTENER DATOS DEL LOCALSTORAGE
    // Para las gráficas de materiales (Gastos y Kilos)
    const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    
    // Para la gráfica de Resumen General (tu primer código)
    const totalIngresos = Number(localStorage.getItem("totalIngresos")) || 0;
    const totalEgresos   = Number(localStorage.getItem("totalEgresos")) || 0;
    const saldoCaja     = Number(localStorage.getItem("saldoCaja")) || 0;

    // 2. PROCESAR DATOS DE MATERIALES
    const resumen = movimientos.reduce((acc, mov) => {
        if (mov.tipo !== "COMPRA") return acc;
        const material = mov.mat || "Sin nombre";
        if (!acc[material]) {
            acc[material] = { totalDinero: 0, totalKilos: 0 };
        }
        acc[material].totalDinero += Number(mov.total) || 0;
        acc[material].totalKilos  += Number(mov.kilos) || 0;
        return acc;
    }, {});

    const etiquetas   = Object.keys(resumen);
    const datosDinero = etiquetas.map(m => resumen[m].totalDinero);
    const datosKilos  = etiquetas.map(m => resumen[m].totalKilos);

    // --- GRÁFICA 1: GASTOS POR MATERIAL (BARRAS) ---
    const canvasGastos = document.getElementById("graficaGastos");
    if (canvasGastos && etiquetas.length > 0) {
        new Chart(canvasGastos.getContext("2d"), {
            type: "bar",
            data: {
                labels: etiquetas,
                datasets: [{
                    label: "Inversión Total ($)",
                    data: datosDinero,
                    backgroundColor: "#FF9800"
                }]
            }
        });
    }

    // --- GRÁFICA 2: KILOS POR MATERIAL (PASTEL) ---
    const canvasKilos = document.getElementById("graficaKilos");
    if (canvasKilos && etiquetas.length > 0) {
        new Chart(canvasKilos.getContext("2d"), {
            type: "pie",
            data: {
                labels: etiquetas,
                datasets: [{
                    label: "Kilos",
                    data: datosKilos,
                    backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"]
                }]
            }
        });
    }

    // --- GRÁFICA 3: RESUMEN GENERAL (TU CÓDIGO ORIGINAL) ---
    const canvasContabilidad = document.getElementById("graficaContabilidad");
    if (canvasContabilidad) {
        new Chart(canvasContabilidad.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["Ingresos", "Egresos", "Saldo"],
                datasets: [{
                    label: "Estado Financiero",
                    data: [totalIngresos, totalEgresos, saldoCaja],
                    backgroundColor: ["#4caf50", "#f44336", "#2196f3"]
                }]
            }
        });
    }
});