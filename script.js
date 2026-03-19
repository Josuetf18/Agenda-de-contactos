// Cargar datos de LocalStorage
let listaContactos = JSON.parse(localStorage.getItem("agenda")) || [];

const form = document.getElementById("contacto-form");
const listaDiv = document.getElementById("lista-contactos");
const inputBuscar = document.getElementById("buscar");
const selectorCriterio = document.getElementById("criterio");

// 1. Mostrar contactos en tarjetas
function renderizarContactos(datos = listaContactos) {
    listaDiv.innerHTML = "";
    datos.forEach((contacto, index) => {
        listaDiv.innerHTML += `
            <div class="card">
                <img src="${contacto.foto}" alt="Foto" onerror="this.src='https://via.placeholder.com/150?text=Sin+Foto'">
                <div class="card-content">
                    <h3>${contacto.nombre}</h3>
                    <p><strong>Dirección:</strong> ${contacto.direccion}</p>
                    <p><strong>Tel:</strong> ${contacto.telefono}</p>
                    <p><strong>Email:</strong> ${contacto.email}</p>
                    <div style="margin-top:10px;">
                        <button class="btn-edit" onclick="prepararEdicion(${index})">Editar</button>
                        <button class="btn-delete" onclick="eliminarContacto(${index})">Eliminar</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// 2. Lógica del Buscador con Selección de Criterio
// Al cambiar el criterio (Nombre, Teléfono, etc.), se limpia el buscador
selectorCriterio.addEventListener("change", () => {
    inputBuscar.value = ""; 
    renderizarContactos(); // Mostramos todos de nuevo al limpiar
    inputBuscar.focus();
});

inputBuscar.addEventListener("input", (e) => {
    const termino = e.target.value.toLowerCase();
    const criterio = selectorCriterio.value; // nombre, direccion, telefono o email

    const filtrados = listaContactos.filter(contacto => {
        // Acceso dinámico: contacto['nombre'], contacto['telefono'], etc.
        const valorCampo = contacto[criterio].toString().toLowerCase();
        return valorCampo.includes(termino);
    });

    renderizarContactos(filtrados);
});

// 3. Guardar / Editar Contacto
form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const index = document.getElementById("edit-index").value;
    const nuevoContacto = {
        nombre: document.getElementById("nombre").value,
        direccion: document.getElementById("direccion").value,
        telefono: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        foto: document.getElementById("foto").value
    };

    if (index === "") {
        listaContactos.push(nuevoContacto);
    } else {
        listaContactos[index] = nuevoContacto;
        document.getElementById("edit-index").value = "";
        document.getElementById("btn-save").innerText = "Guardar Contacto";
    }

    actualizarStorage();
    form.reset();
});

// 4. Funciones de apoyo (Eliminar, Editar, Limpiar)
function eliminarContacto(index) {
    if (confirm("¿Deseas eliminar este contacto?")) {
        listaContactos.splice(index, 1);
        actualizarStorage();
    }
}

function prepararEdicion(index) {
    const c = listaContactos[index];
    document.getElementById("nombre").value = c.nombre;
    document.getElementById("direccion").value = c.direccion;
    document.getElementById("telefono").value = c.telefono;
    document.getElementById("email").value = c.email;
    document.getElementById("foto").value = c.foto;
    document.getElementById("edit-index").value = index;
    
    document.getElementById("btn-save").innerText = "Actualizar Datos";
    window.scrollTo(0, 0); // Sube la pantalla al formulario
}

function limpiarAgenda() {
    if (confirm("¿Seguro que quieres borrar toda la agenda?")) {
        listaContactos = [];
        actualizarStorage();
    }
}

function actualizarStorage() {
    localStorage.setItem("agenda", JSON.stringify(listaContactos));
    renderizarContactos();
}

// Carga inicial al abrir la página
renderizarContactos();