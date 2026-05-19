async function processSale() {

    const total =
        parseFloat(
            document
                .getElementById("saleAmount")
                .value
        );

    if (isNaN(total)) {

        alert("Monto inválido");

        return;
    }

    const context = {

        total,

        status: null
    };

    await processCoreSale(context);
}