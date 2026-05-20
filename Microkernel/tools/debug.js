const DEBUG_MODE = true;

async function debug(id, type, message) {

    if (!DEBUG_MODE) return;

    const element =
        document.getElementById(id);

    element.classList.remove(
        "kernel-active",
        "plugin-active"
    );

    await forcePaint();

    if (type === "kernel") {

        element.classList.add(
            "kernel-active"
        );
    }

    if (type === "plugin") {

        element.classList.add(
            "plugin-active"
        );
    }

    element.scrollIntoView({

        behavior: "smooth",

        block: "center",

        inline: "center"
    });

    await forcePaint();

    alert(message);

    element.classList.remove(
        "kernel-active",
        "plugin-active"
    );
}

function forcePaint() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                setTimeout(resolve, 80);

            });

        });

    });
}