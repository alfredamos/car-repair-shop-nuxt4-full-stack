import * as store from "local-storage";

export function useLocalStore<T>() {
    function setLocalStore(key: string, value: T) {
        store.set<T>(key, value);
    }

    function getLocalStore(key: string): T{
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