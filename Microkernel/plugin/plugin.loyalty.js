eventBus.subscribe(

    "sale.completed",

    async context => {

        await debug(
            "loyalty",
            "plugin",
            "Plugin Loyalty agrega puntos"
        );

        const points =
            Math.floor(
                context.total / 10
            );

        addLoyaltyLog(
            `Cliente obtuvo ${points} puntos`
        );
    }
);

function addLoyaltyLog(text) {

    document
        .getElementById("loyaltyLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}