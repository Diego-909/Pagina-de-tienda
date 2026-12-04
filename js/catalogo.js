
const Contenedor = document.getElementById("contenedor-producto");
function mostrarproducto(listaProductos) {
    Contenedor.innerHTML = "";
    listaProductos.forEach(producto => {
        Contenedor.innerHTML += `
            <article class="producto">
                <div class="producto-imagen">

                    <span class="stock">
                        ${producto.stock} disponibles
                    </span>

                    <img src="${producto.imagen}" alt="${producto.nombre}">

                </div>

                <div class="producto-info">

                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>

                    <span>
                        S/ ${producto.precio.toFixed(2)}
                    </span>

                    <button type="button" class="btn-agregar" data-id="${producto.id}">
                        <i class="bi bi-cart-plus"></i>
                        Agregar al carrito
                    </button>

                </div>
            </article>
        `;
    });
    conectarBotones();
}
function conectarBotones() {
    document.querySelectorAll(".btn-agregar").forEach(boton => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);
            console.log("Producto agregado con ID:", id);
            agregarAlCarrito(id);
        });
    });
}
const buscador = document.getElementById("buscador-productos");
buscador.addEventListener("input", function() {
    const texto = buscador.value.toLowerCase();
    const resultado = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );
    mostrarproducto(resultado);
});
mostrarproducto(productos);

const ordenar = document.getElementById("ordenar-productos");
ordenar.addEventListener("change", function(){

    const opcion = ordenar.value;

    let resultado = [...productos];
    if (opcion === "mayor"){
        resultado.sort((a,b) => b.precio - a.precio);
    }
    else if (opcion === "menor"){
        resultado.sort((a,b) => a.precio - b.precio);
    }
    else if (opcion === "alta"|| opcion === "media" || opcion === "baja"){
        resultado = productos.filter(productos => productos.gama === opcion);
    }

    mostrarproducto(resultado);
});
