function verificarEstadoPruebaTenant() {
  const raw = TenantStorage.get('saas_config_tenant');
  let tenantConfig = Array.isArray(raw) ? raw[0] : raw;
  const hoy = new Date();

  // Si es su primera vez usando el entorno, guardamos la fecha de inicio de prueba
  if (!tenantConfig || !tenantConfig.fechaInstalacion) {
    tenantConfig = {
      ...(tenantConfig || {}),
      fechaInstalacion: hoy.toISOString(),
      planActivo: (tenantConfig && tenantConfig.planActivo) || 'trial_10_dias'
    };
    TenantStorage.set('saas_config_tenant', [tenantConfig]);
    return { estado: 'activo', diasRestantes: 10 };
  }

  // Si ya tiene plan pagado activo, no vence por prueba
  if (tenantConfig.planActivo === 'pagado') {
    return { estado: 'activo', diasRestantes: null };
  }

  // Calcular días transcurridos desde el inicio real de la prueba
  const fechaInstalacion = new Date(tenantConfig.fechaInstalacion);
  if (Number.isNaN(fechaInstalacion.getTime())) {
    tenantConfig.fechaInstalacion = hoy.toISOString();
    TenantStorage.set('saas_config_tenant', [tenantConfig]);
    return { estado: 'activo', diasRestantes: 10 };
  }

  const diferenciaTiempo = hoy - fechaInstalacion;
  const diasTranscurridos = Math.floor(diferenciaTiempo / (1000 * 60 * 60 * 24));
  const diasRestantes = 10 - diasTranscurridos;

  if (diasRestantes <= 0) {
    return { estado: 'vencido', diasRestantes: 0 };
  }

  return { estado: 'activo', diasRestantes };
}

// === VALIDACIÓN DE LOS 10 DÍAS EN LA NUBE (SUPABASE) ===
async function sincronizarPruebaConSupabase() {
  if (!TenantStorage.db) return;
  const { data: { session } } = await TenantStorage.db.auth.getSession();
  if (!session) return;

  let { data: sub } = await TenantStorage.db
    .from('suscripciones')
    .select('*')
    .eq('user_id', session.user.id)
    .maybeSingle();

  // Si es su primera vez entrando, registra el día 1 en Supabase
  if (!sub) {
    await TenantStorage.db.from('suscripciones').insert([{ plan_activo: 'trial_10_dias' }]);
    return;
  }

  // Sincroniza la fecha real de Supabase hacia tu configuración local actual
  TenantStorage.set('saas_config_tenant', [{
    fechaInstalacion: sub.fecha_instalacion,
    planActivo: sub.plan_activo
  }]);
}

document.addEventListener('DOMContentLoaded', () => {
  sincronizarPruebaConSupabase();
});
