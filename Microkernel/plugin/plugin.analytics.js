eventBus.subscribe(

    "sale.completed",

    async context => {

        await debug(
            "analytics",
            "plugin",
            "Plugin Analytics registra métricas"
        );

        addAnalyticsLog(
            `Analytics registró venta $${context.total}`
        );
    }
);

function addAnalyticsLog(text) {

    document
        .getElementById("analyticsLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}