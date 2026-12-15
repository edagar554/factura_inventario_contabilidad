function agregarCarrito(producto) {
    let alerta = document.getElementById('alerta');
    if (!alerta) {
        // Creamos la alerta dinámicamente si no existe en el HTML
        alerta = document.createElement('div');
        alerta.id = 'alerta';
        alerta.style.cssText = "display: none; position: fixed; top: 20px; right: 20px; background: #d4af37; color: #1a0608; padding: 12px 20px; border-radius: 8px; font-weight: bold; z-index: 9999; box-shadow: 0 4px 15px rgba(0,0,0,0.5); transition: opacity 0.3s ease;";
        document.body.appendChild(alerta);
    }
    alerta.textContent = `${producto} agregado al carrito 🛒`;
    alerta.style.display = "block";
    alerta.style.opacity = "1";
    
    setTimeout(() => {
        alerta.style.opacity = "0";
        setTimeout(() => alerta.style.display = "none", 300);
    }, 2500);
}

document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('catalogo-dinamico');
  const sonidoPop = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_7f9b7b7d18.mp3?filename=click-pop-1-173172.mp3");
  
  // Función para renderizar los productos
  function renderizarMenu() {
    if (!contenedor) return;
    contenedor.innerHTML = ''; // Limpiar contenedor antes de pintar

    const productosGuardados = JSON.parse(localStorage.getItem('papas_productos')) || [];

    if (productosGuardados.length === 0) {
      contenedor.innerHTML = '<p style="color: #aaa; text-align: center; grid-column: 1/-1;">No hay productos en el catálogo actualmente.</p>';
      return;
    }

    productosGuardados.forEach((producto, index) => {
      const precioNumerico = Number(producto.costo) || 0;
      const precioFormateado = `$${precioNumerico.toLocaleString('es-CO')}`;

      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.descripcion}">
        <h3>${producto.descripcion}</h3>
        <p>${producto.descripcion}</p>
        <span class="precio">${precioFormateado}</span>
        <div style="display: flex; gap: 8px; margin-top: 10px;">
          <button class="btn-agregar" data-nombre="${producto.descripcion}" data-precio="${precioNumerico}" style="flex: 2; background: linear-gradient(135deg, #2c0b0e 0%, #4a1217 100%); color: #d4af37; border: 1px solid #d4af37; border-radius: 20px; padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;">🛒 Agregar</button>
          <button class="btn-eliminar-menu" data-index="${index}" style="flex: 1; background-color: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; border-radius: 20px; padding: 9px 12px; font-size: 13px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">🗑️ Borrar</button>
        </div>
      `;

      contenedor.prepend(card);
    });
  }

  // Cargar menú al iniciar
  renderizarMenu();

  // 2. Delegación de eventos global (Agregar y Eliminar)
  document.addEventListener('click', (e) => {
    // --- LÓGICA DE ELIMINAR DESDE EL MENÚ ---
    const botonEliminar = e.target.closest('.btn-eliminar-menu');
    if (botonEliminar) {
      const index = parseInt(botonEliminar.getAttribute('data-index'));
      let productos = JSON.parse(localStorage.getItem('papas_productos')) || [];
      
      if (confirm(`¿Estás seguro de eliminar "${productos[index]?.descripcion}" del menú?`)) {
        productos.splice(index, 1);
        localStorage.setItem('papas_productos', JSON.stringify(productos));
        renderizarMenu(); // Volver a pintar el menú actualizado
      }
      return;
    }

    // --- LÓGICA DE AGREGAR AL CARRITO ---
    const botonAgregar = e.target.closest('.btn-agregar');
    if (!botonAgregar) return;

    let nombre = botonAgregar.getAttribute('data-nombre');
    let precioNumerico = parseFloat(botonAgregar.getAttribute('data-precio'));

    if (!nombre || isNaN(precioNumerico)) {
      const card = botonAgregar.closest('.card, .producto') || botonAgregar.parentElement;
      nombre = nombre || card?.querySelector('h3')?.textContent.trim() || 'Producto Gourmet';
      
      if (isNaN(precioNumerico) || precioNumerico === 0) {
        const precioTexto = card?.querySelector('.precio')?.textContent || '0';
        precioNumerico = parseFloat(precioTexto.replace(/[^0-9]/g, '')) || 0;
      }
    }

    if (!nombre) return;

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    const indexCarrito = carrito.findIndex(item => item.nombre === nombre);
    if (indexCarrito > -1) {
      carrito[indexCarrito].cantidad = (carrito[indexCarrito].cantidad || 1) + 1;
    } else {
      carrito.push({ nombre, precio: precioNumerico, cantidad: 1 });
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));

    sonidoPop.play().catch(() => {});
    agregarCarrito(nombre);

    botonAgregar.textContent = "✔ Agregado";
    botonAgregar.classList.add('agregado');
    
    setTimeout(() => {
      botonAgregar.textContent = "Agregar";
      botonAgregar.classList.remove('agregado');
    }, 1200);
  });
});