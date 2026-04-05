import {useLocalStore} from "~/composables/localStore";
import {LocalStorageParam} from "#shared/localStorageParams";
import type {TicketResp} from "#shared/ticketResp.model";

export const useTicketStore = defineStore("ticketStore", () => {
    const ticketsState = useState<TicketResp[]>("tickets", () => []);
    const tickets = computed(() => ticketsState.value);

    const {removeLocalStore, setLocalStore} = useLocalStore<TicketResp[]>();

    function updateTickets(tickets: TicketResp[]) {
        ticketsState.value = tickets;
        setLocalStore(LocalStorageParam.ticketKey, tickets);
    }

    function updateTicketsAfterCreate(ticket: TicketResp) {
        ticketsState.value = [...ticketsState.value, ticket];
        setLocalStore(LocalStorageParam.ticketKey, ticketsState.value);
    }

    function updateTicketsAfterDelete(deletedTicket: TicketResp) {
        ticketsState.value = ticketsState.value.filter((ticket: TicketResp) => ticket.id !== deletedTicket.id);
        setLocalStore(LocalStorageParam.ticketKey, ticketsState.value);
    }

    function updateTicketsAfterEdit(editedTicket: TicketResp) {
        ticketsState.value = ticketsState.value.map((ticket: TicketResp) => ticket.id === editedTicket.id ? editedTicket : ticket);
        setLocalStore(LocalStorageParam.ticketKey, ticketsState.value);
    }

    function removeTickets() {
        ticketsState.value = [];
        removeLocalStore(LocalStorageParam.ticketKey);
    }

    return {
        tickets,
        updateTickets,
        updateTicketsAfterCreate,
        updateTicketsAfterDelete,
        updateTicketsAfterEdit,
        removeTickets,
    }
});