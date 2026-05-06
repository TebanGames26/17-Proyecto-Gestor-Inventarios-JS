let sesion = JSON.parse(localStorage.getItem("sesionActiva"));

if (!sesion) {
    window.location.href = "login.html";
}

function guardarProducto() {
    let productoId = document.getElementById("productoId").value;
    let producto = document.getElementById("producto").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    if (producto === "" || cantidad === "" || precio === "") {
        alert("Por favor, complete todos los campos."); 
        return;
    }

    if (productoId === "") {
        productos.push({id:Date.now(), producto, cantidad, precio});
    }else {
        productos = productos.map(p => p.id == productoId ? {id: Number(productoId), producto, cantidad, precio} : p);
    }
    localStorage.setItem("productos", JSON.stringify(productos));

    limpiarFormulario();
    mostrarProductos();
}

function mostrarProductos() {
    let listaProductos = document.getElementById("listaProductos");
    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    listaProductos.innerHTML = "";

    productos.forEach(p => {
        let li = document.createElement("li");
        li.innerHTML = `Producto: ${p.producto} - Precio: ${p.precio} - Cantidad: ${p.cantidad} 
        <button onclick="editarProducto(${p.id})">Editar</button> 
        <button onclick="eliminarProducto(${p.id})">Eliminar</button>`;
        listaProductos.appendChild(li);
    });
}

function editarProducto(id) {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    let productoo = productos.find(p => p.id == id);

    document.getElementById("productoId").value = productoo.id;
    document.getElementById("producto").value = productoo.producto;
    document.getElementById("cantidad").value = productoo.cantidad;
    document.getElementById("precio").value = productoo.precio;
}

function eliminarProducto(id) {
    if (confirm("¿Está seguro de eliminar este producto?")) {
        let productos = JSON.parse(localStorage.getItem("productos")) || [];
        productos = productos.filter(p => p.id != id);
        localStorage.setItem("productos", JSON.stringify(productos));
        mostrarProductos();
    }
}

function limpiarFormulario() {
    document.getElementById("productoId").value = "";
    document.getElementById("producto").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}

function cerrarSesion() {
    localStorage.removeItem("sesionActiva");
    window.location.href = "login.html";
}

mostrarProductos();
