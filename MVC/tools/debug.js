const DEBUG_MODE = true;

async function debug(layer, message, arrowIndex = null) {

    if (!DEBUG_MODE) return;

    clearDebug();

    document
        .getElementById(layer)
        .classList.add(`${layer}-active`);

    if (arrowIndex !== null) {

        document
            .querySelectorAll(".arrow")
        [arrowIndex]
            .classList.add("arrow-active");
    }

    await renderFrame();

    alert(message);
}

function clearDebug() {

    ["view", "controller", "model"]
        .forEach(layer => {

            document
                .getElementById(layer)
                .classList.remove(`${layer}-active`);
        });

    document
        .querySelectorAll(".arrow")
        .forEach(arrow => {

            arrow.classList.remove("arrow-active");
        });
}

function renderFrame() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            setTimeout(resolve, 80);
        });
    });
}