/* ACCESO */
function alternarAuth(modo) {
    const tabLogin = document.getElementById('tab-login');
    const tabRegistro = document.getElementById('tab-registro');
    const formLogin = document.getElementById('form-login');
    const formRegistro = document.getElementById('form-registro');

    if (modo === 'login') {
        tabLogin.classList.add('active');
        tabRegistro.classList.remove('active');
        formLogin.classList.add('active');
        formRegistro.classList.remove('active');
    } else {
        tabRegistro.classList.add('active');
        tabLogin.classList.remove('active');
        formRegistro.classList.add('active');
        formLogin.classList.remove('active');
    }
}

function iniciarSesion(event) {
    event.preventDefault();
    const gmail = document.getElementById('login-gmail').value;
    const pass = document.getElementById('login-pass').value;
    const nombreInferido = gmail.split('@')[0];
    const nombreCapitalizado = nombreInferido.charAt(0).toUpperCase() + nombreInferido.slice(1);

    cargarDatosUsuario(nombreCapitalizado, "", gmail, pass);
    entrarApp();
}

function crearCuenta(event) {
    event.preventDefault();
    const nombre = document.getElementById('reg-nombre').value;
    const apellido = document.getElementById('reg-apellido').value;
    const gmail = document.getElementById('reg-gmail').value;
    const pass = document.getElementById('reg-pass').value;

    cargarDatosUsuario(nombre, apellido, gmail, pass);
    entrarApp();
}

function cargarDatosUsuario(nombre, apellido, gmail, pass) {
    document.getElementById('nav-nombre-usuario').textContent = nombre;
    document.getElementById('saludo-usuario').textContent = nombre;
    document.getElementById('cuenta-nombre').value = nombre;
    document.getElementById('cuenta-apellido').value = apellido;
    document.getElementById('cuenta-gmail').value = gmail;
    document.getElementById('cuenta-pass').value = pass;
}

function actualizarPerfil() {
    const nuevoNombre = document.getElementById('cuenta-nombre').value;
    document.getElementById('nav-nombre-usuario').textContent = nuevoNombre;
    document.getElementById('saludo-usuario').textContent = nuevoNombre;
    alert('Datos de cuenta actualizados correctamente.');
}

function entrarApp() {
    document.getElementById('pantalla-acceso').style.display = 'none';
    document.getElementById('aplicacion-principal').style.display = 'flex';
    renderizarProductos();
    actualizarContadorCarrito();
}

function cerrarSesion() {
    document.getElementById('aplicacion-principal').style.display = 'none';
    document.getElementById('pantalla-acceso').style.display = 'flex';
}

/* CATÁLOGO Y CARRITO */
const catalogoEjemplo = [
    { nombre: "Plátano de Seda (1 kg)", tienda: "Metro", categoria: "Frutas", precio: 4.50 },
    { nombre: "Manzana Israel (1 kg)", tienda: "Plaza Vea", categoria: "Frutas", precio: 5.90 },
    { nombre: "Jugo de Naranja Natural 1L", tienda: "Wong", categoria: "Bebidas", precio: 9.80 },
    { nombre: "Agua Mineral sin gas 2.5L", tienda: "Metro", categoria: "Bebidas", precio: 3.20 },
    { nombre: "Papa Amarilla Tumbay (1 kg)", tienda: "Plaza Vea", categoria: "Verduras", precio: 6.40 },
    { nombre: "Espinaca Fresca Atado", tienda: "Wong", categoria: "Verduras", precio: 3.50 },
    { nombre: "Jamón Inglés Artesanal 200g", tienda: "Wong", categoria: "Embutidos", precio: 14.90 },
    { nombre: "Queso Edam Tajado 250g", tienda: "Metro", categoria: "Embutidos", precio: 13.50 },
    { nombre: "Arroz Extra Bolsa 5 kg", tienda: "Plaza Vea", categoria: "Otros", precio: 22.90 },
    { nombre: "Aceite Vegetal 900 ml", tienda: "Metro", categoria: "Otros", precio: 8.90 }
];

let carrito = [
    { nombre: "Manzana Israel (1 kg)", tienda: "Plaza Vea", precio: 5.90 },
    { nombre: "Plátano de Seda (1 kg)", tienda: "Metro", precio: 4.50 }
];

let metodoPagoActual = "Efectivo";

function agregarAlCarrito(indiceProducto) {
    const prod = catalogoEjemplo[indiceProducto];
    carrito.push(prod);
    actualizarContadorCarrito();
    alert(`Agregado a tu canasta: ${prod.nombre} (S/ ${prod.precio.toFixed(2)})`);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarContadorCarrito();
    renderizarTablaCarrito();
}

function actualizarContadorCarrito() {
    document.getElementById('contador-carrito').textContent = carrito.length;
}

function cambiarVista(idVista, boton) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(idVista).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (boton) boton.classList.add('active');
}

function guardarPersonalizacion() {
    const presupuesto = parseFloat(document.getElementById('input-presupuesto').value) || 0;
    const tiendasSeleccionadas = Array.from(document.querySelectorAll('.chk-tienda:checked')).map(cb => cb.value);

    document.getElementById('sidebar-presupuesto').textContent = `S/ ${presupuesto.toFixed(2)}`;
    document.getElementById('texto-presupuesto-inicio').textContent = `S/ ${presupuesto.toFixed(2)}`;
    
    const textoTiendas = tiendasSeleccionadas.length > 0 ? tiendasSeleccionadas.join(', ') : 'Ninguna';
    document.getElementById('resumen-superior').textContent = `Presupuesto activo: S/ ${presupuesto.toFixed(2)} | Tiendas: ${textoTiendas}`;

    const msg = document.getElementById('mensaje-guardado');
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 4000);

    renderizarProductos();
}

function renderizarProductos() {
    const contenedor = document.getElementById('contenedor-productos');
    const textoBusqueda = document.getElementById('buscador').value.toLowerCase();
    const filtroTiendaSidebar = document.getElementById('filtro-tienda').value;

    const tiendasFav = Array.from(document.querySelectorAll('.chk-tienda:checked')).map(cb => cb.value);
    const categoriasFav = Array.from(document.querySelectorAll('.chk-cat:checked')).map(cb => cb.value);

    contenedor.innerHTML = '';

    catalogoEjemplo.forEach((prod, index) => {
        const coincideTienda = tiendasFav.includes(prod.tienda) && (filtroTiendaSidebar === 'TODAS' || prod.tienda === filtroTiendaSidebar);
        const coincideCat = categoriasFav.includes(prod.categoria);
        const coincideTexto = prod.nombre.toLowerCase().includes(textoBusqueda);

        if (coincideTienda && coincideCat && coincideTexto) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div>
                    <span class="product-tag">${prod.tienda} • ${prod.categoria}</span>
                    <h4 class="product-title">${prod.nombre}</h4>
                </div>
                <div class="product-footer">
                    <span class="product-price">S/ ${prod.precio.toFixed(2)}</span>
                    <button class="btn-primary btn-add" onclick="agregarAlCarrito(${index})">+ Agregar</button>
                </div>
            `;
            contenedor.appendChild(card);
        }
    });

    if (contenedor.innerHTML === '') {
        contenedor.innerHTML = '<p>No hay productos que coincidan con tus tiendas o categorías marcadas en <b>Personalizar</b>.</p>';
    }
}

function filtrarProductos() {
    const vistaInicio = document.getElementById('vista-inicio');
    if (!vistaInicio.classList.contains('active')) {
        cambiarVista('vista-inicio', document.querySelectorAll('.nav-btn')[0]);
    }
    renderizarProductos();
}

/* PAGO EN 3 PASOS */
function abrirVistaPago(boton) {
    cambiarVista('vista-pago', boton);
    irPasoPago(1);
    seleccionarMetodo(metodoPagoActual);
}

function calcularTotalCarrito() {
    return carrito.reduce((acc, item) => acc + item.precio, 0);
}

function renderizarTablaCarrito() {
    const tbody = document.getElementById('tabla-carrito-body');
    tbody.innerHTML = '';

    if (carrito.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Tu canasta está vacía. Agrega productos desde el Tablero.</td></tr>';
    } else {
        carrito.forEach((item, idx) => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.nombre}</td>
                    <td>${item.tienda}</td>
                    <td>S/ ${item.precio.toFixed(2)}</td>
                    <td><button class="btn-secondary" style="padding: 3px 8px; font-size: 13px;" onclick="eliminarDelCarrito(${idx})">Quitar</button></td>
                </tr>
            `;
        });
    }

    const total = calcularTotalCarrito();
    const presupuesto = parseFloat(document.getElementById('input-presupuesto').value) || 0;
    document.getElementById('pago-total-paso1').textContent = `S/ ${total.toFixed(2)}`;

    const estadoEl = document.getElementById('estado-presupuesto-pago');
    if (total <= presupuesto) {
        estadoEl.innerHTML = `✓ Dentro de tu presupuesto configurado (S/ ${presupuesto.toFixed(2)}). Te quedan S/ ${(presupuesto - total).toFixed(2)}.`;
    } else {
        estadoEl.innerHTML = `⚠ Supera tu presupuesto de S/ ${presupuesto.toFixed(2)} por S/ ${(total - presupuesto).toFixed(2)}.`;
    }
}

function irPasoPago(numeroPaso) {
    if (numeroPaso > 1 && carrito.length === 0) {
        alert("Agrega al menos un producto a tu canasta antes de continuar.");
        return;
    }

    document.querySelectorAll('.pago-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`panel-paso-${numeroPaso}`).classList.add('active');

    for (let i = 1; i <= 3; i++) {
        const ind = document.getElementById(`ind-paso-${i}`);
        ind.classList.remove('active', 'done');
        if (i < numeroPaso) ind.classList.add('done');
        if (i === numeroPaso) ind.classList.add('active');
    }

    if (numeroPaso === 1) {
        renderizarTablaCarrito();
    } else if (numeroPaso === 3) {
        const nombre = document.getElementById('cuenta-nombre').value;
        const apellido = document.getElementById('cuenta-apellido').value;
        const total = calcularTotalCarrito();

        document.getElementById('conf-cliente').textContent = `${nombre} ${apellido}`.trim();
        document.getElementById('conf-items').textContent = `${carrito.length} producto(s)`;
        document.getElementById('conf-metodo').textContent = metodoPagoActual;
        document.getElementById('conf-total').textContent = `S/ ${total.toFixed(2)}`;
    }
}

function seleccionarMetodo(metodo) {
    metodoPagoActual = metodo;

    document.getElementById('card-metodo-efectivo').classList.remove('selected');
    document.getElementById('card-metodo-credito').classList.remove('selected');
    document.getElementById('card-metodo-debito').classList.remove('selected');

    const contenedorDetalle = document.getElementById('detalle-metodo-pago');

    if (metodo === 'Efectivo') {
        document.getElementById('card-metodo-efectivo').classList.add('selected');
        contenedorDetalle.innerHTML = `
            <p style="font-weight: bold; margin-bottom: 8px;">Pago en Efectivo contra entrega:</p>
            <p style="font-size: 15px; margin-bottom: 10px;">Pagarás exactamente al recibir tu pedido en la puerta de tu domicilio.</p>
            <label style="font-size: 15px;">¿Con cuánto pagarás? (Opcional, para llevar vuelto):</label>
            <input type="text" placeholder="Ej. Billete de S/ 50 o S/ 100" style="margin-top: 6px;">
        `;
    } else if (metodo === 'Tarjeta de Crédito') {
        document.getElementById('card-metodo-credito').classList.add('selected');
        contenedorDetalle.innerHTML = `
            <p style="font-weight: bold; margin-bottom: 8px;">Datos de Tarjeta de Crédito:</p>
            <input type="text" placeholder="Número de tarjeta (Ej. 4557 •••• •••• 8910)" maxlength="19">
            <div class="card-inputs-grid">
                <input type="text" placeholder="Vencimiento (MM/AA)" maxlength="5">
                <input type="password" placeholder="CVV (3 dígitos)" maxlength="3">
            </div>
            <div style="margin-top: 10px;">
                <label style="font-size: 14px;">Cuotas:</label>
                <select style="width: 100%; padding: 8px; border: 1px solid #000; margin-top: 4px; background: #FFF;">
                    <option>1 cuota sin intereses</option>
                    <option>3 cuotas</option>
                    <option>6 cuotas</option>
                </select>
            </div>
        `;
    } else if (metodo === 'Tarjeta de Débito') {
        document.getElementById('card-metodo-debito').classList.add('selected');
        contenedorDetalle.innerHTML = `
            <p style="font-weight: bold; margin-bottom: 8px;">Datos de Tarjeta de Débito:</p>
            <input type="text" placeholder="Número de tarjeta de débito" maxlength="19">
            <div class="card-inputs-grid">
                <input type="text" placeholder="Vencimiento (MM/AA)" maxlength="5">
                <input type="password" placeholder="CVV (3 dígitos)" maxlength="3">
            </div>
        `;
    }
}

function confirmarPedidoFinal() {
    const total = calcularTotalCarrito();
    const codigoOrden = `MV-2026-${Math.floor(100 + Math.random() * 900)}`;

    document.getElementById('rastreo-titulo').textContent = `Pedido #${codigoOrden}`;
    document.getElementById('rastreo-estado').textContent = "Confirmado y en preparación en tienda.";
    document.getElementById('rastreo-metodo').textContent = metodoPagoActual;
    document.getElementById('rastreo-total').textContent = `S/ ${total.toFixed(2)}`;

    carrito = [];
    actualizarContadorCarrito();

    alert(`¡Compra exitosa! Tu pedido #${codigoOrden} con pago en ${metodoPagoActual} ha sido confirmado.`);
    cambiarVista('vista-rastreo', document.getElementById('btn-nav-rastreo'));
}