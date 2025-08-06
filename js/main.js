let items = [];
let idCounter = 1;

function mostrarSeccion(id) {
  document
    .querySelectorAll(".section")
    .forEach((sec) => (sec.style.display = "none"));
  document.getElementById(id).style.display = "block";
  if (id === "mirar") mostrarItems();
  if (id === "eliminar") mostrarItemsParaEliminar();
}

function crearItem() {
  const nombre = document.getElementById("nombre").value.trim();
  const costo = parseFloat(document.getElementById("costo").value);

  if (!nombre || isNaN(costo)) {
    alert("Por favor completa el nombre y costo del ítem.");
    return;
  }

  const item = {
    id: idCounter++,
    nombre,
    costo,
  };

  items.push(item);
  document.getElementById("nombre").value = "";
  document.getElementById("costo").value = "";
  alert("Ítem creado exitosamente.");
}

function mostrarItems() {
  const contenedor = document.getElementById("lista-mirar");
  contenedor.innerHTML = "";

  if (items.length === 0) {
    contenedor.innerHTML = "<p>No hay ítems creados.</p>";
    return;
  }

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = `ID: ${item.id} | Nombre: ${
      item.nombre
    } | Costo: $${item.costo.toFixed(2)}`;
    contenedor.appendChild(div);
  });
}

function mostrarItemsParaEliminar() {
  const contenedor = document.getElementById("lista-eliminar");
  contenedor.innerHTML = "";

  if (items.length === 0) {
    contenedor.innerHTML = "<p>No hay ítems para eliminar.</p>";
    return;
  }

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `ID: ${item.id} | Nombre: ${
      item.nombre
    } | Costo: $${item.costo.toFixed(2)} 
          <button onclick="eliminarItem(${
            item.id
          })" style="background-color:red; margin-left:10px;">Eliminar</button>`;
    contenedor.appendChild(div);
  });
}

function eliminarItem(id) {
  items = items.filter((item) => item.id !== id);
  mostrarItemsParaEliminar();
}
