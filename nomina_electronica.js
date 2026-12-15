document.addEventListener('DOMContentLoaded', () => {
  inicializarModuloNomina();
}); // Fin evento DOMContentLoaded

/**
 * Obtiene el identificador y nombre del tenant activo desde localStorage
 */
function obtenerTenantActivo() {
  const empresaNombre = localStorage.getItem('empresa_actual') ||
                        localStorage.getItem('negocio_nombre') ||
                        'Empresa Demo SaaS';
  const tenantId = localStorage.getItem('tenant_id') ||
                   empresaNombre.toLowerCase().replace(/\s+/g, '_');
  return { tenantId, empresaNombre };
} // Fin obtenerTenantActivo

/**
 * Construye las llaves aisladas en localStorage para el tenant activo
 */
function obtenerClavesStorage() {
  const { tenantId } = obtenerTenantActivo();
  return {
    empleados: `nomina_empleados_${tenantId}`,
    historial: `nomina_historial_${tenantId}`
  };
} // Fin obtenerClavesStorage

/**
 * Carga la lista de empleados del tenant desde localStorage
 */
function cargarEmpleados() {
  const { empleados } = obtenerClavesStorage();
  const data = localStorage.getItem(empleados);
  return data ? JSON.parse(data) : [];
} // Fin cargarEmpleados

/**
 * Guarda la lista de empleados del tenant en localStorage
 */
function guardarEmpleadosStorage(lista) {
  const { empleados } = obtenerClavesStorage();
  localStorage.setItem(empleados, JSON.stringify(lista));
} // Fin guardarEmpleadosStorage

/**
 * Carga el historial de nóminas cerradas del tenant
 */
function cargarHistorialNominas() {
  const { historial } = obtenerClavesStorage();
  const data = localStorage.getItem(historial);
  return data ? JSON.parse(data) : [];
} // Fin cargarHistorialNominas

/**
 * Guarda el historial de nóminas cerradas del tenant
 */
function guardarHistorialStorage(lista) {
  const { historial } = obtenerClavesStorage();
  localStorage.setItem(historial, JSON.stringify(lista));
} // Fin guardarHistorialStorage

/**
 * Formatea un número como moneda colombiana (COP)
 */
function formatearCOP(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(Number(valor) || 0);
} // Fin formatearCOP

let liquidacionActual = [];
let desprendibleSeleccionado = null;

/**
 * Inicializa eventos, pestañas y renderizado inicial del módulo
 */
function inicializarModuloNomina() {
  const { empresaNombre } = obtenerTenantActivo();
  document.getElementById('lblEmpresaActiva').textContent = `Empresa: ${empresaNombre}`;

  const hoy = new Date();
  const mesActual = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`;
  document.getElementById('liqPeriodo').value = mesActual;

  configurarNavegacionTabs();
  configurarEventosFormulario();
  configurarEventosLiquidacion();
  configurarEventosModal();

  renderizarEmpleados();
  generarTablaLiquidacion();
  renderizarHistorialNominas();
  actualizarDashboard();
} // Fin inicializarModuloNomina

/**
 * Controla el cambio entre pestañas sin recargar página
 */
function configurarNavegacionTabs() {
  const botones = document.querySelectorAll('.tab-btn');
  const paneles = document.querySelectorAll('.tab-panel');

  botones.forEach((btn) => {
    btn.addEventListener('click', () => {
      botones.forEach((b) => b.classList.remove('active'));
      paneles.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const destino = document.getElementById(btn.dataset.tab);
      if (destino) {
        destino.classList.add('active');
      }

      if (btn.dataset.tab === 'tab-liquidacion') {
        generarTablaLiquidacion();
      } else if (btn.dataset.tab === 'tab-dashboard') {
        actualizarDashboard();
      }
    });
  });
} // Fin configurarNavegacionTabs

/**
 * Configura eventos del formulario de empleados y filtro de búsqueda
 */
function configurarEventosFormulario() {
  const form = document.getElementById('formEmpleado');
  const btnCancelar = document.getElementById('btnCancelarEdicion');
  const inputBuscar = document.getElementById('buscarEmpleado');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    guardarEmpleadoDesdeFormulario();
  });

  btnCancelar.addEventListener('click', () => {
    limpiarFormularioEmpleado();
  });

  inputBuscar.addEventListener('input', (e) => {
    renderizarEmpleados(e.target.value.trim().toLowerCase());
  });
} // Fin configurarEventosFormulario

/**
 * Crea o actualiza un empleado validando el tope de 2 a 25 empleados activos
 */
function guardarEmpleadoDesdeFormulario() {
  const lista = cargarEmpleados();
  const idExistente = document.getElementById('empId').value;
  const documento = document.getElementById('empDocumento').value.trim();
  const estadoNuevo = document.getElementById('empEstado').value;

  const duplicado = lista.find((emp) => emp.documento === documento && emp.id !== idExistente);
  if (duplicado) {
    alert(`Ya existe un empleado registrado con el documento ${documento}.`);
    return;
  }

  const activosActuales = lista.filter((emp) => emp.estado === 'ACTIVO' && emp.id !== idExistente).length;
  if (estadoNuevo === 'ACTIVO' && activosActuales >= NOMINA_CONFIG.MAX_EMPLEADOS) {
    alert(`Has alcanzado el límite máximo de ${NOMINA_CONFIG.MAX_EMPLEADOS} empleados activos para este plan.`);
    return;
  }

  const empleadoObj = {
    id: idExistente || `EMP-${Date.now()}`,
    tipoDoc: document.getElementById('empTipoDoc').value,
    documento,
    nombre: document.getElementById('empNombre').value.trim(),
    cargo: document.getElementById('empCargo').value.trim(),
    tipoContrato: document.getElementById('empTipoContrato').value,
    fechaIngreso: document.getElementById('empFechaIngreso').value,
    salario: Number(document.getElementById('empSalario').value),
    auxTransporte: document.getElementById('empAuxTransporte').value,
    riesgoArl: Number(document.getElementById('empRiesgoArl').value),
    eps: document.getElementById('empEps').value.trim(),
    pension: document.getElementById('empPension').value.trim(),
    banco: document.getElementById('empBanco').value.trim(),
    cuenta: document.getElementById('empCuenta').value.trim(),
    telefono: document.getElementById('empTelefono').value.trim(),
    correo: document.getElementById('empCorreo').value.trim(),
    acumulados: {
      diasVacaciones: Number(document.getElementById('empAcumDiasVac').value) || 0,
      cesantias: Number(document.getElementById('empAcumCesantias').value) || 0,
      basePrima: Number(document.getElementById('empAcumPrima').value) || 0
    },
    estado: estadoNuevo
  };

  if (idExistente) {
    const idx = lista.findIndex((emp) => emp.id === idExistente);
    if (idx !== -1) lista[idx] = empleadoObj;
  } else {
    lista.push(empleadoObj);
  }

  guardarEmpleadosStorage(lista);
  limpiarFormularioEmpleado();
  renderizarEmpleados();
  actualizarDashboard();
} // Fin guardarEmpleadoDesdeFormulario

/**
 * Limpia y restablece el formulario de empleados
 */
function limpiarFormularioEmpleado() {
  document.getElementById('formEmpleado').reset();
  document.getElementById('empId').value = '';
  document.getElementById('tituloFormEmpleado').textContent = 'Registrar Empleado';
  document.getElementById('btnGuardarEmpleado').textContent = 'Guardar Empleado';
} // Fin limpiarFormularioEmpleado

/**
 * Dibuja la tabla de empleados y actualiza los indicadores de cupo
 */
function renderizarEmpleados(filtro = '') {
  const lista = cargarEmpleados();
  const tbody = document.getElementById('tbodyEmpleados');
  const activos = lista.filter((e) => e.estado === 'ACTIVO').length;

  document.getElementById('badgeCupoEmpleados').textContent =
    `Empleados: ${activos} / ${NOMINA_CONFIG.MAX_EMPLEADOS} (Mín. ${NOMINA_CONFIG.MIN_EMPLEADOS})`;

  const alertaMin = document.getElementById('alertaMinimoEmpleados');
  if (activos < NOMINA_CONFIG.MIN_EMPLEADOS) {
    alertaMin.classList.remove('oculto');
  } else {
    alertaMin.classList.add('oculto');
  }

  const filtrados = lista.filter((emp) =>
    emp.nombre.toLowerCase().includes(filtro) ||
    emp.documento.toLowerCase().includes(filtro)
  );

  if (filtrados.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No hay empleados registrados aún.</td></tr>';
    return;
  }

  tbody.innerHTML = filtrados.map((emp) => `
    <tr>
      <td>${emp.tipoDoc} ${emp.documento}</td>
      <td>
        <strong>${emp.nombre}</strong><br>
        <small>${emp.cargo} | ${emp.tipoContrato}</small>
      </td>
      <td>${formatearCOP(emp.salario)}</td>
      <td>
        <span class="badge ${emp.estado === 'ACTIVO' ? 'badge--activo' : 'badge--inactivo'}">
          ${emp.estado}
        </span>
      </td>
      <td>
        <button type="button" class="btn btn--secondary btn--small" onclick="editarEmpleado('${emp.id}')">Editar</button>
      </td>
    </tr>
  `).join('');
} // Fin renderizarEmpleados

/**
 * Carga los datos de un empleado en el formulario para editarlo
 */
function editarEmpleado(id) {
  const lista = cargarEmpleados();
  const emp = lista.find((item) => item.id === id);
  if (!emp) return;

  document.getElementById('empId').value = emp.id;
  document.getElementById('empTipoDoc').value = emp.tipoDoc;
  document.getElementById('empDocumento').value = emp.documento;
  document.getElementById('empNombre').value = emp.nombre;
  document.getElementById('empCargo').value = emp.cargo;
  document.getElementById('empTipoContrato').value = emp.tipoContrato;
  document.getElementById('empFechaIngreso').value = emp.fechaIngreso;
  document.getElementById('empSalario').value = emp.salario;
  document.getElementById('empAuxTransporte').value = emp.auxTransporte;
  document.getElementById('empRiesgoArl').value = emp.riesgoArl;
  document.getElementById('empEps').value = emp.eps;
  document.getElementById('empPension').value = emp.pension;
  document.getElementById('empBanco').value = emp.banco;
  document.getElementById('empCuenta').value = emp.cuenta;
  document.getElementById('empTelefono').value = emp.telefono;
  document.getElementById('empCorreo').value = emp.correo;
  document.getElementById('empAcumDiasVac').value = emp.acumulados?.diasVacaciones || 0;
  document.getElementById('empAcumCesantias').value = emp.acumulados?.cesantias || 0;
  document.getElementById('empAcumPrima').value = emp.acumulados?.basePrima || 0;
  document.getElementById('empEstado').value = emp.estado;

  document.getElementById('tituloFormEmpleado').textContent = `Editando: ${emp.nombre}`;
  document.getElementById('btnGuardarEmpleado').textContent = 'Actualizar Empleado';
} // Fin editarEmpleado

/**
 * Configura botones de cálculo, guardado y exportación de liquidación
 */
function configurarEventosLiquidacion() {
  document.getElementById('btnCalcularNomina').addEventListener('click', () => {
    generarTablaLiquidacion();
  });

  document.getElementById('liqFrecuencia').addEventListener('change', () => {
    generarTablaLiquidacion();
  });

  document.getElementById('btnGuardarLiquidacion').addEventListener('click', () => {
    guardarCierreNomina();
  });

  document.getElementById('btnExportarCsvNomina').addEventListener('click', () => {
    exportarLiquidacionCsv();
  });
} // Fin configurarEventosLiquidacion

/**
 * Determina si un empleado recibe auxilio de transporte según regla legal o manual
 */
function aplicaAuxilioTransporte(empleado) {
  if (empleado.auxTransporte === 'SI') return true;
  if (empleado.auxTransporte === 'NO') return false;
  return empleado.salario <= (NOMINA_CONFIG.SMMLV * NOMINA_CONFIG.TOPE_AUXILIO_SMMLV);
} // Fin aplicaAuxilioTransporte

/**
 * Construye la tabla editable de liquidación para todos los empleados activos
 */
function generarTablaLiquidacion() {
  const empleadosActivos = cargarEmpleados().filter((e) => e.estado === 'ACTIVO');
  const diasDefecto = Number(document.getElementById('liqFrecuencia').value) || 30;
  const tbody = document.getElementById('tbodyLiquidacion');

  if (empleadosActivos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="10">No hay empleados activos para liquidar.</td></tr>';
    liquidacionActual = [];
    actualizarTotalesLiquidacion();
    return;
  }

  liquidacionActual = empleadosActivos.map((emp) => {
    return calcularFilaEmpleado(emp, diasDefecto, 0, 0);
  });

  tbody.innerHTML = liquidacionActual.map((item, index) => `
    <tr>
      <td>
        <strong>${item.nombre}</strong><br>
        <small>${item.documento}</small>
      </td>
      <td>
        <input type="number" class="input-tabla" min="1" max="30" value="${item.diasTrabajados}"
          onchange="recalcularFila(${index}, 'dias', this.value)">
      </td>
      <td id="celda-sal-${index}">${formatearCOP(item.salarioProporcional)}</td>
      <td id="celda-aux-${index}">${formatearCOP(item.auxilioProporcional)}</td>
      <td>
        <input type="number" class="input-tabla" min="0" step="1000" value="${item.extrasBonos}"
          onchange="recalcularFila(${index}, 'extras', this.value)">
      </td>
      <td id="celda-salud-${index}">${formatearCOP(item.deduccionSalud)}</td>
      <td id="celda-pension-${index}">${formatearCOP(item.deduccionPension)}</td>
      <td>
        <input type="number" class="input-tabla" min="0" step="1000" value="${item.otrasDeducciones}"
          onchange="recalcularFila(${index}, 'deducciones', this.value)">
      </td>
      <td id="celda-neto-${index}"><strong>${formatearCOP(item.netoPagar)}</strong></td>
      <td>
        <button type="button" class="btn btn--primary btn--small" onclick="abrirDesprendible(${index})">Ver</button>
      </td>
    </tr>
  `).join('');

  actualizarTotalesLiquidacion();
} // Fin generarTablaLiquidacion

/**
 * Calcula los valores devengados, deducciones y neto de un empleado
 */
function calcularFilaEmpleado(emp, diasTrabajados, extrasBonos, otrasDeducciones) {
  const dias = Math.max(0, Math.min(30, Number(diasTrabajados) || 0));
  const extras = Math.max(0, Number(extrasBonos) || 0);
  const otrasDed = Math.max(0, Number(otrasDeducciones) || 0);

  const salarioProporcional = Math.round((emp.salario / NOMINA_CONFIG.DIAS_MES_BASE) * dias);
  const auxilioProporcional = aplicaAuxilioTransporte(emp)
    ? Math.round((NOMINA_CONFIG.AUXILIO_TRANSPORTE / NOMINA_CONFIG.DIAS_MES_BASE) * dias)
    : 0;

  const ibc = salarioProporcional + extras;
  const deduccionSalud = Math.round(ibc * NOMINA_CONFIG.PORCENTAJE_SALUD_EMPLEADO);
  const deduccionPension = Math.round(ibc * NOMINA_CONFIG.PORCENTAJE_PENSION_EMPLEADO);

  const totalDevengado = salarioProporcional + auxilioProporcional + extras;
  const totalDeducido = deduccionSalud + deduccionPension + otrasDed;
  const netoPagar = Math.max(0, totalDevengado - totalDeducido);

  return {
    empleadoId: emp.id,
    documento: emp.documento,
    nombre: emp.nombre,
    cargo: emp.cargo,
    telefono: emp.telefono,
    banco: emp.banco,
    cuenta: emp.cuenta,
    salarioBase: emp.salario,
    diasTrabajados: dias,
    salarioProporcional,
    auxilioProporcional,
    extrasBonos: extras,
    deduccionSalud,
    deduccionPension,
    otrasDeducciones: otrasDed,
    totalDevengado,
    totalDeducido,
    netoPagar
  };
} // Fin calcularFilaEmpleado

/**
 * Recalcula una fila específica cuando el usuario edita días, extras o deducciones
 */
function recalcularFila(index, campo, valor) {
  const actual = liquidacionActual[index];
  const emp = cargarEmpleados().find((e) => e.id === actual.empleadoId);
  if (!emp || !actual) return;

  const dias = campo === 'dias' ? Number(valor) : actual.diasTrabajados;
  const extras = campo === 'extras' ? Number(valor) : actual.extrasBonos;
  const deducciones = campo === 'deducciones' ? Number(valor) : actual.otrasDeducciones;

  const nuevoCalculo = calcularFilaEmpleado(emp, dias, extras, deducciones);
  liquidacionActual[index] = nuevoCalculo;

  document.getElementById(`celda-sal-${index}`).textContent = formatearCOP(nuevoCalculo.salarioProporcional);
  document.getElementById(`celda-aux-${index}`).textContent = formatearCOP(nuevoCalculo.auxilioProporcional);
  document.getElementById(`celda-salud-${index}`).textContent = formatearCOP(nuevoCalculo.deduccionSalud);
  document.getElementById(`celda-pension-${index}`).textContent = formatearCOP(nuevoCalculo.deduccionPension);
  document.getElementById(`celda-neto-${index}`).innerHTML = `<strong>${formatearCOP(nuevoCalculo.netoPagar)}</strong>`;

  actualizarTotalesLiquidacion();
} // Fin recalcularFila

/**
 * Suma los totales de todas las columnas de la liquidación actual
 */
function actualizarTotalesLiquidacion() {
  const sumas = liquidacionActual.reduce((acc, item) => {
    acc.salario += item.salarioProporcional;
    acc.auxilio += item.auxilioProporcional;
    acc.extras += item.extrasBonos;
    acc.salud += item.deduccionSalud;
    acc.pension += item.deduccionPension;
    acc.otrasDed += item.otrasDeducciones;
    acc.neto += item.netoPagar;
    return acc;
  }, { salario: 0, auxilio: 0, extras: 0, salud: 0, pension: 0, otrasDed: 0, neto: 0 });

  document.getElementById('totSalario').textContent = formatearCOP(sumas.salario);
  document.getElementById('totAuxilio').textContent = formatearCOP(sumas.auxilio);
  document.getElementById('totExtras').textContent = formatearCOP(sumas.extras);
  document.getElementById('totSalud').textContent = formatearCOP(sumas.salud);
  document.getElementById('totPension').textContent = formatearCOP(sumas.pension);
  document.getElementById('totOtrasDed').textContent = formatearCOP(sumas.otrasDed);
  document.getElementById('totNeto').innerHTML = `<strong>${formatearCOP(sumas.neto)}</strong>`;
} // Fin actualizarTotalesLiquidacion

/**
 * Guarda la nómina liquidada en el historial del tenant
 */
function guardarCierreNomina() {
  if (liquidacionActual.length < NOMINA_CONFIG.MIN_EMPLEADOS) {
    alert(`Debes tener al menos ${NOMINA_CONFIG.MIN_EMPLEADOS} empleados activos liquidados para cerrar la nómina.`);
    return;
  }

  const periodo = document.getElementById('liqPeriodo').value;
  const frecuencia = document.getElementById('liqFrecuencia').value === '15' ? 'Quincenal' : 'Mensual';
  const totalPagado = liquidacionActual.reduce((sum, item) => sum + item.netoPagar, 0);

  const historial = cargarHistorialNominas();
  historial.unshift({
    id: `NOM-${Date.now()}`,
    fechaCierre: new Date().toLocaleDateString('es-CO'),
    periodo,
    frecuencia,
    cantidadEmpleados: liquidacionActual.length,
    totalPagado,
    estadoDian: 'PENDIENTE_TRANSMISION',
    detalle: liquidacionActual
  });

  guardarHistorialStorage(historial);
  renderizarHistorialNominas();
  actualizarDashboard();
  alert(`Nómina del periodo ${periodo} (${frecuencia}) guardada correctamente.`);
} // Fin guardarCierreNomina

/**
 * Renderiza el historial de nóminas guardadas
 */
function renderizarHistorialNominas() {
  const historial = cargarHistorialNominas();
  const tbody = document.getElementById('tbodyHistorialNominas');

  if (historial.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Aún no hay cierres de nómina registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = historial.map((nom) => `
    <tr>
      <td><strong>${nom.periodo}</strong><br><small>Cerrada: ${nom.fechaCierre}</small></td>
      <td>${nom.frecuencia}</td>
      <td>${nom.cantidadEmpleados}</td>
      <td><strong>${formatearCOP(nom.totalPagado)}</strong></td>
      <td><span class="badge badge--warning">${nom.estadoDian}</span></td>
      <td>
        <button type="button" class="btn btn--secondary btn--small" onclick="alert('Preparando XML/JSON para envío a proveedor DIAN...')">
          Emitir DIAN
        </button>
      </td>
    </tr>
  `).join('');
} // Fin renderizarHistorialNominas

/**
 * Exporta la liquidación actual a archivo CSV compatible con Excel
 */
function exportarLiquidacionCsv() {
  if (liquidacionActual.length === 0) {
    alert('No hay datos liquidados para exportar.');
    return;
  }

  const periodo = document.getElementById('liqPeriodo').value;
  const encabezados = [
    'Documento', 'Empleado', 'Cargo', 'Dias', 'Salario_Proporcional',
    'Aux_Transporte', 'Extras_Bonos', 'Salud_4%', 'Pension_4%', 'Otras_Deducciones', 'Neto_Pagar'
  ];

  const filas = liquidacionActual.map((item) => [
    item.documento,
    `"${item.nombre}"`,
    `"${item.cargo}"`,
    item.diasTrabajados,
    item.salarioProporcional,
    item.auxilioProporcional,
    item.extrasBonos,
    item.deduccionSalud,
    item.deduccionPension,
    item.otrasDeducciones,
    item.netoPagar
  ].join(';'));

  const csvContenido = '\uFEFF' + [encabezados.join(';'), ...filas].join('\n');
  const blob = new Blob([csvContenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `nomina_${periodo}.csv`;
  enlace.click();
  URL.revokeObjectURL(url);
} // Fin exportarLiquidacionCsv

/**
 * Configura eventos del modal de comprobante de pago
 */
function configurarEventosModal() {
  const modal = document.getElementById('modalDesprendible');
  document.getElementById('btnCerrarModal').addEventListener('click', () => {
    modal.classList.remove('abierto');
  });

  document.getElementById('btnImprimirDesprendible').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('btnEnviarWhatsappDesprendible').addEventListener('click', () => {
    enviarComprobanteWhatsapp();
  });
} // Fin configurarEventosModal

/**
 * Muestra el desprendible de pago detallado de un empleado
 */
function abrirDesprendible(index) {
  const item = liquidacionActual[index];
  if (!item) return;

  desprendibleSeleccionado = item;
  const { empresaNombre } = obtenerTenantActivo();
  const periodo = document.getElementById('liqPeriodo').value;

  const html = `
    <h4>${empresaNombre}</h4>
    <p><strong>Comprobante de Pago de Nómina - Periodo ${periodo}</strong></p>
    <hr>
    <p><strong>Empleado:</strong> ${item.nombre} (${item.documento})</p>
    <p><strong>Cargo:</strong> ${item.cargo} | <strong>Días trabajados:</strong> ${item.diasTrabajados}</p>
    <hr>
    <div class="desprendible-linea"><span>Salario devengado:</span><span>${formatearCOP(item.salarioProporcional)}</span></div>
    <div class="desprendible-linea"><span>Auxilio de transporte:</span><span>${formatearCOP(item.auxilioProporcional)}</span></div>
    <div class="desprendible-linea"><span>Horas extras / Bonificaciones:</span><span>${formatearCOP(item.extrasBonos)}</span></div>
    <div class="desprendible-linea"><span>(-) Aporte Salud (4%):</span><span>-${formatearCOP(item.deduccionSalud)}</span></div>
    <div class="desprendible-linea"><span>(-) Aporte Pensión (4%):</span><span>-${formatearCOP(item.deduccionPension)}</span></div>
    <div class="desprendible-linea"><span>(-) Otras deducciones:</span><span>-${formatearCOP(item.otrasDeducciones)}</span></div>
    <div class="desprendible-linea desprendible-total"><span>NETO A PAGAR:</span><span>${formatearCOP(item.netoPagar)}</span></div>
    <p><small>Cuenta destino: ${item.banco || 'N/A'} - ${item.cuenta || 'N/A'}</small></p>
  `;

  document.getElementById('contenidoDesprendible').innerHTML = html;
  document.getElementById('modalDesprendible').classList.add('abierto');
} // Fin abrirDesprendible

/**
 * Envía el resumen del desprendible al WhatsApp del empleado sin backend
 */
function enviarComprobanteWhatsapp() {
  if (!desprendibleSeleccionado) return;
  const item = desprendibleSeleccionado;
  const { empresaNombre } = obtenerTenantActivo();
  const periodo = document.getElementById('liqPeriodo').value;

  const mensaje = `Hola *${item.nombre}*, te compartimos tu desprendible de nómina de *${empresaNombre}* (${periodo}):\n` +
    `• Días trabajados: ${item.diasTrabajados}\n` +
    `• Total devengado: ${formatearCOP(item.totalDevengado)}\n` +
    `• Total deducciones: ${formatearCOP(item.totalDeducido)}\n` +
    `• *Neto a pagar: ${formatearCOP(item.netoPagar)}*`;

  const telefono = (item.telefono || '').replace(/\D/g, '');
  const url = telefono
    ? `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
    : `https://wa.me/?text=${encodeURIComponent(mensaje)}`;

  window.open(url, '_blank');
} // Fin enviarComprobanteWhatsapp

/**
 * Actualiza las tarjetas KPI del dashboard de nómina
 */
function actualizarDashboard() {
  const empleados = cargarEmpleados();
  const activos = empleados.filter((e) => e.estado === 'ACTIVO');
  const historial = cargarHistorialNominas();

  const costoBaseMensual = activos.reduce((sum, emp) => {
    const aux = aplicaAuxilioTransporte(emp) ? NOMINA_CONFIG.AUXILIO_TRANSPORTE : 0;
    return sum + emp.salario + aux;
  }, 0);

  document.getElementById('kpiEmpleadosActivos').textContent =
    `${activos.length} / ${NOMINA_CONFIG.MAX_EMPLEADOS}`;
  document.getElementById('kpiCostoMensual').textContent = formatearCOP(costoBaseMensual);
  document.getElementById('kpiNominasCerradas').textContent = historial.length;
} // Fin actualizarDashboard