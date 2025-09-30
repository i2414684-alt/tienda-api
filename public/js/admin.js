document.addEventListener('DOMContentLoaded', () => {
  const tablaProductos = document.getElementById('tablaProductos');
  const productoForm = document.getElementById('productoForm');
  const modalEl = document.getElementById('productoModal');
  const modal = new bootstrap.Modal(modalEl);

  const idInput = document.getElementById('idProducto');
  const nombreInput = document.getElementById('nombreProducto');
  const precioInput = document.getElementById('precioProducto');
  const categoriaSelect = document.getElementById('categoriaProducto');
  const imagenInput = document.getElementById('imagenProducto');

  let productosCache = [];

  // --- Cargar categorías ---
  async function cargarCategorias() {
    try {
      const res = await fetch('/categorias');
      const categorias = await res.json();
      categoriaSelect.innerHTML = '<option value="">-- Selecciona --</option>';
      categorias.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.idCategoria;
        opt.textContent = c.nombreCategoria;
        categoriaSelect.appendChild(opt);
      });
    } catch (err) {
      console.error('Error al cargar categorías', err);
    }
  }

  // --- Cargar productos ---
  async function cargarProductos() {
    try {
      const res = await fetch('/productos');
      const productos = await res.json();
      productosCache = productos;
      tablaProductos.innerHTML = '';

      productos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${p.idProducto}</td>
          <td style="width:100px">
            <img src="${p.imagen || 'https://via.placeholder.com/80'}" 
                 alt="${p.nombreProducto}" 
                 style="height:60px; object-fit:contain;" 
                 class="img-thumbnail">
          </td>
          <td>${p.nombreProducto}</td>
          <td>S/. ${parseFloat(p.precio).toFixed(2)}</td>
          <td>${p.categoria || ''}</td>
          <td>
            <button class="btn btn-sm btn-warning editar me-1" data-id="${p.idProducto}">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-danger eliminar" data-id="${p.idProducto}">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        `;
        tablaProductos.appendChild(tr);
      });
    } catch (err) {
      console.error('Error al cargar productos', err);
    }
  }

  // --- Abrir modal en modo "nuevo" ---
  document.querySelector('[data-bs-target="#productoModal"]')?.addEventListener('click', () => {
    idInput.value = '';
    productoForm.reset();
  });

  // --- Delegación de eventos (editar / eliminar) ---
  tablaProductos.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = btn.dataset.id;

    // Eliminar
    if (btn.classList.contains('eliminar')) {
      if (!confirm('¿Eliminar producto?')) return;
      try {
        await fetch(`/productos/${id}`, { method: 'DELETE' });
        cargarProductos();
      } catch (err) {
        console.error('Error al eliminar', err);
      }
    }

    // Editar
    if (btn.classList.contains('editar')) {
      const prod = productosCache.find(p => p.idProducto == id);
      if (!prod) return;
      idInput.value = prod.idProducto;
      nombreInput.value = prod.nombreProducto;
      precioInput.value = prod.precio;
      categoriaSelect.value = prod.idCategoria || '';
      imagenInput.value = prod.imagen || '';
      modal.show();
    }
  });

  // --- Guardar (crear o actualizar) ---
  productoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const idProducto = idInput.value;
    const nombreProducto = nombreInput.value.trim();
    const precio = parseFloat(precioInput.value);
    const idCategoria = categoriaSelect.value;
    const urlImagen = imagenInput.value.trim();

    try {
      if (idProducto) {
        // UPDATE producto
        await fetch(`/productos/${idProducto}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombreProducto, precio, idCategoria })
        });

        if (urlImagen) {
          await fetch('/imagenes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: urlImagen, idProducto })
          });
        }
      } else {
        // CREATE producto
        const resProd = await fetch('/productos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombreProducto, precio, idCategoria })
        });
        const nuevoProd = await resProd.json();

        if (urlImagen && nuevoProd.idProducto) {
          await fetch('/imagenes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: urlImagen, idProducto: nuevoProd.idProducto })
          });
        }
      }

      modal.hide();
      productoForm.reset();
      cargarProductos();
    } catch (err) {
      console.error('Error al guardar producto', err);
    }
  });

  // --- Botón salir ---
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('rol');
      window.location.href = 'index.html';
    });
  }

  // --- Validar acceso admin ---
  if (localStorage.getItem('rol') !== 'admin') {
    alert('Acceso denegado 🚫');
    window.location.href = 'index.html';
    return;
  }

  // Inicial
  cargarCategorias();
  cargarProductos();
});
