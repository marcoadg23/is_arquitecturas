async function saveOrder(order) {

    await debug(
        "data",
        "La CAPA DE DATOS recibe la entidad",
        2
    );

    addDataLog(
        "Recibiendo objeto Order"
    );

    const dbEntity = {

        id: generateId(),

        product: order.product,

        total: order.total
    };

    await debug(
        "data",
        "La CAPA DE DATOS transforma la entidad",
        2
    );

    addDataLog(
        "Transformando entidad para persistencia"
    );

    const sql = `
INSERT INTO ORDERS
VALUES(
    ${dbEntity.id},
    '${dbEntity.product}',
    ${dbEntity.total}
)
`;

    addDataLog(sql);

    await debug(
        "database",
        "La DATABASE ejecuta INSERT",
        2
    );

    insertOrder(dbEntity);

    await debug(
        "database",
        "La DATABASE confirma persistencia",
        2
    );

    addDatabaseLog(
        "COMMIT EXITOSO"
    );

    await debug(
        "data",
        "La CAPA DE DATOS recibe confirmación",
        2
    );

    addDataLog(
        "Persistencia completada"
    );

    return dbEntity;
}

function generateId() {

    return Math.floor(
        Math.random() * 10000
    );
}

function addDataLog(text) {

    document
        .getElementById("dataLog")
        .innerHTML += `
            <div class="log">
                > ${text}
            </div>
        `;
}