import type {Customer} from "~/generated/prisma/client";
import {useLocalStore} from "~/composables/localStore";
import {LocalStorageParam} from "#shared/localStorageParams";

export const useCustomerStore = defineStore("customerStore", () => {
    const customersState = useState<Customer[]>("customers", () => []);
    const customers = computed(() => customersState.value);

    const {removeLocalStore, setLocalStore} = useLocalStore<Customer[]>();

    function updateCustomers(customers: Customer[]) {
        customersState.value = customers;
        setLocalStore(LocalStorageParam.customerKey, customers);
    }

    function updateCustomersAfterCreate(customer: Customer) {
        customersState.value = [...customersState.value, customer];
        setLocalStore(LocalStorageParam.customerKey, customersState.value);
    }

    function updateCustomersAfterDelete(deletedCustomer: Customer) {
        customersState.value = customersState.value.filter((customer: Customer) => customer.id !== deletedCustomer.id);
        setLocalStore(LocalStorageParam.customerKey, customersState.value);
    }

    function updateCustomersAfterEdit(editedCustomer: Customer) {
        customersState.value = customersState.value.map((customer: Customer) => customer.id === editedCustomer.id ? editedCustomer : customer);
        setLocalStore(LocalStorageParam.customerKey, customersState.value);
    }

    function removeCustomers() {
        customersState.value = [];
        removeLocalStore(LocalStorageParam.customerKey);
    }

    return {
        customers,
        updateCustomers,
        updateCustomersAfterCreate,
        updateCustomersAfterDelete,
        updateCustomersAfterEdit,
        removeCustomers,
    }
});