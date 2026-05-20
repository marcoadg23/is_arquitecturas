eventBus.subscribe(

    "sale.completed",

    async context => {

        await debug(
            "notifications",
            "plugin",
            "Plugin Notifications envía correo"
        );

        addNotificationsLog(
            `Correo enviado venta $${context.total}`
        );
    }
);

function addNotificationsLog(text) {

    document
        .getElementById("notificationsLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}