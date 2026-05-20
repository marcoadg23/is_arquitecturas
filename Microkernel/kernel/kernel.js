const eventBus = {

    listeners:{},

    subscribe(event,callback){

        if(!this.listeners[event]){

            this.listeners[event] = [];
        }

        this.listeners[event].push(callback);
    },

    publish(event,data){

        if(!this.listeners[event]) return;

        this.listeners[event]
            .forEach(callback=>{

                callback(data);
            });
    }
};

async function processCoreSale(context){

    await debug(
        "kernel",
        "kernel",
        "Kernel inicia venta"
    );

    addKernelLog(
        "Validando venta"
    );

    if(context.total <= 0){

        alert("Monto inválido");

        return;
    }

    await debug(
        "kernel",
        "kernel",
        "Kernel procesa lógica CORE"
    );

    context.status =
        "SALE_COMPLETED";

    addKernelLog(
        "Venta completada"
    );

    await debug(
        "kernel",
        "kernel",
        "Kernel publica evento"
    );

    await debug(
        "kernel",
        "kernel",
        "Kernel finaliza"
    );

    eventBus.publish(
        "sale.completed",
        context
    );

    

    addKernelLog(
        "CORE finalizado"
    );
}

function addKernelLog(text){

    document
        .getElementById("kernelLog")
        .innerHTML += `
            <div class="log">

                > ${text}

            </div>
        `;
}