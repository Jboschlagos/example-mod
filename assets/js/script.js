// ==============================
// SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================

// Por id (elemento único)
const titulo = document.getElementById("main-title");

// Por clase (HTMLCollection - parecido a un array)
const cardsPorClase = document.getElementsByClassName("card");

// Por selector CSS (primer match)
const primeraCard = document.querySelector(".card");

// Por selector CSS (todos los matches - NodeList)
const todasLasCards = document.querySelectorAll(".card");

// Mostramos en consola para que el estudiante compare
console.log("👉 getElementById:", titulo);
console.log("👉 getElementsByClassName:", cardsPorClase);
console.log("👉 querySelector (primera .card):", primeraCard);
console.log("👉 querySelectorAll (.card):", todasLasCards);

// ==============================
// BOTONES PARA MODIFICAR LAS CARDS
// ==============================

const btnResaltarPrimera = document.getElementById("btn-resaltar-primera");
const btnBordearTodas = document.getElementById("btn-bordear-todas");

btnResaltarPrimera.addEventListener("click", () => {
  // Quitamos la clase de todas primero (por si ya estaba aplicada)
  todasLasCards.forEach((card) => card.classList.remove("card--resaltada"));

  // Resaltamos solo la primera
  primeraCard.classList.add("card--resaltada");
});

btnBordearTodas.addEventListener("click", () => {
  // Recorremos NodeList con forEach (posible en querySelectorAll)
  todasLasCards.forEach((card) => {
    card.classList.toggle("card--bordeada");
  });
});

// ==============================
// textContent vs innerHTML
// ==============================

const mensaje = document.getElementById("mensaje");
const btnTextContent = document.getElementById("btn-textContent");
const btnInnerHTML = document.getElementById("btn-innerHTML");

btnTextContent.addEventListener("click", () => {
  // textContent NO interpreta HTML, es texto plano
  mensaje.textContent =
    "Hola, soy un texto seguro. Si escribo <b>etiquetas</b>, se ven tal cual.";
});

btnInnerHTML.addEventListener("click", () => {
  // innerHTML SÍ interpreta HTML
  mensaje.innerHTML =
    'Hola, interpreto HTML. Aquí sí se ve <b>negrita</b> y hasta puedo poner <em>cursiva</em>.';
});

// ==============================
// Lista de tareas dinámica
// ==============================

const inputTarea = document.getElementById("input-tarea");
const btnAgregarTarea = document.getElementById("btn-agregar-tarea");
const lista = document.getElementById("lista");

btnAgregarTarea.addEventListener("click", () => {
  const texto = inputTarea.value.trim();

  if (texto === "") {
    alert("Por favor, escribe una tarea antes de agregar.");
    return;
  }

  // Creamos un nuevo li
  const li = document.createElement("li");
  li.textContent = texto; // Usamos textContent por seguridad

  // Lo agregamos a la lista
  lista.appendChild(li);

  // Limpiamos el input
  inputTarea.value = "";
  inputTarea.focus();
});

// BONUS: agregar tarea con Enter
inputTarea.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btnAgregarTarea.click();
  }
});