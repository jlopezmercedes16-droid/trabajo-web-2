
function obtenerCarrito(){
    return JSON.parse(localStorage.getItem("carrito")) || [];
}


function guardarCarrito(carrito){
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


function agregarCarrito(nombre, precio){

    let carrito = obtenerCarrito();

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    guardarCarrito(carrito);

    mostrarMensaje("Producto agregado al carrito");

    actualizarContador();
}


function mostrarMensaje(texto){

    let mensaje = document.getElementById("mensaje");

    if(mensaje){
        mensaje.innerHTML =
        `<div class="alert alert-success mt-2">${texto}</div>`;
    }
}


function mostrarCarrito(){

    let carrito = obtenerCarrito();

    let lista = document.getElementById("listaCarrito");

    let total = 0;

    if(!lista) return;

    lista.innerHTML = "";

    carrito.forEach((producto,index) => {

        lista.innerHTML += `

        <div class="d-flex justify-content-between align-items-center border-bottom p-3">

        <div>
        <strong>${producto.nombre}</strong>
        </div>

        <div>
        $${producto.precio}

        <button class="btn btn-sm btn-danger ms-3"
        onclick="eliminarProducto(${index})">
        Eliminar
        </button>

        </div>

        </div>

        `;

        total += producto.precio;

    });

    let totalElemento = document.getElementById("total");

    if(totalElemento){
        totalElemento.innerText = "Total: $" + total;
    }

    actualizarContador();
}


function eliminarProducto(index){

    let carrito = obtenerCarrito();

    carrito.splice(index,1);

    guardarCarrito(carrito);

    mostrarCarrito();
}


function vaciarCarrito(){

    localStorage.removeItem("carrito");

    location.reload();
}


function actualizarContador(){

    let carrito = obtenerCarrito();

    let contador = document.getElementById("contador");

    if(contador){
        contador.innerText = "(" + carrito.length + ")";
    }
}


function pagar(){

let carrito = obtenerCarrito();

if(carrito.length === 0){

alert("Tu carrito está vacío");

return;

}

let total = 0;

carrito.forEach(producto => {

total += producto.precio;

});

let confirmar = confirm(
"Resumen de compra\n\n" +
"Productos: " + carrito.length + "\n" +
"Total: $" + total + "\n\n" +
"¿Confirmar pedido?"
);

if(confirmar){

alert("Pago realizado con éxito ✅");

localStorage.removeItem("carrito");

window.location.href = "index.html";

}

}



function buscarGlobal(event){

event.preventDefault();

let busqueda = document.getElementById("buscador").value;

window.location.href = "buscar.html?q=" + busqueda;

}




actualizarContador();