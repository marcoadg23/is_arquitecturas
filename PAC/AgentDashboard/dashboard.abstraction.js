const dashboardState = {

    sales: 0
};

async function updateSales() {

    await debug(
        "dashboard-abstraction",
        "abstraction",
        "Dashboard Abstraction actualiza estado"
    );

    dashboardState.sales++;

    renderDashboardState();

    return dashboardState.sales;
}

function renderDashboardState() {

    document
        .getElementById("dashboardState")
        .innerHTML = `
            <div class="log">

                sales = ${dashboardState.sales}

            </div>
        `;
}