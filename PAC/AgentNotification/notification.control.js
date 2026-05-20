async function sendNotification(message){

    // CONTROL
    await debug(
        "notification-control",
        "control",
        "Notification Control recibe evento externo"
    );

    addNotificationControlLog(
        "Procesando notificación"
    );

    // ABSTRACTION
    const count =
        await createNotification(message);

    // CONTROL
    await debug(
        "notification-control",
        "control",
        "Notification Control sincroniza Presentation"
    );

    // PRESENTATION
    await debug(
        "notification-presentation",
        "presentation",
        "Notification Presentation actualiza contador"
    );

    renderNotificationCount(count);
}

function addNotificationControlLog(text){

    document
        .getElementById("notificationControlLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}