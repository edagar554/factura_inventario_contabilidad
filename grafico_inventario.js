/**
 * REDCOO SaaS - Lógica y Renderizado de Gráficos de Inventario
 * Compatible con Modo Demo y Multitenant
 */

document.addEventListener('DOMContentLoaded', () => {
  inicializarModuloInventario();
});

let chartStockCatInstance = null;
let chartRotacionInstance = null;

function inicializarModuloInventario() {
  // Verificar si estamos en Modo Demo o Tenant activo
  const tenantActivo = localStorage.getItem('saas_active_tenant') || 'DEMO';
  console.log(`📦 Inicializando inventario analítico para: ${tenantActivo}`);

  // Cargar datos y renderizar gráficos
  renderizarGraficosInventario();
  
  // Configurar eventos de actualización
  const btnRefresh = document.querySelector('.btn-refresh');
  if (btnRefresh) {
    btnRefresh.addEventListener('click', () => {
      actualizarGraficosInventario();
    });
  }
}

function obtenerDatosInventario() {
  // Datos simulados de alta calidad para el Modo Demo o base inicial
  return {
    kpis: {
      totalStock: '840 un.',
      valorInventario: '$14.850.000 COP',
      bajoStock: 4,
      categoriaLider: 'Abarrotes'
    },
    categorias: {
      labels: ['Bebidas', 'Abarrotes', 'Lácteos', 'Limpieza', 'Snacks', 'Carnes Frías'],
      data: [150, 340, 95, 60, 130, 65]
    },
    rotacion: {
      labels: ['Arroz 1kg', 'Leche Entera 1L', 'Gaseosa 1.5L', 'Detergente 500g', 'Aceite 900ml'],
      data: [480, 410, 350, 290, 275]
    }
  };
}

function renderizarGraficosInventario() {
  const datos = obtenerDatosInventario();

  // Configuración global de colores oscuros para Chart.js
  Chart.defaults.color = '#a1a1aa';
  Chart.defaults.font.family = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

  // 1. Gráfico de Barras: Stock por Categoría
  const ctxStock = document.getElementById('chart-stock-categoria');
  if (ctxStock) {
    if (chartStockCatInstance) chartStockCatInstance.destroy();

    chartStockCatInstance = new Chart(ctxStock, {
      type: 'bar',
      data: {
        labels: datos.categorias.labels,
        datasets: [{
          label: 'Unidades en Stock',
          data: datos.categorias.data,
          backgroundColor: 'rgba(16, 185, 129, 0.8)',
          borderColor: '#10b981',
          borderWidth: 1,
          borderRadius: 6,
          barThickness: 'flex',
          maxBarThickness: 40
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#18181b',
            titleColor: '#fff',
            bodyColor: '#10b981',
            borderColor: '#27272a',
            borderWidth: 1,
            padding: 10
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#a1a1aa', font: { size: 11 } }
          },
          y: {
            grid: { color: '#27272a' },
            ticks: { color: '#a1a1aa', font: { size: 11 } }
          }
        }
      }
    });
  }

  // 2. Gráfico de Dona: Top Rotación de Productos
  const ctxRotacion = document.getElementById('chart-rotacion-productos');
  if (ctxRotacion) {
    if (chartRotacionInstance) chartRotacionInstance.destroy();

    chartRotacionInstance = new Chart(ctxRotacion, {
      type: 'doughnut',
      data: {
        labels: datos.rotacion.labels,
        datasets: [{
          data: datos.rotacion.data,
          backgroundColor: [
            '#10b981', // Verde principal
            '#3b82f6', // Azul acento
            '#f59e0b', // Amarillo advertencia
            '#8b5cf6', // Morado
            '#ec4899'  // Rosa
          ],
          borderColor: '#18181b',
          borderWidth: 2,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              padding: 15,
              color: '#d4d4d8',
              font: { size: 11 }
            }
          },
          tooltip: {
            backgroundColor: '#18181b',
            titleColor: '#fff',
            bodyColor: '#10b981',
            borderColor: '#27272a',
            borderWidth: 1,
            padding: 10
          }
        },
        cutout: '65%'
      }
    });
  }
}

function actualizarGraficosInventario() {
  const btnRefresh = document.querySelector('.btn-refresh');
  if (btnRefresh) {
    btnRefresh.textContent = '⏳ Sincronizando...';
    btnRefresh.disabled = true;
  }

  setTimeout(() => {
    renderizarGraficosInventario();
    if (btnRefresh) {
      btnRefresh.textContent = '🔄 Actualizar Datos';
      btnRefresh.disabled = false;
    }
    console.log("✅ Gráficos de inventario actualizados con éxito.");
  }, 800);
}