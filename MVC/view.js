function renderDashboard(viewModel){

    document
        .getElementById("viewContent")
        .innerHTML = `

            <h3>
                Bienvenido ${viewModel.username}
            </h3>

            <input
                type="text"
                id="newTask"
                placeholder="Nueva tarea"
            >

            <button onclick="submitTask()">
                POST /tasks/create
            </button>

            <h4>
                Tareas pendientes
            </h4>

            <ul>

                ${viewModel.tasks.map(task=>`

                    <li>
                        ${task.title}
                    </li>

                `).join("")}

            </ul>
        `;
}