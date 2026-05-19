const notificationState = {

    count:0
};

async function createNotification(message){

    await debug(
        "notification-abstraction",
        "abstraction",
        "Notification Abstraction actualiza estado"
    );

    notificationState.count++;

    renderNotificationState(message);

    return notificationState.count;
}

function renderNotificationState(message){

    document
        .getElementById("notificationState")
        .innerHTML += `
            <div class="log">

                ${message}

            </div>
        `;
}