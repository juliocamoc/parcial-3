// este ayuda a la funcionalidad del registro.html y los alerts
document.getElementById("registroForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los datos por separado
    let nombre = document.getElementById("nombre").value.trim();
    let apellidoP = document.getElementById("apellidoP").value.trim();
    let apellidoM = document.getElementById("apellidoM").value.trim();
    let control = document.getElementById("control").value.trim();
    let semestre = document.getElementById("semestre").value;
    let especialidad = document.getElementById("especialidad").value;
    let turno = document.getElementById("turno").value;
    let password = document.getElementById("password").value;
    let confirmar = document.getElementById("confirmar").value;

    // Comprobar contraseñas
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    // Obtener usuarios guardados
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Comprobar número de control
    if (usuarios.some(usuario => usuario.control === control)) {
        alert("Este número de control ya está registrado.");
        return;
    }

    // Guardar cada dato por separado
    let nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        semestre: semestre,
        especialidad: especialidad,
        turno: turno,
        password: password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("¡Usuario registrado correctamente!");

    document.getElementById("registroForm").reset();

    window.location.href = "login.html";

});
