const orders = [];

function insertOrder(order) {

    addDatabaseLog(
        "INSERTANDO REGISTRO"
    );

    orders.push(order);

    renderDatabase();
}

function renderDatabase() {

    const tbody =
        document.querySelector(
            "#databaseTable tbody"
        );

    tbody.innerHTML = "";

    orders.forEach(order => {

        tbody.innerHTML += `
            <tr class="db-row">

                <td>${order.id}</td>

                <td>${order.product}</td>

                <td>$${order.total}</td>

            </tr>
        `;
    });
}

function addDatabaseLog(text) {

    document
        .getElementById("databaseLog")
        .innerHTML += `
            <div class="log">
                > ${text}
            </div>
        `;
}