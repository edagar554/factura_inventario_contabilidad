function leerStorageArray(clave) {
  try {
    const raw = JSON.parse(localStorage.getItem(clave));
    return Array.isArray(raw) ? raw : [];
  } catch (err) {
    console.error(`Error leyendo ${clave}:`, err);
    return [];
  }
}

function guardarStorageArray(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (err) {
    console.error(`Error guardando ${clave}:`, err);
    return false;
  }
}

function agregarCarrito(producto) {
  let alerta = document.getElementById('alerta');
  if (!alerta) {
    alerta = document.createElement('div');
    alerta.id = 'alerta';
    alerta.className = 'alerta-toast';
    alerta.setAttribute('role', 'status');
    alerta.setAttribute('aria-live', 'polite');
    document.body.appendChild(alerta);
  }

  alerta.textContent = `${producto} agregado al carrito 🛒`;
  alerta.classList.add('visible');

  clearTimeout(agregarCarrito._hideTimer);
  clearTimeout(agregarCarrito._clearTimer);

  agregarCarrito._hideTimer = setTimeout(() => {
    alerta.classList.remove('visible');
    agregarCarrito._clearTimer = setTimeout(() => {
      alerta.textContent = '';
    }, 300);
  }, 2500);
}

document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('catalogo-dinamico');
  const sonidoPop = new Audio(
    'https://cdn.pixabay.com/download/audio/2022/03/15/audio_7f9b7b7d18.mp3?filename=click-pop-1-173172.mp3'
  );

  function renderizarMenu() {
    if (!contenedor) return;

    const productosGuardados = leerStorageArray('papas_productos');

    if (productosGuardados.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'catalogo-vacio';
      vacio.textContent = 'No hay productos en el catálogo actualmente.';
      contenedor.replaceChildren(vacio);
      return;
    }

    const fragmento = document.createDocumentFragment();

    productosGuardados.forEach((producto, index) => {
      const nombre = String(producto?.descripcion || 'Producto sin descripción');
      const precioNumerico = Number(producto?.costo) || 0;
      const precioFormateado = `$${precioNumerico.toLocaleString('es-CO')}`;
      const imagenSrc = producto?.imagen || 'imagenes/imagen20.jpg';

      const card = document.createElement('article');
      card.className = 'card';

      const img = document.createElement('img');
      img.src = imagenSrc;
      img.alt = nombre;

      const titulo = document.createElement('h3');
      titulo.textContent = nombre;

      const desc = document.createElement('p');
      desc.textContent = nombre;

      const precio = document.createElement('span');
      precio.className = 'precio';
      precio.textContent = precioFormateado;

      const acciones = document.createElement('div');
      acciones.className = 'card-acciones';

      const btnAgregar = document.createElement('button');
      btnAgregar.type = 'button';
      btnAgregar.className = 'btn-agregar';
      btnAgregar.dataset.nombre = nombre;
      btnAgregar.dataset.precio = String(precioNumerico);
      btnAgregar.textContent = '🛒 Agregar';

      const btnEliminar = document.createElement('button');
      btnEliminar.type = 'button';
      btnEliminar.className = 'btn-eliminar-menu';
      btnEliminar.dataset.index = String(index);
      btnEliminar.textContent = '🗑️ Borrar';

      acciones.append(btnAgregar, btnEliminar);
      card.append(img, titulo, desc, precio, acciones);
      fragmento.appendChild(card);
    });

    // Orden inverso para mostrar primero los más recientes sin alterar índices
    const nodos = Array.from(fragmento.children).reverse();
    contenedor.replaceChildren(...nodos);
  }

  renderizarMenu();

  document.addEventListener('click', (e) => {
    const botonEliminar = e.target.closest('.btn-eliminar-menu');
    if (botonEliminar) {
      const index = Number.parseInt(botonEliminar.dataset.index, 10);
      const productos = leerStorageArray('papas_productos');

      if (Number.isNaN(index) || !productos[index]) return;

      if (confirm(`¿Estás seguro de eliminar "${productos[index].descripcion}" del menú?`)) {
        productos.splice(index, 1);
        if (guardarStorageArray('papas_productos', productos)) {
          renderizarMenu();
        }
      }
      return;
    }

    const botonAgregar = e.target.closest('.btn-agregar');
    if (!botonAgregar) return;

    let nombre = botonAgregar.dataset.nombre || '';
    let precioNumerico = Number.parseFloat(botonAgregar.dataset.precio);

    if (!nombre || Number.isNaN(precioNumerico)) {
      const card = botonAgregar.closest('.card, .producto') || botonAgregar.parentElement;
      nombre = nombre || card?.querySelector('h3')?.textContent.trim() || 'Producto Gourmet';

      if (Number.isNaN(precioNumerico) || precioNumerico === 0) {
        const precioTexto = card?.querySelector('.precio')?.textContent || '0';
        precioNumerico = Number.parseFloat(precioTexto.replace(/[^0-9]/g, '')) || 0;
      }
    }

    if (!nombre) return;

    const carrito = leerStorageArray('carrito');
    const indexCarrito = carrito.findIndex((item) => item.nombre === nombre);

    if (indexCarrito > -1) {
      carrito[indexCarrito].cantidad = (Number(carrito[indexCarrito].cantidad) || 1) + 1;
    } else {
      carrito.push({ nombre, precio: precioNumerico, cantidad: 1 });
    }

    if (!guardarStorageArray('carrito', carrito)) return;

    sonidoPop.play().catch(() => {});
    agregarCarrito(nombre);

    const textoOriginal = botonAgregar.dataset.labelOriginal || botonAgregar.textContent;
    botonAgregar.dataset.labelOriginal = textoOriginal;
    botonAgregar.textContent = '✔ Agregado';
    botonAgregar.classList.add('agregado');

    clearTimeout(botonAgregar._resetTimer);
    botonAgregar._resetTimer = setTimeout(() => {
      botonAgregar.textContent = textoOriginal;
      botonAgregar.classList.remove('agregado');
    }, 1200);
  });
});
