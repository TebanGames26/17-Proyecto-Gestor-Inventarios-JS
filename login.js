function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let mensaje = document.getElementById("mensaje");

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let usuarioEncontrado = usuarios.find(u =>
        u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
        localStorage.setItem("sesionActiva", JSON.stringify(usuarioEncontrado));

        mensaje.textContent = "Login correcto. Bienvenido " + usuarioEncontrado.nombre;

        // AQUÍ CAMBIAMOS: va a tu inventario
        window.location.href = "index.html";

    } else {
        mensaje.textContent = "Correo o contraseña incorrectos";
    }
}