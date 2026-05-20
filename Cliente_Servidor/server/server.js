async function processRequest(message){

    clearServerLog();

    await debug(
        "server",
        "El SERVIDOR recibe la petición"
    );

    addServerLog("REQUEST RECIBIDO");

    await debug(
        "server",
        "El SERVIDOR valida el mensaje"
    );

    addServerLog("VALIDANDO DATOS");

    if(message.trim() === ""){

        addServerLog("ERROR: MENSAJE VACÍO");

        return {
            success:false,
            error:"Mensaje vacío"
        };
    }

    await debug(
        "server",
        "El SERVIDOR guarda el mensaje"
    );

    addServerLog("GUARDANDO EN BASE DE DATOS");

    saveMessage(message);

    await debug(
        "server",
        "El SERVIDOR prepara la respuesta"
    );

    addServerLog("GENERANDO RESPONSE");

    return {
        success:true,
        data:database
    };
}

function addServerLog(text){

    const status =
        document.getElementById("serverStatus");

    status.innerHTML += `
        <div class="server-log">
            > ${text}
        </div>
    `;

    status.scrollTop =
        status.scrollHeight;
}

function clearServerLog(){

    document
        .getElementById("serverStatus")
        .innerHTML = "";
}