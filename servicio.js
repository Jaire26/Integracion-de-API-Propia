const URLServicios = "https://salonestenex.b-corpsolutions.com/APIMobil/servicios_api.php";
const URLSalas = "https://salonestenex.b-corpsolutions.com/APIMobil/salas.php";

const contenedor = document.getElementById("cards-container");

function cargarDatos(url, tipo) {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      const items = Array.isArray(data) ? data : data.data;

      if (!items) throw new Error("Formato incorrecto");

      contenedor.innerHTML = "";

      items.forEach(item => {
        if (tipo === "servicios") {
          contenedor.innerHTML += `
            <div class="card">
              <h2>${item.nombre_servicio}</h2>
              <p>${item.descripcion}</p>
              <p class="precio">$${item.costo}</p>
            </div>
          `;
        }
        if (tipo === "salas") {
          contenedor.innerHTML += `
            <div class="card">
              <h2>${item.name}</h2>
              <p>${item.description}</p>
              <p>Capacidad: ${item.capacity}</p>
              <p class="precio">$${item.price}</p>
            </div>
          `;
        }
      });
    })
    .catch(err => {
      console.error(err);
      alert("Error al cargar datos");
    });
}
document.getElementById("btnServicios")
  .addEventListener("click", () => cargarDatos(URLServicios, "servicios"));

document.getElementById("btnSalones")
  .addEventListener("click", () => cargarDatos(URLSalas, "salas"));