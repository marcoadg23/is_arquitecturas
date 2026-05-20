async function processOrder(product, price) {

    await debug(
        "business",
        "NEGOCIO valida información",
        1
    );

    addBusinessLog(
        "Validando datos"
    );

    if (product.trim() === "") {

        throw new Error(
            "Producto inválido"
        );
    }

    await debug(
        "business",
        "NEGOCIO calcula impuestos",
        1
    );

    addBusinessLog(
        "Calculando IVA"
    );

    const total =
        price + (price * 0.16);

    const order = {

        product,

        subtotal: price,

        total
    };

    await debug(
        "business",
        "NEGOCIO genera orden",
        1
    );

    addBusinessLog(
        "Orden generada"
    );

    const persistedOrder =
        await saveOrder(order);

    await debug(
        "business",
        "NEGOCIO recibe confirmación",
        1
    );

    addBusinessLog(
        "Persistencia confirmada"
    );

    return persistedOrder;
}

function addBusinessLog(text) {

    document
        .getElementById("businessLog")
        .innerHTML += `
            <div class="log">
                > ${text}
            </div>
        `;
}