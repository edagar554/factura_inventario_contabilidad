function cargarGraficas() {
    // 1. Intentamos obtener los datos guardados por la caja
    const datosRecuperados = localStorage.getItem("materialesGuardados");
    
    if (!datosRecuperados) {
        alert("⚠️ No hay datos de inventario. Realiza una compra en la caja primero.");
        return;
    }

    const materiales = JSON.parse(datosRecuperados);

    // 2. Extraemos solo los materiales que tienen kilos (para que la gráfica no se vea vacía)
    const etiquetas = Object.keys(materiales).filter(nombre => materiales[nombre].kilos > 0);
    const valoresKilos = etiquetas.map(nombre => materiales[nombre].kilos);

    if (etiquetas.length === 0) {
        alert("📊 El inventario está en cero. Registra compras para ver las gráficas.");
        return;
    }

    // 3. CONFIGURACIÓN GRÁFICO DE BARRAS
    const ctxBarras = document.getElementById('graficoBarras').getContext('2d');
    new Chart(ctxBarras, {
        type: 'bar',
        data: {
            labels: etiquetas,
            datasets: [{
                label: 'Kilos en Bodega',
                data: valoresKilos,
                backgroundColor: '#0284c7', // Azul profesional
                borderColor: '#015a8a',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } },
            plugins: { title: { display: true, text: 'Stock Actual por Material' } }
        }
    });

    // 4. CONFIGURACIÓN GRÁFICO DE PASTEL
    const ctxPastel = document.getElementById('graficoPastel').getContext('2d');
    new Chart(ctxPastel, {
        type: 'pie',
        data: {
            labels: etiquetas,
            datasets: [{
                data: valoresKilos,
                backgroundColor: [
                    '#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', 
                    '#9966ff', '#ff9f40', '#c9cbcf', '#059669'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Distribución del Inventario (%)' }
            }
        }
    });
}

// Arrancar cuando la página esté lista
document.addEventListener("DOMContentLoaded", cargarGraficas);