
/* =========================================================
   EDGAR SAAS TENANT
   CEREBRO DE FACTURACION ELECTRONICA
   Version inicial: almacenamiento local por empresa
   ========================================================= */

(function () {
  'use strict';

  // -------------------------------------------------------
  // 1. IDENTIFICACION DEL TENANT
  // -------------------------------------------------------

  function obtenerTenantId() {
    try {
      if (
        window.TenantAuth &&
        typeof window.TenantAuth.getTenantId === 'function'
      ) {
        return window.TenantAuth.getTenantId();
      }

      const sesion = JSON.parse(
        localStorage.getItem('saas_session') || '{}'
      );

      return sesion.tenantId || sesion.empresaId || 'tenant_default';

    } catch (error) {
      console.error('Error identificando el Tenant:', error);
      return 'tenant_default';
    }
  }

  const TENANT_ID = obtenerTenantId();

  const KEYS = {
    EMPRESA: `${TENANT_ID}_fe_empresa`,
    DOCUMENTOS: `${TENANT_ID}_fe_documentos`,
    CONSECUTIVO: `${TENANT_ID}_fe_consecutivo`
  };


  // -------------------------------------------------------
  // 2. REFERENCIAS HTML
  // -------------------------------------------------------

  const DOM = {
    volver: document.getElementById('btn-volver'),

    estadoConexion: document.getElementById('estado-conexion'),

    totalFacturas: document.getElementById('total-facturas'),
    facturasValidadas: document.getElementById('facturas-validadas'),
    facturasPendientes: document.getElementById('facturas-pendientes'),
    facturasError: document.getElementById('facturas-error'),

    empresaNit: document.getElementById('empresa-nit'),
    empresaDv: document.getElementById('empresa-dv'),
    empresaRazon: document.getElementById('empresa-razon'),
    empresaRegimen: document.getElementById('empresa-regimen'),
    empresaDireccion: document.getElementById('empresa-direccion'),
    empresaCorreo: document.getElementById('empresa-correo'),
    btnGuardarEmpresa: document.getElementById('btn-guardar-empresa'),

    tipoDocumento: document.getElementById('tipo-documento'),
    clienteTipoId: document.getElementById('cliente-tipo-id'),
    clienteDocumento: document.getElementById('cliente-documento'),
    clienteNombre: document.getElementById('cliente-nombre'),
    clienteCorreo: document.getElementById('cliente-correo'),
    clienteDireccion: document.getElementById('cliente-direccion'),

    productosBody: document.getElementById('fe-productos-body'),
    btnAgregarProducto: document.getElementById('btn-agregar-producto'),

    subtotal: document.getElementById('fe-subtotal'),
    impuestos: document.getElementById('fe-impuestos'),
    total: document.getElementById('fe-total'),

    btnGuardarBorrador: document.getElementById('btn-guardar-borrador'),
    btnValidarFactura: document.getElementById('btn-validar-factura'),

    historialBody: document.getElementById('fe-historial-body')
  };


  // -------------------------------------------------------
  // 3. ESTADO DEL MODULO
  // -------------------------------------------------------

  let empresa = {};
  let productos = [];
  let documentos = [];


  // -------------------------------------------------------
  // 4. UTILIDADES
  // -------------------------------------------------------

  function leerJSON(clave, valorInicial) {
    try {
      const contenido = localStorage.getItem(clave);

      if (!contenido) return valorInicial;

      return JSON.parse(contenido);

    } catch (error) {
      console.error('Error leyendo almacenamiento:', error);
      return valorInicial;
    }
  }

  function guardarJSON(clave, contenido) {
    try {
      localStorage.setItem(clave, JSON.stringify(contenido));
      return true;

    } catch (error) {
      console.error('Error guardando información:', error);

      alert(
        'No fue posible guardar la información. ' +
        'Verifica el almacenamiento disponible del navegador.'
      );

      return false;
    }
  }

  function moneda(valor) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Number(valor) || 0);
  }

  function escaparHTML(valor) {
    return String(valor ?? '').replace(/[&<>"']/g, function (caracter) {
      const equivalencias = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      };

      return equivalencias[caracter];
    });
  }

  function fechaLegible(fecha) {
    return new Date(fecha).toLocaleString('es-CO');
  }

  function generarReferencia() {
    let consecutivo = Number(
      localStorage.getItem(KEYS.CONSECUTIVO) || 1000
    );

    consecutivo++;

    localStorage.setItem(
      KEYS.CONSECUTIVO,
      String(consecutivo)
    );

    return `FE-${TENANT_ID}-${consecutivo}`;
  }


  // -------------------------------------------------------
  // 5. CARGAR DATOS DE LA EMPRESA
  // -------------------------------------------------------

  function cargarEmpresa() {
    empresa = leerJSON(KEYS.EMPRESA, {});

    DOM.empresaNit.value = empresa.nit || '';
    DOM.empresaDv.value = empresa.dv || '';
    DOM.empresaRazon.value = empresa.razonSocial || '';
    DOM.empresaRegimen.value = empresa.regimen || '';
    DOM.empresaDireccion.value = empresa.direccion || '';
    DOM.empresaCorreo.value = empresa.correo || '';
  }

  function guardarEmpresa() {
    const nuevaEmpresa = {
      nit: DOM.empresaNit.value.trim(),
      dv: DOM.empresaDv.value.trim(),
      razonSocial: DOM.empresaRazon.value.trim(),
      regimen: DOM.empresaRegimen.value,
      direccion: DOM.empresaDireccion.value.trim(),
      correo: DOM.empresaCorreo.value.trim(),
      fechaActualizacion: new Date().toISOString()
    };

    if (
      !nuevaEmpresa.nit ||
      !nuevaEmpresa.dv ||
      !nuevaEmpresa.razonSocial ||
      !nuevaEmpresa.regimen ||
      !nuevaEmpresa.direccion ||
      !nuevaEmpresa.correo
    ) {
      alert('Completa todos los datos tributarios de la empresa.');
      return;
    }

    if (
      !/^[0-9]+$/.test(nuevaEmpresa.nit) ||
      !/^[0-9]$/.test(nuevaEmpresa.dv)
    ) {
      alert('Revisa el NIT y el dígito de verificación.');
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nuevaEmpresa.correo)
    ) {
      alert('Escribe un correo electrónico válido.');
      return;
    }

    if (!guardarJSON(KEYS.EMPRESA, nuevaEmpresa)) return;

    empresa = nuevaEmpresa;

    alert('Datos tributarios guardados correctamente.');
  }


  // -------------------------------------------------------
  // 6. PRODUCTOS Y SERVICIOS
  // -------------------------------------------------------

  function agregarProducto() {
    const nombre = prompt('Nombre del producto o servicio:');

    if (nombre === null) return;

    if (!nombre.trim()) {
      alert('Debes escribir el nombre del producto.');
      return;
    }

    const precioTexto = prompt(
      'Valor unitario en pesos colombianos:'
    );

    if (precioTexto === null) return;

    const precio = Number(precioTexto);

    if (!Number.isFinite(precio) || precio <= 0) {
      alert('El precio debe ser un número mayor que cero.');
      return;
    }

    const impuestoTexto = prompt(
      'Porcentaje de impuesto aplicable al producto (ejemplo: 0, 5 o 19).\n' +
      'Confirma la tarifa correspondiente con tu contador.'
    );

    if (impuestoTexto === null) return;

    const impuesto = Number(impuestoTexto);

    if (
      !Number.isFinite(impuesto) ||
      impuesto < 0 ||
      impuesto > 100
    ) {
      alert('El porcentaje de impuesto no es válido.');
      return;
    }

    productos.push({
      id: `ITEM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nombre: nombre.trim(),
      cantidad: 1,
      precio: Math.round(precio),
      impuesto: impuesto
    });

    renderizarProductos();
  }

  function modificarCantidad(id, nuevaCantidad) {
    const producto = productos.find(item => item.id === id);

    if (!producto) return;

    if (!Number.isInteger(nuevaCantidad) || nuevaCantidad < 1) {
      alert('La cantidad debe ser como mínimo una unidad.');
      return;
    }

    producto.cantidad = nuevaCantidad;

    renderizarProductos();
  }

  function eliminarProducto(id) {
    productos = productos.filter(item => item.id !== id);
    renderizarProductos();
  }


  // -------------------------------------------------------
  // 7. CALCULO DE TOTALES
  // -------------------------------------------------------

  function calcularTotales() {
    let subtotal = 0;
    let impuestos = 0;

    productos.forEach(producto => {
      const base = producto.precio * producto.cantidad;

      const impuesto = Math.round(
        base * (producto.impuesto / 100)
      );

      subtotal += base;
      impuestos += impuesto;
    });

    return {
      subtotal,
      impuestos,
      total: subtotal + impuestos
    };
  }


  // -------------------------------------------------------
  // 8. MOSTRAR PRODUCTOS EN LA TABLA
  // -------------------------------------------------------

  function renderizarProductos() {
    if (productos.length === 0) {
      DOM.productosBody.innerHTML = `
        <tr>
          <td colspan="6">No hay productos agregados.</td>
        </tr>
      `;
    } else {
      DOM.productosBody.innerHTML = productos.map(producto => {
        const base = producto.precio * producto.cantidad;

        const impuesto = Math.round(
          base * producto.impuesto / 100
        );

        const total = base + impuesto;

        return `
          <tr>
            <td>${escaparHTML(producto.nombre)}</td>

            <td>
              <input
                type="number"
                min="1"
                step="1"
                value="${producto.cantidad}"
                data-cantidad="${escaparHTML(producto.id)}"
                aria-label="Cantidad"
              >
            </td>

            <td>${moneda(producto.precio)}</td>

            <td>
              ${producto.impuesto}% · ${moneda(impuesto)}
            </td>

            <td>${moneda(total)}</td>

            <td>
              <button
                type="button"
                class="fe-btn-secondary"
                data-eliminar="${escaparHTML(producto.id)}"
              >
                Quitar
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    actualizarTotales();
  }

  function actualizarTotales() {
    const totales = calcularTotales();

    DOM.subtotal.textContent = moneda(totales.subtotal);
    DOM.impuestos.textContent = moneda(totales.impuestos);
    DOM.total.textContent = moneda(totales.total);
  }


  // -------------------------------------------------------
  // 9. DATOS DEL CLIENTE
  // -------------------------------------------------------

  function obtenerCliente() {
    return {
      tipoIdentificacion: DOM.clienteTipoId.value,
      documento: DOM.clienteDocumento.value.trim(),
      nombre: DOM.clienteNombre.value.trim(),
      correo: DOM.clienteCorreo.value.trim(),
      direccion: DOM.clienteDireccion.value.trim()
    };
  }

  function validarCliente() {
    const cliente = obtenerCliente();

    if (!cliente.documento || !cliente.nombre) {
      alert(
        'Para preparar el documento debes ingresar ' +
        'la identificación y el nombre del comprador.'
      );

      return false;
    }

    if (
      cliente.correo &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente.correo)
    ) {
      alert('El correo del comprador no es válido.');
      return false;
    }

    return true;
  }


  // -------------------------------------------------------
  // 10. CONSTRUIR DOCUMENTO
  // -------------------------------------------------------

  function construirDocumento(estado) {
    const tipo = DOM.tipoDocumento.value;
    const totales = calcularTotales();

    return {
      referencia: generarReferencia(),

      tenantId: TENANT_ID,

      tipoDocumento: tipo,

      tipoNombre: tipo === '01'
        ? 'Factura electrónica de venta'
        : tipo === '91'
          ? 'Nota crédito'
          : 'Nota débito',

      estado: estado,

      fechaISO: new Date().toISOString(),

      empresa: { ...empresa },

      cliente: obtenerCliente(),

      items: productos.map(producto => ({
        ...producto
      })),

      subtotal: totales.subtotal,
      impuestos: totales.impuestos,
      total: totales.total,

      cufe: null,

      observacion:
        'Documento interno. No transmitido ni validado por la DIAN.'
    };
  }


  // -------------------------------------------------------
  // 11. GUARDAR DOCUMENTO
  // -------------------------------------------------------

  function registrarDocumento(estado) {
    if (productos.length === 0) {
      alert('Agrega al menos un producto o servicio.');
      return;
    }

    if (!empresa.nit || !empresa.razonSocial) {
      alert('Primero guarda los datos tributarios de la empresa.');
      return;
    }

    if (estado === 'PREPARADA') {
      if (!validarCliente()) return;

      // Las notas necesitan una factura de referencia.
      // Ese campo todavía no existe en nuestra interfaz.
      if (DOM.tipoDocumento.value !== '01') {
        alert(
          'Las notas crédito y débito requieren asociar ' +
          'un documento electrónico anterior. ' +
          'Activaremos esa función en una siguiente etapa.'
        );

        return;
      }
    }

    const documento = construirDocumento(estado);

    documentos.push(documento);

    if (!guardarJSON(KEYS.DOCUMENTOS, documentos)) {
      documentos.pop();
      return;
    }

    renderizarHistorial();
    actualizarIndicadores();

    if (estado === 'BORRADOR') {
      alert(
        'Borrador guardado correctamente.\n' +
        'Referencia interna: ' + documento.referencia
      );
    } else {
      alert(
        'Documento preparado correctamente.\n\n' +
        'Referencia interna: ' + documento.referencia +
        '\n\nTodavía no ha sido transmitido ni validado por la DIAN.'
      );
    }
  }


  // -------------------------------------------------------
  // 12. HISTORIAL DE DOCUMENTOS
  // -------------------------------------------------------

  function renderizarHistorial() {
    if (documentos.length === 0) {
      DOM.historialBody.innerHTML = `
        <tr>
          <td colspan="6">No hay documentos registrados.</td>
        </tr>
      `;

      return;
    }

    const ordenados = [...documentos].reverse();

    DOM.historialBody.innerHTML = ordenados.map(documento => {
      const cliente = escaparHTML(
        documento.cliente?.nombre || 'Sin nombre'
      );

      const estadoTexto = documento.estado === 'BORRADOR'
        ? 'Borrador'
        : documento.estado === 'PREPARADA'
          ? 'Preparada · Pendiente DIAN'
          : documento.estado === 'VALIDADA'
            ? 'Validada DIAN'
            : 'Con error';

      const referencia = documento.cufe
        ? escaparHTML(documento.cufe)
        : `Ref. interna: ${escaparHTML(documento.referencia)}`;

      return `
        <tr>
          <td>
            ${escaparHTML(documento.tipoNombre)}
          </td>

          <td>
            ${escaparHTML(fechaLegible(documento.fechaISO))}
          </td>

          <td>${cliente}</td>

          <td>${moneda(documento.total)}</td>

          <td>${estadoTexto}</td>

          <td>${referencia}</td>
        </tr>
      `;
    }).join('');
  }


  // -------------------------------------------------------
  // 13. INDICADORES DEL PANEL
  // -------------------------------------------------------

  function actualizarIndicadores() {
    const generadas = documentos.filter(documento =>
      documento.estado === 'PREPARADA' ||
      documento.estado === 'VALIDADA'
    ).length;

    const validadas = documentos.filter(documento =>
      documento.estado === 'VALIDADA'
    ).length;

    const pendientes = documentos.filter(documento =>
      documento.estado === 'BORRADOR' ||
      documento.estado === 'PREPARADA'
    ).length;

    const errores = documentos.filter(documento =>
      documento.estado === 'ERROR'
    ).length;

    DOM.totalFacturas.textContent = generadas;
    DOM.facturasValidadas.textContent = validadas;
    DOM.facturasPendientes.textContent = pendientes;
    DOM.facturasError.textContent = errores;
  }


  // -------------------------------------------------------
  // 14. CARGA INICIAL
  // -------------------------------------------------------

  function inicializar() {
    empresa = leerJSON(KEYS.EMPRESA, {});
    documentos = leerJSON(KEYS.DOCUMENTOS, []);

    if (!Array.isArray(documentos)) {
      documentos = [];
    }

    cargarEmpresa();

    DOM.estadoConexion.textContent =
      'Modo local · Proveedor DIAN no conectado';

    renderizarProductos();
    renderizarHistorial();
    actualizarIndicadores();
  }


  // -------------------------------------------------------
  // 15. EVENTOS
  // -------------------------------------------------------

  document.addEventListener('DOMContentLoaded', function () {

    inicializar();

    DOM.btnGuardarEmpresa.addEventListener(
      'click',
      guardarEmpresa
    );

    DOM.btnAgregarProducto.addEventListener(
      'click',
      agregarProducto
    );

    DOM.btnGuardarBorrador.addEventListener(
      'click',
      function () {
        registrarDocumento('BORRADOR');
      }
    );

    DOM.btnValidarFactura.addEventListener(
      'click',
      function () {
        registrarDocumento('PREPARADA');
      }
    );

    DOM.productosBody.addEventListener('change', function (evento) {
      const id = evento.target.dataset.cantidad;

      if (!id) return;

      const cantidad = Number(evento.target.value);

      modificarCantidad(id, cantidad);
    });

    DOM.productosBody.addEventListener('click', function (evento) {
      const boton = evento.target.closest('[data-eliminar]');

      if (!boton) return;

      eliminarProducto(boton.dataset.eliminar);
    });

    DOM.volver.addEventListener('click', function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'indexR.html';
      }
    });

  });

})();
