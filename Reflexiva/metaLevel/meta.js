const metaSystem = {

    studentProfile: {

        mistakes: 0,

        guidedMode: false
    }
};

function renderMetaState() {

    document
        .getElementById("metaState")
        .innerHTML = `

            <div class="log">

                mistakes:
                ${metaSystem.studentProfile.mistakes}

            </div>

            <div class="log">

                guidedMode:
                ${metaSystem.studentProfile.guidedMode}

            </div>
        `;
}

async function absorbLearningData(data) {

    await debug(
        "meta",
        "meta",
        "META absorbe desempeño del alumno"
    );

    metaSystem.studentProfile.mistakes =
        data.mistakes;

    renderMetaState();

    await debug(
        "meta",
        "meta",
        "META analiza patrones de error"
    );

    if (data.mistakes >= 3) {

        metaSystem.studentProfile.guidedMode =
            true;
    }

    renderMetaState();

    await debug(
        "meta",
        "meta",
        "META genera nueva estrategia pedagógica"
    );

    return {

        guidedMode:
            metaSystem.studentProfile.guidedMode
    };
}

renderMetaState();