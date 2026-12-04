 <!--este es el carro donde se guardan los libros que queremos comprar-->
let carrito = [];

function comprar(producto, precio) {

    if (carrito.length >= 1) {
        alert("¡Solo se puede agregar 1 libro al carrito!");
        return;
    }

    carrito.push({
        nombre: producto,
        precio: precio
    });

    mostrarCarrito();
}

function mostrarCarrito() {
    let lista = document.getElementById("lista-carrito");
    let total = document.getElementById("total");

    lista.innerHTML = "";

    let suma = 0;

    carrito.forEach((producto, indice) => {
        suma += producto.precio;

        lista.innerHTML += `
            <div>
                ${producto.nombre} - $${producto.precio}
                <button onclick="eliminarProducto(${indice})">
                    Quitar
                </button>
            </div>
        `;
    });

    total.textContent = suma.toFixed(2);
}

function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    mostrarCarrito();
}

function buscarProductos() {
    let texto = document.getElementById("buscador").value.toLowerCase();
    let productos = document.querySelectorAll(".producto");

    productos.forEach(producto => {
        let nombre = producto.querySelector("h2").textContent.toLowerCase();

        producto.style.display = nombre.includes(texto) ? "" : "none";
    });
}
