const DEBUG_MODE = true;

async function debug(layer, message, arrowIndex = null) {

    if (!DEBUG_MODE) return;

    clearDebug();

    const element =
        document.getElementById(layer);

    element.classList.add(
        `${layer}-active`
    );

    // SCROLL AUTOMÁTICO
    element.scrollIntoView({

        behavior: "smooth",
        block: "center",
        inline: "center"
    });

    // ACTIVAR FLECHA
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

    const layers = [
        "presentation",
        "business",
        "data",
        "database"
    ];

    layers.forEach(layer => {

        document
            .getElementById(layer)
            .classList.remove(
                `${layer}-active`
            );
    });

    document
        .querySelectorAll(".arrow")
        .forEach(arrow => {

            arrow.classList.remove(
                "arrow-active"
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