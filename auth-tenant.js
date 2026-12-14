/* ==========================================
   SISTEMA DE AUTENTICACIÓN, DEMO Y TENANTS (OPTIMIZADO MULTI-VERTICAL)
   REDCOO - SaaS Facturación, Inventario y Contabilidad
   ========================================== */

// Configuración de almacenamiento aislado por Tenant y Modo Demo
const TenantStorage = {
  getTenantId() {
    return localStorage.getItem('saas_active_tenant') || 'DEMO';
  },

  setTenantId(nit) {
    if (!nit) return;
    localStorage.setItem('saas_active_tenant', nit.trim().toUpperCase());
  },

  get(key) {
    const tenantId = this.getTenantId();
    const data = localStorage.getItem(`${tenantId}_${key}`);
    
    // Si estamos en DEMO y no hay datos guardados, retornamos datos de prueba iniciales
    if (tenantId === 'DEMO' && !data) {
      return this.obtenerDatosSemillaDemo(key);
    }
    
    try {
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error al leer storage por tenant", e);
      return [];
    }
  },

  set(key, val) {
    const tenantId = this.getTenantId();
    localStorage.setItem(`${tenantId}_${key}`, JSON.stringify(val));
  },

  obtenerDatosSemillaDemo(key) {
    if (key === 'saas_inventario') {
      return [
        { codigo: 'DEMO-01', nombre: 'Café Premium (Demostración)', stock: 25, precioVenta: 15000 },
        { codigo: 'DEMO-02', nombre: 'Agua En Botella 600ml', stock: 50, precioVenta: 3000 },
        { codigo: 'DEMO-03', nombre: 'Servicio de Asesoría Técnica', stock: 999, precioVenta: 60000 }
      ];
    }
    if (key === 'saas_contabilidad') {
      return [
        { fecha: new Date().toISOString().split('T')[0], descripcion: 'Venta inicial Demo POS', tipo: 'ingreso', categoria: 'Ventas POS', monto: 18000 },
        { fecha: new Date().toISOString().split('T')[0], descripcion: 'Compra de insumos Demo', tipo: 'gasto', categoria: 'Proveedores', monto: 10000 }
      ];
    }
    if (key === 'saas_config_ticket') {
      return [{
        nombre: "Negocio Demostración REDCOO",
        nit: "900.000.000-DEMO",
        direccion: "Calle Principal Demo #45-12, Itagüí",
        telefono: "300 000 0000",
        ivaPorcentaje: 0
      }];
    }
    return [];
  }
};

// Función global para pedir NIT SOLO cuando el usuario hace clic en una opción
window.solicitarNitEmpresa = function(mensajeInicial) {
  const tenantActual = TenantStorage.getTenantId();
  const texto = mensajeInicial || "Ingresa el NIT o Identificador Único de tu Empresa (Ej. 900123456):\n\n(Deja el campo vacío para volver al Modo Demo)";
  
  const nitIngresado = prompt(texto, tenantActual === 'DEMO' ? '' : tenantActual);

  if (nitIngresado === null) return; // Si hace clic en Cancelar, no hace nada

  if (!nitIngresado.trim()) {
    TenantStorage.setTenantId('DEMO');
    alert("Has regresado al Modo Demostración.");
  } else {
    TenantStorage.setTenantId(nitIngresado);
    alert(`¡Bienvenido! Entorno cargado para la empresa NIT: ${nitIngresado.trim().toUpperCase()}`);
  }

  // Recargar la página para cargar la información limpia del Tenant seleccionado
  window.location.reload();
};

document.addEventListener('DOMContentLoaded', () => {
  const lblTenantName = document.getElementById('lbl-tenant-name');
  const btnActivarNit = document.getElementById('btn-activar-nit');
  const bannerDemo = document.getElementById('banner-demo-notificacion');

  // Solo actualizamos las etiquetas en pantalla al cargar, SIN LANZAR PROMPTS
  actualizarEstadoVisual();

  if (btnActivarNit) {
    btnActivarNit.addEventListener('click', () => {
      window.solicitarNitEmpresa();
    });
  }

  function actualizarEstadoVisual() {
    const tenantActual = TenantStorage.getTenantId();

    if (lblTenantName) {
      if (tenantActual === 'DEMO') {
        lblTenantName.textContent = "Modo Demostración";
        lblTenantName.style.color = "#f59e0b"; // Amarillo / Ámbar para Demo
      } else {
        lblTenantName.textContent = `NIT: ${tenantActual}`;
        lblTenantName.style.color = "#10b981"; // Verde para Empresa Activa
      }
    }

    if (bannerDemo) {
      bannerDemo.style.display = tenantActual === 'DEMO' ? "block" : "none";
    }
  }
});

// === CONEXIÓN SILENCIOSA CON SUPABASE ===
const SUPABASE_URL = 'https://lfakveommtsvnqnrhasa.supabase.co';
const SUPABASE_KEY = 'sb_publishable_B00Az12gs3L3F6mAomB2eg_Bxri5R2c';

TenantStorage.db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const _originalSet = TenantStorage.set.bind(TenantStorage);
TenantStorage.set = function(key, val) {
  _originalSet(key, val);
  const tenantId = this.getTenantId();
  if (!this.db || tenantId === 'DEMO') return;

  this.db.auth.getSession().then(({ data: { session } }) => {
    if (!session) return;
    this.db.from('datos_tenant').upsert({
      user_id: session.user.id,
      tenant_id: tenantId,
      clave: key,
      valor: val,
      actualizado_en: new Date().toISOString()
    }, { onConflict: 'user_id,tenant_id,clave' });
  });
};
