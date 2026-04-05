import type {UserSession} from "#shared/UserSession.model";
import {useLocalStore} from "~/composables/localStore";
import {LocalStorageParam} from "#shared/localStorageParams";
import {emptyUserSession} from "#server/utils/emptyUserSession";

export const useAuthStore = defineStore("authStore", () => {
  const authState = useState<UserSession>("authState", () => emptyUserSession);
  const authSession = computed(() => authState.value);

  const {getLocalStore, setLocalStore} = useLocalStore<UserSession>();

  function setUserSession(session: UserSession) {
      authState.value = session;
      setLocalStore(LocalStorageParam.authKey, session);
  }

  function removeUserSession() {
      authState.value = emptyUserSession;
      setLocalStore(LocalStorageParam.authKey, emptyUserSession);
  }

  function initialAuthState() {
      if (import.meta.client){
          const session = getLocalStore(LocalStorageParam.authKey);
          if (session) {
              authState.value = session;
          }
      }
  }

  return {
      authSession,
      initialAuthState,
      setUserSession,
      removeUserSession,
  }
});