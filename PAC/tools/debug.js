const DEBUG_MODE = true;

async function debug(id, type, message) {

    if (!DEBUG_MODE) return;

    clearDebug();

    document
        .getElementById(id)
        .classList.add(`${type}-active`);

    await renderFrame();

    alert(message);
}

function clearDebug() {

    document
        .querySelectorAll(".pac-box")
        .forEach(box => {

            box.classList.remove(
                "presentation-active",
                "control-active",
                "abstraction-active"
            );
        });
}

function renderFrame() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            setTimeout(resolve, 80);
        });
    });
}