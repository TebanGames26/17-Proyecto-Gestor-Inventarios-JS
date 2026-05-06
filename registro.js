function registrar() {
    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let mensaje = document.getElementById("mensaje");

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (nombre === "" || email === "" || password === "") {
        mensaje.textContent = "Todos los campos son obligatorios";
        return;
    }

    // evitar usuarios duplicados
    let existe = usuarios.find(u => u.email === email);

    if (existe) {
        mensaje.textContent = "Este correo ya está registrado";
        return;
    }

    usuarios.push({
        id: Date.now(),
        nombre,
        email,
        password
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensaje.textContent = "Registro exitoso";

    // redirigir al login
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);
}
