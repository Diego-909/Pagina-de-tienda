
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(id) {
    const productoSeleccionado = productos.find(producto => producto.id === id);

    if (!productoSeleccionado) return;

    const productoExiste = carrito.find(item => item.id === id);

    if (productoExiste) {
        if (productoExiste.cantidad >= productoSeleccionado.stock) {
            alert("NO HAY MAS UNIDADES!!!");
            return;
        }

        productoExiste.cantidad++;
    } else {
        if (productoSeleccionado.stock <= 0) {
            alert("PRODUCTO AGOTADO");
            return;
        }

        carrito.push({
            id: id,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    ActualizarContenedorCarrito();

    alert(`${productoSeleccionado.nombre} agregado al carrito`);
}

function ActualizarContenedorCarrito() {
    const contador = document.getElementById("contador-carrito");

    if (!contador) return;

    const total = carrito.reduce(
        (suma, item) => suma + item.cantidad,
        0
    );

    contador.textContent = total;
}

ActualizarContenedorCarrito();



function mostrarCarrito() {
    const lista = document.getElementById("lista-productos");

    if (!lista) return;

    lista.innerHTML = "";

    carrito.forEach(item => {
        const producto = productos.find(p => p.id === item.id);

        if (!producto) return;

        lista.innerHTML += `
            <li class="producto-item">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="producto-detalle">
                    <h3 class="producto-nombre">${producto.nombre}</h3>
                    <p class="producto-precio">
                        S/ ${(producto.precio * item.cantidad).toFixed(2)}
                    </p>
                </div>
                <div class="producto-cantidad">
                    <label>Cantidad:</label>
                    <div class="control-cantidad">
                        <button type="button" class="btn-cantidad btn-restar"
                            data-id="${item.id}">
                            <i class="bi bi-dash"></i>
                        </button>
                        <span>${item.cantidad}</span>

                        <button type="button" class="btn-cantidad btn-sumar"
                            data-id="${item.id}">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="btn-eliminar" type="button"
                    data-id="${item.id}">
                    <i class="bi bi-trash-fill"></i>
                </button>
            </li>
        `;
    });
    if (carrito.length === 0) {
        lista.innerHTML = "<li>Tu carrito está vacío.</li>";
    }
}
mostrarCarrito();
const listaCarrito = document.getElementById("lista-productos");
if (listaCarrito) {
    listaCarrito.addEventListener("click",function(evento){
        const boton = evento.target.closest("button");
        if (!boton) return;

        const id = Number(boton.dataset.id);

        const item = carrito.find(producto =>producto.id ===id);
        const producto = productos.find(producto => producto.id === id);
        if (!item || !producto) return;
        //aca ta lo que suma la cantidad
            if (boton.classList.contains("btn-sumar")) {
            if (item.cantidad >= producto.stock) {
                alert("NO HAY MÁS UNIDADES");
                return;
            }
            item.cantidad++;
        }
        // Esto es lo que resta 
        else if (boton.classList.contains("btn-restar")) {
            item.cantidad--;
            if (item.cantidad <= 0) {
                carrito = carrito.filter(producto => producto.id !== id);
            }
        }
        // Esto borra el producto, lol
        else if (boton.classList.contains("btn-eliminar")) {
            carrito = carrito.filter(producto => producto.id !== id);
        }
        localStorage.setItem("carrito", JSON.stringify(carrito));
        ActualizarContenedorCarrito();
        mostrarCarrito();
        actualizarResumen();
    });
}
function actualizarResumen(){
    let subtotal = 0;
    carrito.forEach(item => {
        const producto = productos.find(p => p.id === item.id);

        if (producto) {
            subtotal += producto.precio * item.cantidad;
        }
    });

    const envio = carrito.length > 0 ? 15 : 0;

    document.getElementById("subtotal-carrito").textContent =
        `S/ ${subtotal.toFixed(2)}`;

    document.getElementById("envio-carrito").textContent =
        `S/ ${envio.toFixed(2)}`;

    document.getElementById("total-carrito").textContent =
        `S/ ${(subtotal + envio).toFixed(2)}`;
}

actualizarResumen();