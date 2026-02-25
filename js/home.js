const {createApp, ref} = Vue

createApp({
    setup() {

        const suadacao = "Olá Mundo"

        return {
            suadacao
        }
    }
}).mount("#app")