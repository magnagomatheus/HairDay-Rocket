import { scheduleCancel } from "./schedule-cancel.js";
import {schedulesDay} from "./load.js"
const periods = document.querySelectorAll(".period");

// Gera evento de click para cada lista (turnos)
periods.forEach((periods) => {
    // Captura o evento de clique na lista.
    periods.addEventListener("click", async (event) => {
        if(event.target.classList.contains("cancel-icon")) {
            // Obtem a li pai do elemento clicado.
            const item = event.target.closest("li");
            // Pega id do agendamento para remocao
            const{id} = item.dataset

            // Confirma que o ID foi selecionado
            if(id) {
                // Confirma se o usuario quer cancelar
                const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?");

                if(isConfirm) {
                    // FAZ A requisicao na API para cancelamento.
                    await scheduleCancel({id});
                    // Recarrega os agendamentos automaticamente
                    schedulesDay();
                }
            }
        };
    });
});