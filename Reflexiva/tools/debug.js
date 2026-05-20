const DEBUG_MODE = true;

async function debug(id, type, message) {

    if (!DEBUG_MODE) return;

    clearDebug();

    const element =
        document.getElementById(id);

    if (type === "system") {

        element.classList.add(
            "system-active"
        );
    }

    if (type === "meta") {

        element.classList.add(
            "meta-active"
        );
    }

    await forcePaint();

    alert(message);

    element.classList.remove(
        "system-active",
        "meta-active"
    );
}

function clearDebug() {

    document
        .querySelectorAll(".module")
        .forEach(module => {

            module.classList.remove(
                "system-active",
                "meta-active"
            );
        });
}

function forcePaint() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                setTimeout(resolve, 100);

            });

        });

    });
}