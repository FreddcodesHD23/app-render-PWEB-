let usuarios = [];

function agregarUsuario() {
  const input = document.getElementById("nombre");
  const nombre = input.value;

  if (nombre === "") {
    alert("Escribe un nombre");
    return;
  }

  usuarios.push(nombre);
  input.value = "";
  mostrarUsuarios();
}

function mostrarUsuarios() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  usuarios.forEach((usuario) => {
    const li = document.createElement("li");
    li.textContent = usuario;
    lista.appendChild(li);
  });
}

function guardarDatos() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function cargarDatos() {
  const datos = localStorage.getItem("usuarios");
  if (datos) {
    usuarios = JSON.parse(datos);
    mostrarUsuarios();
  }
}

function agregarUsuario() {
  const input = document.getElementById("nombre");
  const nombre = input.value;

  if (nombre === "") {
    alert("Escribe un nombre");
    return;
  }

  usuarios.push(nombre);
  guardarDatos(); //
  input.value = "";
  mostrarUsuarios();
}

window.onload = cargarDatos;