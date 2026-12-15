// --- FUNCIÓN PARA REACTIVAR Y MARCAR COMO PAGADO LA SUSCRIPCIÓN ---
window.activarSuscripcionTenant = function() {
  let tenantConfig = TenantStorage.get('saas_config_tenant') || {};
  
  // Actualizamos el estado a pagado y renovamos la fecha de inicio de suscripción
  tenantConfig.planActivo = 'pagado';
  tenantConfig.fechaUltimoPago = new Date().toISOString();
  tenantConfig.fechaInstalacion = new Date().toISOString(); // Reinicia el ciclo para el próximo mes
  
  // Guardamos la configuración actualizada en el almacenamiento
  TenantStorage.set('saas_config_tenant', [tenantConfig]);
  
  // Actualizamos la interfaz de usuario
  const btnCobrarRef = document.getElementById('btn-cobrar');
  if (btnCobrarRef) {
    btnCobrarRef.disabled = true;
    btnCobrarRef.textContent = 'Suscripción Activa ✓';
    btnCobrarRef.style.background = '#ccc';
    btnCobrarRef.style.color = '#666';
    btnCobrarRef.style.cursor = 'default';
  }
  
  alert('¡Suscripción reactivada con éxito! El sistema de facturación está activo por un nuevo período.');
  
  // Recargamos o reiniciamos los módulos de venta
  if (typeof window.actualizarCarrito === 'function') {
    window.actualizarCarrito();
  }
};

// =================================================================
// --- MÓDULO DE VALIDACIÓN Y REACTIVACIÓN DE SUSCRIPCIÓN (REDCOO) ---
// =================================================================

window.validarPagoYActivarSuscripcion = function() {
  // Confirmación previa para evitar clics accidentales
  const confirmar = confirm("¿Estás seguro de que deseas validar el pago y activar un nuevo mes de servicio para este negocio?");
  if (!confirmar) return;

  let tenantConfig = TenantStorage.get('saas_config_tenant') || {};
  
  // Actualizamos el estado a pagado y reiniciamos el ciclo de fechas
  tenantConfig.planActivo = 'pagado';
  tenantConfig.fechaUltimoPago = new Date().toISOString();
  tenantConfig.fechaInstalacion = new Date().toISOString(); // Pone el reloj al día de hoy
  
  // Guardamos los datos actualizados en TenantStorage
  TenantStorage.set('saas_config_tenant', [tenantConfig]);
  
  // Restablecemos el botón de cobro principal a la normalidad
  const btnCobrarRef = document.getElementById('btn-cobrar');
  if (btnCobrarRef) {
    btnCobrarRef.disabled = false;
    btnCobrarRef.textContent = 'Cobrar / Vender';
    btnCobrarRef.style.background = ''; // Color original del sistema
    btnCobrarRef.style.color = '';
    btnCobrarRef.style.fontWeight = 'normal';
    btnCobrarRef.onclick = null; // Quita el evento de WhatsApp
  }
  
  alert('¡Pago validado con éxito, amigaso! Suscripción activada por un nuevo período. El sistema queda al 100%.');
  
  // Recargamos la interfaz para aplicar los cambios de inmediato
  if (typeof window.actualizarCarrito === 'function') {
    window.actualizarCarrito();
  }
  
  location.reload();
};
