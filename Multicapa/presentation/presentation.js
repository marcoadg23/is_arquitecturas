async function buyProduct() {

    clearLogs();

    await debug(
        "presentation",
        "PRESENTACIÓN captura acción del usuario",
        0
    );

    const product =
        document.getElementById("product").value;

    const price =
        Number(
            document.getElementById("price").value
        );

    try {

        const order =
            await processOrder(
                product,
                price
            );

        await debug(
            "presentation",
            "PRESENTACIÓN recibe respuesta",
            0
        );

        await debug(
            "presentation",
            "PRESENTACIÓN renderiza resultado",
            0
        );

        document
            .getElementById("uiResult")
            .innerHTML = `
                <h3>
                    Compra realizada
                </h3>

                <p>
                    ID:
                    ${order.id}
                </p>

                <p>
                    Producto:
                    ${order.product}
                </p>

                <p>
                    Total:
                    $${order.total}
                </p>
            `;

    } catch (error) {

        alert(error.message);
    }
}

function clearLogs() {

    document
        .getElementById("businessLog")
        .innerHTML = "";

    document
        .getElementById("dataLog")
        .innerHTML = "";

    document
        .getElementById("databaseLog")
        .innerHTML = "";

    document
        .querySelector(
            "#databaseTable tbody"
        )
        .innerHTML = "";
}