import * as store from "local-storage";

export function useLocalStore() {
    function setLocalStore<T>(key: string, value: T) {
        store.set<T>(key, value);
    }

    function getLocalStore<T>(key: string){
        return store.get<T>(key)
    }

    function removeLocalStore(key: string){
        store.remove(key)
    }

    return {
        getLocalStore,
        removeLocalStore,
        setLocalStore,
    }
}