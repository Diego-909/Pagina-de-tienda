let carrito =JSON.parse(localStorage.getItem("carrito"))|| []

const listaResumen = document.getElementById("lista-resumen-checkout");

function mostrarResumen(){
    listaResumen.innerHTML= "";

    carrito.forEach(item =>{
       const producto = productos.find(p => p.id === item.id);

       if (!producto) return;

        const elemento= document.createElement("li");
        elemento.textContent =
            `${producto.nombre} x${item.cantidad} - S/ ${(producto.precio * item.cantidad).toFixed(2)}`;
        listaResumen.appendChild(elemento);    
    });
}
mostrarResumen();
const subtotalCheckout = document.getElementById("subtotal-checkout");
const igvCheckout = document.getElementById("igv-checkout");
const envioCheckout = document.getElementById("envio-checkout");
const totalCheckout = document.getElementById("total-checkout");

function actualizarResumen(){
    let subtotal=0;

    carrito.forEach(item => {
        const producto = productos.find(p => p.id === item.id);
        if (!producto) return;

        subtotal += producto.precio * item.cantidad;

    });

    let igv = subtotal *0.18
    let envio = carrito.length > 0 ? 15 : 0;
    let total = subtotal + igv + envio;

    subtotalCheckout.textContent = `S/ ${subtotal.toFixed(2)}`;
    igvCheckout.textContent = `S/ ${igv.toFixed(2)}`;
    envioCheckout.textContent = `S/ ${envio.toFixed(2)}`;
    totalCheckout.textContent = `S/ ${total.toFixed(2)}`;
}
mostrarResumen();
actualizarResumen();

const formulario = document.getElementById("form-checkout");
formulario.addEventListener("submit", function(event){
    event.preventDefault();

    if (carrito.length === 0){
        alert("no tienes nada en el carrito");
        return;
    }
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;

    const direccion = document.getElementById("direccion").value;
    const distrito = document.getElementById("distrito").value;

    const entrega = document.getElementById("metodo-entrega").value;
    const pago = document.getElementById("metodo-pago").value;
       
    if (nombre.trim().length < 3) {
    alert("Ingresa un nombre válido.");
    return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
        alert("Ingresa un correo válido.");
        return;
    }

    if (!/^9\d{8}$/.test(telefono)) {
        alert("Ingresa un celular peruano válido de 9 dígitos.");
        return;
    }
    if(direccion.trim().length === 0){
        alert("Ingrese una direccion de entrega")
        return;
    }
    if(distrito.trim().length === 0){
        alert("Ingrese su distrito")
        return;
    }
    if (!entrega) {
    alert("Selecciona un método de entrega.");
    return;
    }

    if (!pago) {
        alert("Selecciona un método de pago.");
        return;
    }


    alert(
        `¡Pedido confirmado, ${nombre}!\n\n` +
        `Correo: ${correo}\n` +
        `Teléfono: ${telefono}\n` +
        `Dirección: ${direccion}, ${distrito}\n` +
        `Entrega: ${entrega}\n` +
        `Pago: ${pago}\n\n` +
        `Total: ${totalCheckout.textContent}`
    );

    localStorage.removeItem("carrito");

    window.location.href = "index.html"
});

