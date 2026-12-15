main.js
import { TenantManager } from './modules/tenants/tenant.js';
import { InventarioModule } from './modules/inventario/inventario.js';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Tenant de prueba si no existe
  if (!TenantManager.getTenantId()) {
    TenantManager.setTenant({ id: 'tenant_demo_01', name: 'Empresa Demo S.A.S.' });
  }

  // Cargar nombre de empresa en el sidebar
  document.getElementById('lbl-tenant-name').textContent = 
    localStorage.getItem('active_tenant_name') || 'Sin Empresa';

  // Manejador de navegación simple
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const moduleName = link.dataset.module;
      cargarModulo(moduleName);
    });
  });

  // Cargar el dashboard por defecto al abrir la app
  cargarModulo('dashboard');
});

function cargarModulo(modulo) {
  const title = document.getElementById('module-title');
  const viewport = document.getElementById('app-viewport');

  title.textContent = modulo.charAt(0).toUpperCase() + modulo.slice(1);

  // Renderizado dinámico según el módulo seleccionado
  if (modulo === 'inventario') {
    // Llamamos al módulo modular que creamos en src/modules/inventario/inventario.js
    InventarioModule.render(viewport);

  } else if (modulo === 'facturacion') {
    viewport.innerHTML = `
      <div class="card">
        <h3>Punto de Venta / Facturación</h3>
        <p style="color: var(--text-muted);">Aquí irá la caja y el registro de ventas.</p>
      </div>`;
  } else if (modulo === 'contabilidad') {
    viewport.innerHTML = `
      <div class="card">
        <h3>Módulo de Contabilidad</h3>
        <p style="color: var(--text-muted);">Arqueo de caja y reportes financieros.</p>
      </div>`;
  } else {
    viewport.innerHTML = `
      <div class="card">
        <h3>Dashboard General</h3>
        <p style="color: var(--text-muted);">Resumen de ventas y métricas clave.</p>
      </div>`;
  }
}