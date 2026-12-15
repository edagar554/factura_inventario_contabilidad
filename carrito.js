document.addEventListener('DOMContentLoaded', () => {
  // --- 1. SELECCIONAMOS ELEMENTOS CLAVE ---
  const totalElemento = document.getElementById('total');
  const botonComprar = document.querySelector('.btn-comprar');
  const botonWhatsApp = document.getElementById('btnWhatsApp');
  
  // Creamos la lista del carrito dinámicamente si no existe en el HTML
  let listaCarrito = document.querySelector('.lista-carrito');
  if (!listaCarrito) {
    listaCarrito = document.createElement('ul');
    listaCarrito.classList.add('lista-carrito');
    document.querySelector('.carrito-final')?.before(listaCarrito);
  }

  // --- 2. VARIABLES Y ESTADO ---
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  let total = carrito.reduce((suma, p) => suma + (Number(p.precio) * Number(p.cantidad || 1)), 0);
  const numeroWhatsApp = "573012492550"; // ✅ Número de WhatsApp

  // --- 3. INICIALIZACIÓN ---
  actualizarTotal();
  mostrarCarrito();

  // --- 4. FUNCIONES AUXILIARES ---
  function formatearPrecio(valor) {
    return `$${Number(valor || 0).toLocaleString('es-CO')}`;
  }

  function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  function actualizarTotal() {
    total = carrito.reduce((suma, p) => suma + (Number(p.precio) * Number(p.cantidad || 1)), 0);
    if (totalElemento) {
      totalElemento.textContent = formatearPrecio(total);
    }
  }

  function mostrarCarrito() {
    if (!listaCarrito) return;
    listaCarrito.innerHTML = '';
    
    if (carrito.length === 0) {
      listaCarrito.innerHTML = '<li style="text-align: center; color: #888; padding: 15px;">Tu carrito está vacío 🛒</li>';
      return;
    }

    carrito.forEach((item, index) => {
      const cantidad = item.cantidad || 1;
      const subtotal = Number(item.precio) * cantidad;
      const li = document.createElement('li');
      li.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(212,175,55,0.2);";
      
      li.innerHTML = `
        <span style="color: #fff; font-size: 0.95rem;">${item.nombre} <b style="color: #d4af37;">(${cantidad}x)</b> - ${formatearPrecio(subtotal)}</span>
        <button class="btn-eliminar" data-index="${index}" style="background: #a91e2c; color: #fff; border: none; border-radius: 4px; padding: 5px 10px; cursor: pointer; font-size: 0.8rem;">✖</button>
      `;
      listaCarrito.appendChild(li);
    });

    // Activar botones eliminar de cada producto
    document.querySelectorAll('.btn-eliminar').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        carrito.splice(index, 1);
        guardarCarrito();
        actualizarTotal();
        mostrarCarrito();
      });
    });
  }

  // --- 5. BOTÓN "FINALIZAR COMPRA" (Alerta local del resumen) ---
  if (botonComprar) {
    botonComprar.addEventListener('click', () => {
      if (carrito.length === 0) {
        alert('🛒 Tu carrito está vacío.');
        return;
      }

      let resumen = '🍟 Has comprado:\n\n';
      carrito.forEach((item, i) => {
        const cant = item.cantidad || 1;
        resumen += `${i + 1}. ${item.nombre} (${cant}x) - ${formatearPrecio(item.precio * cant)}\n`;
      });
      resumen += `\nTotal a pagar: ${formatearPrecio(total)} 💰`;

      alert(resumen);

      carrito = [];
      guardarCarrito();
      actualizarTotal();
      mostrarCarrito();
    });
  }

  // --- 6. BOTÓN DE WHATSAPP QUIRÚRGICO (Sin PHP, directo y limpio) ---
  if (botonWhatsApp) {
    botonWhatsApp.addEventListener("click", (e) => {
      e.preventDefault();
      
      if (carrito.length === 0) {
        alert("Tu carrito está vacío 😅 ¡Agrega algo rico del menú primero!");
        return;
      }

      // Capturamos los datos directamente de los inputs
      const nombre = document.getElementById("nombreCliente")?.value.trim();
      const telefono = document.getElementById("telefonoCliente")?.value.trim();
      const direccion = document.getElementById("direccionCliente")?.value.trim();

      // Validación rápida
      if (!nombre || !telefono || !direccion) {
        alert("Por favor completa tu Nombre, Dirección y Teléfono antes de enviar el pedido 📝");
        document.getElementById("nombreCliente")?.focus();
        return;
      }

      const fecha = new Date();
      const fechaHora = fecha.toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" });
      const numeroFactura = "FAC-" + Math.floor(1000 + Math.random() * 9000);

      let detalleProductos = carrito
        .map((item) => {
          const cant = item.cantidad || 1;
          return `▪️ *${item.nombre} (${cant}x)* ........ *${formatearPrecio(item.precio * cant)}*`;
        })
        .join("\n");

      let totalFinal = carrito.reduce((sum, item) => sum + (Number(item.precio) * (item.cantidad || 1)), 0);

      let facturaMensaje = `🧾 *FACTURA DE VENTA* 🧾
*SAAS tenant* 🍟
--------------------------------
📄 *Factura N°:* ${numeroFactura}
📅 *Fecha:* ${fechaHora}
--------------------------------
👤 *CLIENTE:*
- Nombre: ${nombre}
- Teléfono: ${telefono}
- Dirección: ${direccion}
--------------------------------
🛒 *DETALLE DE COMPRA:*
${detalleProductos}
--------------------------------
💰 *TOTAL A PAGAR:* *${formatearPrecio(totalFinal)}*
--------------------------------
🙏 *¡Gracias por tu compra en SAAS tenant!* 🥔`;

      // 1. ABRIR WHATSAPP AL INSTANTE
      const urlWp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(facturaMensaje)}`;
      window.open(urlWp, "_blank");

      // 2. LIMPIAR EL CARRITO Y LOS INPUTS DE INMEDIATO
      carrito = [];
      guardarCarrito();
      actualizarTotal();
      mostrarCarrito();
      
      document.getElementById("nombreCliente").value = "";
      document.getElementById("telefonoCliente").value = "";
      document.getElementById("direccionCliente").value = "";
    });
  }
});