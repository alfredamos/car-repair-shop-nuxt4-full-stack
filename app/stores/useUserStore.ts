import {useLocalStore} from "~/composables/localStore";
import {LocalStorageParam} from "#shared/localStorageParams";
import type { User } from "~~/shared/User";

export const useUserStore = defineStore("userStore", () => {
    const usersState = useState<User[]>("users", () => []);
    const users = computed(() => usersState.value);

    const {removeLocalStore, setLocalStore} = useLocalStore<User[]>();

    function updateUsers(users: User[]) {
        usersState.value = users;
        setLocalStore(LocalStorageParam.userKey, users);
    }

    function updateUsersAfterCreate(user: User) {
        usersState.value = [...usersState.value, user];
        setLocalStore(LocalStorageParam.userKey, usersState.value);
    }

    function updateUsersAfterDelete(deletedUser: User) {
        usersState.value = usersState.value.filter((user: User) => user.id !== deletedUser.id);
        setLocalStore(LocalStorageParam.userKey, usersState.value);
    }

    function updateUsersAfterEdit(editedUser: User) {
        usersState.value = usersState.value.map((user: User) => user.id === editedUser.id ? editedUser : user);
        setLocalStore(LocalStorageParam.userKey, usersState.value);
    }

    function removeUsers() {
        usersState.value = [];
        removeLocalStore(LocalStorageParam.userKey);
    }

    return {
        users,
        updateUsers,
        updateUsersAfterCreate,
        updateUsersAfterDelete,
        updateUsersAfterEdit,
        removeUsers,
    }
});