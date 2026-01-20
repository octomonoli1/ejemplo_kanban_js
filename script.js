const btnAdd = document.getElementById("btn-add");
const divTodo = document.getElementById("todo");

btnAdd.addEventListener("click", () => {
    //Solicitar mediante prompt() el nombre de la tarea
    const tarea = window.prompt("Introduce el nombre de la tarea:");

    //Incluir la tarea automáticamente en la columna todo
    if(tarea && tarea.trim() != ""){
        const div = document.createElement("div");
        div.className = "task";
        div.id = new Date().getMilliseconds();
        div.draggable = true;
        div.textContent = tarea.trim();
        divTodo.appendChild(div);

        //Drag and drop: 1. Añadir la funcionalidad de comienza a arrastrar
        div.addEventListener("dragstart", (e) =>{
            e.dataTransfer.setData("text/plain", div.id);
        });
    }
});

const columnas = document.getElementsByClassName("columna");
if(columnas.length > 0){
    Array.from(columnas).forEach(element => {

        //Drag and drop: 2. Añadir la funcionalidad a la columna para ver cuando la tarea esta encima
        element.addEventListener("dragover", (e) => {
            e.preventDefault();
            element.style.border = "1px solid #000000";
        });

        //Drag and drop: 3. Añadir la funcionalidad a la columna para ver cuando sueltas la tarea
        element.addEventListener("drop", (e) =>{
            const task = document.getElementById(e.dataTransfer.getData("text/plain"));
            element.appendChild(task);
            element.style.border = "1px solid #ccc";
        });

        element.addEventListener("dragleave", (e) => {
            e.preventDefault();
            element.style.border = "1px solid #ccc";
        });
    });
}


