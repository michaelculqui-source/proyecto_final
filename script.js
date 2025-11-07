//Paso 1 --> Referencia a HTML
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const clearbtn = document.getElementById("clear-completed");
const countEl = document.getElementById ("count");

let tareas = []; //arrau donde se guardaran las tareas 

//esuchar (listener) cuando el usuario envia datos del usuario
form.addEventListener("submit", function(e){
        e.preventDefault();
        const texto = input.value.trim();
        if(texto === ''){
            alert(' Por favor ecribe una tarea')
            return;
        }
        //crear un objeto tipo tarea 
        const nuevatarea = {
            texto: texto,
            completo: false,
        };
        //agregamos el objeto al array
        tareas.push(nuevatarea);
        //limpiar el input y volver a enfocarlo
        input.value = "";
        input.focus ();
        //actualizamos la lista 
        mostrarTareas();
});

// función para mostrar las tareas en la app 100% real no fake
function mostrarTareas() {
list.innerHTML = "";

tareas.forEach((tarea, index) => {
const li = document.createElement("li");
li.className = "todo-list";

// Agregar un check en la parte izquierda de la tarea
const divIzq = document.createElement("div");
divIzq.className = "todo-left";

const check = document.createElement("input");
check.type = "checkbox";
check.checked = tarea.completada;

const texto = document.createElement("span");
texto.textContent = tarea.texto;
texto.className = "todo-title";

if (tarea.completada) {
texto.classList.add("Completed");
}

// Si se marcara el checkbox --> cambiar el estado
check.addEventListener("change", () => {
tarea.completada = check.checked;
mostrarTareas();
});

divIzq.appendChild(check);
divIzq.appendChild(texto);

// Parte derecha --> eliminar tareas (botón)
const divDer = document.createElement("div");
divDer.className = "todo-actions";

const btnEliminar = document.createElement("button");
btnEliminar.textContent = "🗑️";
btnEliminar.addEventListener("click", () => {
tareas.splice(index, 1); // eliminar tarea por índice
mostrarTareas();
});

divDer.appendChild(btnEliminar);

// Unir divs
li.appendChild(divIzq);
li.appendChild(divDer);

list.appendChild(li);
});

// Actualizar el contador
actualizarContador();
}

//darle funcion a nuestro boton de tareas completadas 
clearbtn.addEventListener("click", ()=>{
    tareas = tareas.filter((t) => !t.completada);
    mostrarTareas();
});

//mostrar cantidad de tareas pendientes (actualizar contador)
function actualizarcontador(){
    const pendientes = tareas.filter((t) => !t.completada).length;
    countEl.textContent = pendientes + (pendientes == 1 ? "tarea pendiente" : "tareas pendientes");
}