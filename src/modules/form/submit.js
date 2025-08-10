import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js"
import { schedulesDay } from "../schedules/load.js";

const form = document.querySelector("form");
const clientName = document.getElementById("client");
const selectedDate = document.getElementById("date");

// Data atual for input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

// Carrega a data atual
selectedDate.value = inputToday;

// Define a data minima como sendo a data atual
selectedDate.min = inputToday;

form.onsubmit = async (event) => {
    // Previne o comportamento padrao do formulario (carregar a pagina)
    event.preventDefault();

    try {
        // Rec. Nome cliente
        const name = clientName.value.trim();

        if(!name) {
            return alert("Informe o nome do cliente!");
        }

        // Recupera horario selecionado.
        const hourSelected = document.querySelector(".hour-selected");
        if(!hourSelected) {
            return alert("Selecione a hora.");
        }

        // Recupera somente a hora
        const [hour] = hourSelected.innerText.split(":");

        // Insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour");

        // Gera um ID
        const id = new Date().getTime();

        // Faz o agendamento
        await scheduleNew ({
            id,
            name,
            when,
        });
        
        // Recarrega os agendamentos
        await schedulesDay();
        // limpa input name
        clientName.value = "";
    } catch(error) {
        alert("Não foi possível realizar o agendamento.");
    }
};