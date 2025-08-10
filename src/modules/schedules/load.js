import { hoursLoad } from "../form/hours-load.js"
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { schedulesShow } from "./show.js";

const selectedDate = document.getElementById("date");

export async function schedulesDay() {

    // Obtem a data do input
    const date = selectedDate.value;

    // Busca na API os agendamentos
    const dailySchedules = await scheduleFetchByDay({date});

    // Exibe os agendamento
    schedulesShow({dailySchedules});
    //Renderiza as horas disponiveis  
    hoursLoad({date, dailySchedules});
    // Busca na API os agendamentos para carregar do lado direito da tela.

    // Os horarios disponiveis do lado esquerdo (form)
}