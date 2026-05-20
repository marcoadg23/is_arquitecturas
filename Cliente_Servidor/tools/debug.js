const DEBUG_MODE = true;

async function debug(target, message) {

    if (!DEBUG_MODE) return;

    clearDebug();

    if (target === "client") {

        document
            .getElementById("client")
            .classList.add("client-active");
    }

    if (target === "server") {

        document
            .getElementById("server")
            .classList.add("server-active");
    }

    document
        .querySelector(".connection")
        .classList.add("connection-active");

    await renderFrame();

    alert(message);
}

function clearDebug() {

    document
        .getElementById("client")
        .classList.remove("client-active");

    document
        .getElementById("server")
        .classList.remove("server-active");

    document
        .querySelector(".connection")
        .classList.remove("connection-active");
}

function renderFrame() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            setTimeout(resolve, 50);
        });
    });
}