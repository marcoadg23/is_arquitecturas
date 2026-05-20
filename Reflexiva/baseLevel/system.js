const learningSystem = {

    mistakes: 0,

    guidedMode: false
};

async function solveExercise() {

    const answer =
        parseInt(
            document
                .getElementById("answer")
                .value
        );

    await debug(
        "system",
        "system",
        "BASE LEVEL evalúa ejercicio"
    );

    if (answer === 56) {

        addSystemLog(
            "Respuesta correcta"
        );

        return;
    }

    await debug(
        "system",
        "system",
        "BASE LEVEL detecta error"
    );

    learningSystem.mistakes++;

    addSystemLog(
        "Respuesta incorrecta"
    );

    await debug(
        "system",
        "system",
        "BASE LEVEL realiza reificación"
    );

    const learningData = {

        mistakes:
            learningSystem.mistakes
    };

    await debug(
        "meta",
        "meta",
        "META LEVEL recibe representación"
    );

    const reflection =
        await absorbLearningData(
            learningData
        );

    await debug(
        "system",
        "system",
        "BASE LEVEL aplica reflexión"
    );

    learningSystem.guidedMode =
        reflection.guidedMode;

    renderLearningSupport();
}

function renderLearningSupport() {

    const helper =
        document.getElementById(
            "helper"
        );

    if (learningSystem.guidedMode) {

        helper.style.display =
            "block";

        helper.innerHTML = `

            <h3>
                Modo Guiado Activado
            </h3>

            <p>
                8 × 7 puede verse como:
            </p>

            <p>
                8 + 8 + 8 + 8 + 8 + 8 + 8
            </p>

            <p>
                Resultado:
                56
            </p>
        `;
    }
}

function addSystemLog(text) {

    document
        .getElementById("systemLog")
        .innerHTML += `

            <div class="log">

                > ${text}

            </div>
        `;
}