async function loadDashboard() {

    clearLogs();

    // REQUEST INICIAL
    await debug(
        "controller",
        "CONTROLLER recibe GET /dashboard",
        0
    );

    addControllerLog(
        "Resolviendo ruta dashboard"
    );

    // CONTROLLER USA MODEL
    await debug(
        "controller",
        "CONTROLLER solicita datos al MODEL",
        1
    );

    const data =
        await getDashboardData();

    // MODEL RESPONDE
    await debug(
        "controller",
        "CONTROLLER recibe datos del MODEL",
        1
    );

    addControllerLog(
        "Construyendo ViewModel"
    );

    const viewModel = {

        username: data.username,

        tasks: data.tasks
    };

    // CONTROLLER RENDERIZA VIEW
    await debug(
        "view",
        "VIEW renderiza dashboard HTML",
        0
    );

    renderDashboard(viewModel);
}

async function submitTask() {

    // USUARIO INTERACTÚA CON VIEW
    await debug(
        "view",
        "USUARIO interactúa con la VIEW",
        0
    );

    // NUEVO REQUEST
    await debug(
        "controller",
        "CONTROLLER recibe POST /tasks/create",
        0
    );

    const title =
        document
            .getElementById("newTask")
            .value;

    addControllerLog(
        "Validando request"
    );

    // CONTROLLER USA MODEL
    await debug(
        "controller",
        "CONTROLLER solicita persistencia",
        1
    );

    await createTask(title);

    // MODEL RESPONDE
    await debug(
        "controller",
        "CONTROLLER recibe confirmación",
        1
    );

    // RECARGA DATOS
    await debug(
        "controller",
        "CONTROLLER solicita dashboard actualizado",
        1
    );

    const data =
        await getDashboardData();

    const viewModel = {

        username: data.username,

        tasks: data.tasks
    };

    // VIEW RESPONDE
    await debug(
        "view",
        "VIEW renderiza HTML actualizado",
        0
    );

    renderDashboard(viewModel);
}

function addControllerLog(text) {

    document
        .getElementById("controllerLog")
        .innerHTML += `
            <div class="log">
                > ${text}
            </div>
        `;
}

function clearLogs() {

    document
        .getElementById("controllerLog")
        .innerHTML = "";

    document
        .getElementById("modelLog")
        .innerHTML = "";
}