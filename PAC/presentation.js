function renderMessage(message){

    document
        .getElementById("chat")
        .innerHTML += `
            <div class="message">

                ${message.text}

            </div>
        `;
}