let tasksData = {}


const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
let dragElement = null;
let sourceColumn = null;
const columns = [todo, progress, done];

if (localStorage.getItem("tasksData")) {
    const data = JSON.parse(localStorage.getItem("tasksData"))

    console.log(data)

    for (const col in data) {
        const column = document.querySelector(`#${col}`)

        data[col].forEach(task => {
            const div = document.createElement("div")

            div.classList.add("task")
            div.setAttribute("draggable", "true")

            div.innerHTML = `
            <h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>


            `



            column.appendChild(div)

            div.addEventListener("drag", (e) => {
                dragElement = div;
                sourceColumn = div.parentElement;
            })

            const deleteBtn = div.querySelector("button")
            deleteBtn.addEventListener("click", () => {
                div.remove()
                columns.forEach(col => {
                    const tasks = col.querySelectorAll(".task");
                    const count = col.querySelector(".right");

                    tasksData[col.id] = Array.from(tasks).map(t => {
                        return {
                            title: t.querySelector("h2").innerText,
                            desc: t.querySelector("p").innerText,
                            id: t.id
                        }
                    })

                    localStorage.setItem("tasksData", JSON.stringify(tasksData))


                    count.innerText = `Count:${tasks.length}`;
                });
            })
        })

        const tasks = column.querySelectorAll(".task")
        const count = column.querySelector(".right")

        count.innerText = `Count:${tasks.length}`
    }
}

const tasks = document.querySelectorAll('.task');

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        // console.log("dragging", e);
        dragElement = task;
        sourceColumn = task.parentElement;
    })
})

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();


        if (column.id === "done") {
            column.classList.add("done-hover");
        }
        else {
            column.classList.add("hover-over");
        }
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        if (column.id === "done") {
            column.classList.remove("done-hover");
        }
        else {
            column.classList.remove("hover-over");
        }

    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();



        column.appendChild(dragElement);
        if (column.id === "done") {
            column.classList.remove("done-hover");
        }
        else {
            column.classList.remove("hover-over");
        }

        columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            count.innerText = `Count:${tasks.length}`;
        });

        columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            tasksData[col.id] = Array.from(tasks).map(t => {
                return {
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText,
                    id: t.id
                }
            })

            localStorage.setItem("tasksData", JSON.stringify(tasksData))


            count.innerText = `Count:${tasks.length}`;
        });




        if (column.id === "done" && sourceColumn.id !== "done") {
            confetti({
                particleCount: 100,
                spread: 40,
                origin: { x: 0.8, y: 0.5 }
            });
        }
    }
    )
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalButton = document.querySelector("#toggle-modal")
const modalBg = document.querySelector(".modal .bg")
const modal = document.querySelector(".modal")
const addTaskButton = document.querySelector("#add-new-task")


toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active")
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("active")
})

addTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value
    const taskDesc = document.querySelector("#task-desc-input").value

    if (taskTitle === "" || taskDesc === "") {
        alert("Please enter a task title and description")
        return
    }

    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable", "true")

    div.innerHTML = `
    <h2>${taskTitle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>


    `



    todo.appendChild(div)

    document.querySelector("#task-title-input").value = ""
    document.querySelector("#task-desc-input").value = ""

    const deleteBtn = div.querySelector("button")
    deleteBtn.addEventListener("click", () => {
        div.remove()
        columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            tasksData[col.id] = Array.from(tasks).map(t => {
                return {
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText,
                    id: t.id
                }
            })

            localStorage.setItem("tasksData", JSON.stringify(tasksData))


            count.innerText = `Count:${tasks.length}`;
        });
    })



    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText,
                id: t.id
            }
        })

        localStorage.setItem("tasksData", JSON.stringify(tasksData))


        count.innerText = `Count:${tasks.length}`;
    });



    div.addEventListener("drag", (e) => {
        dragElement = div;
        sourceColumn = div.parentElement;
    })

    modal.classList.remove("active")
})

