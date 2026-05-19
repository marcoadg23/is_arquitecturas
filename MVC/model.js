const tasks = [
    {
        id: 1,
        title: "Preparar reporte"
    },
    {
        id: 2,
        title: "Revisar incidencias"
    }
];

async function getDashboardData() {

    await debug(
        "model",
        "MODEL consulta información del dashboard",
        1
    );

    addModelLog(
        "Consultando usuario autenticado"
    );

    addModelLog(
        "Consultando tareas pendientes"
    );

    return {

        username: "Marco",

        tasks
    };
}

async function createTask(title) {

    await debug(
        "model",
        "MODEL persiste nueva tarea",
        1
    );

    const entity = {

        id: Math.floor(Math.random() * 10000),

        title
    };

    tasks.push(entity);

    renderDatabase();

    addModelLog(
        "Persistencia completada"
    );

    return entity;
}

function renderDatabase() {

    const tbody =
        document.querySelector(
            "#databaseTable tbody"
        );

    tbody.innerHTML = "";

    tasks.forEach(task => {

        tbody.innerHTML += `
            <tr>

                <td>${task.id}</td>

                <td>${task.title}</td>

            </tr>
        `;
    });
}

renderDatabase();

function addModelLog(text) {

    document
        .getElementById("modelLog")
        .innerHTML += `
            <div class="log">
                > ${text}
            </div>
        `;
}