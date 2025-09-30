document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('contenedorProductos');
  const filtro = document.getElementById('categoriaSelect');
  let productos = [];

  // Cargar categorías
  async function cargarCategorias() {
    try {
      const res = await fetch('/categorias');
      if (!res.ok) throw new Error('Error al obtener categorías');
      const categorias = await res.json();

      filtro.innerHTML = '<option value="">Todas</option>';
      categorias.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.idCategoria;              // 👈 ahora usa ID real
        opt.textContent = c.nombreCategoria;
        filtro.appendChild(opt);
      });
    } catch (err) {
      console.error(err);
    }
  }

  // Cargar productos
  async function cargarProductos() {
    try {
      const res = await fetch('/productos');
      if (!res.ok) throw new Error('Error al obtener productos');
      productos = await res.json();
      mostrarProductos(productos);
    } catch (err) {
      console.error(err);
    }
  }

function mostrarProductos(lista) {
  contenedor.innerHTML = '';
  if (lista.length === 0) {
    contenedor.innerHTML = '<p class="text-muted">No hay productos disponibles.</p>';
    return;
  }

  lista.forEach(p => {
    const card = document.createElement('div');
    card.className = 'col-md-3 mb-4';
    card.innerHTML = `
  <div class="card h-100 shadow-sm" style="min-width: 180px; max-width: 200px;">
    <div class="ratio ratio-1x1 bg-light d-flex align-items-center justify-content-center">
      <img src="${p.imagen || 'https://via.placeholder.com/200'}" 
           class="img-fluid" 
           style="max-height: 100%; max-width: 100%; object-fit: contain;" 
           alt="${p.nombreProducto}">
    </div>
    <div class="card-body d-flex flex-column p-2">
      <h6 class="card-title mb-1 text-start">${p.nombreProducto}</h6>
      <p class="text-muted small mb-1 text-start">Categoría: ${p.categoria}</p>
      <p class="fw-bold text-primary mb-2 text-start">S/. ${p.precio}</p>
      <button class="btn btn-sm btn-success mt-auto agregar-carrito" data-id="${p.idProducto}">
        Agregar al carrito <i class="bi bi-cart-plus"></i>
      </button>
    </div>
  </div>
`;

    contenedor.appendChild(card);
  });
}

// --- Login ---
const loginForm = document.getElementById('loginForm');

if (loginForm) { // 👈 evita error si no está en la página
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    if (usuario === 'admin' && password === '1234') {
      alert('Bienvenido Admin 👋');
      localStorage.setItem('rol', 'admin'); // guardamos que es admin
      window.location.href = 'admin.html'; // redirige al panel CRUD
    } else {
      alert('Credenciales incorrectas ❌');
    }
  });
}



  // Filtrar productos por categoría
  filtro.addEventListener('change', () => {
    if (filtro.value === "") {
      mostrarProductos(productos); // mostrar todos
    } else {
      mostrarProductos(productos.filter(p => p.idCategoria == filtro.value));
    }
  });

  // Inicializar
  cargarCategorias();
  cargarProductos();
});
