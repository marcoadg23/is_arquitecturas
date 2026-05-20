async function sendMessage() {

    const input =
        document.getElementById("messageInput");

    const message = input.value;

    await debug(
        "client",
        "El CLIENTE prepara y envía el mensaje"
    );

    const response =
        await processRequest(message);

    if (!response.success) {

        alert(response.error);

        return;
    }

    await debug(
        "client",
        "El CLIENTE recibe la respuesta y renderiza el chat"
    );

    renderMessages(response.data);

    input.value = "";
}

function renderMessages(messages) {

    const container =
        document.getElementById("messages");

    container.innerHTML = "";

    messages.forEach(message => {

        container.innerHTML += `
            <div class="message">
                ${message}
            </div>
        `;
    });
}