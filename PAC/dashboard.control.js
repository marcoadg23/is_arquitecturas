async function increaseSales() {

    // PRESENTATION
    await debug(
        "dashboard-presentation",
        "presentation",
        "Dashboard Presentation captura acción"
    );

    // CONTROL
    await debug(
        "dashboard-control",
        "control",
        "Dashboard Control coordina operación"
    );

    addDashboardControlLog(
        "Solicitando actualización"
    );

    // ABSTRACTION
    const value =
        await updateSales();

    // CONTROL
    await debug(
        "dashboard-control",
        "control",
        "Dashboard Control recibe nuevo estado"
    );

    addDashboardControlLog(
        "Sincronizando Presentation"
    );

    // PRESENTATION
    await debug(
        "dashboard-presentation",
        "presentation",
        "Dashboard Presentation renderiza KPI"
    );

    renderSales(value);

    // NOTIFICATION AGENT
    await sendNotification(
        "Nueva venta registrada"
    );
}

function addDashboardControlLog(text) {

    document
        .getElementById("dashboardControlLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}