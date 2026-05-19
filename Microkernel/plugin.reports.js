const reportsPlugin = {

    name: "Reports",

    events: ["sale.created"],

    async execute(data) {

        await debug(
            "reports",
            "plugin",
            "Reports Plugin actualiza reportes"
        );

        addReportsLog(
            `Reporte actualizado venta ${data.id}`
        );
    }
};

registerPlugin(reportsPlugin);

function addReportsLog(text) {

    document
        .getElementById("reportsLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}