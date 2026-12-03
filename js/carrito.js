let carrito;
document.addEventListener("DOMContentLoaded", async(e) =>{
    e.preventDefault();

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const lista = document.getElementById("listaCarrito");
    const mensaje = document.getElementById("mensaje")

    const total =  document.getElementById("total");
    const subTotal =  document.getElementById("subtotal");
    const iva =  document.getElementById("iva");

    if (carrito.length === 0){
        mensaje.textContent = "No hay productos agregados"
    }
    for(const element of carrito ) {
        try {
            var res = await fetch(`https://dummyjson.com/products/${element}`);

            if (!res.ok) {
                throw new Error("Error en la petición");
            }

            var data = await res.json();
            var producto = document.createElement("li");

            producto.className = "list-group-item p-0 border-0 bg-transparent";
            producto.id = `producto${data.id}`;
            agregarTotal(data.price);

            producto.innerHTML = `
                <div class="card shadow-sm p-2 mb-2"
                    style="background-color: #1a1a1a;">
                    <div class="row align-items-center">

                        <div class="col-3 col-md-2">
                            <img src="${data.thumbnail}" class="img-fluid" style="height: 80px; width: 100%; object-fit: contain;" alt="Producto">
                        </div>

                        <div class="col-9 col-md-10 d-flex flex-column gap-1">
                            <h6 class="card-title text-light mb-0">${data.title}</h6>

                            <span class="badge bg-primary align-self-start">${data.category}</span>

                            <h6 class="text-success fw-bold mb-0" id="precio${data.id}">$${data.price}</h6>

                            <button class="btn btn-danger btn-sm align-self-start" id="eliminar${data.id}" onclick="eliminarCarrito(${data.id})">
                                <i class="bi bi-trash"></i>
                                Eliminar del carrito
                            </button>

                        </div>
                    </div>
                </div>
            `;
            lista.appendChild(producto);
        } catch (error) {
            mensaje.textContent = "Error al encontrar productos.";
            console.error(error);
        }
    }
});

//funcion para regresar a la tienda
function irTienda(){
    window.location.href = "cliente.html";
}

function eliminarCarrito(id) {
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i] === id) {
            carrito.splice(i, 1);
            localStorage.setItem("carrito", JSON.stringify(carrito));
            break;
        }
    }
    location.reload();
}

function agregarTotal(precioProducto){
    let subtotal = parseFloat(document.getElementById("subtotal").textContent) || 0;
    let iva = parseFloat(document.getElementById("iva").textContent) || 0;
    let total = parseFloat(document.getElementById("total").textContent) || 0;

    subtotal += parseFloat(precioProducto);

    iva = subtotal * 0.16;

    total = subtotal + iva;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("iva").textContent = iva.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);


}
