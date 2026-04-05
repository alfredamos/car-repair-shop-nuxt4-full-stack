import type {UserSession} from "#shared/UserSession.model";
import {useLocalStore} from "~/composables/localStore";
import {LocalStorageParam} from "#shared/localStorageParams";

export const useAuthStore = defineStore("authStore", () => {
  const authState = useState<UserSession | undefined>("authState", () => undefined);
  const authSession = computed(() => authState.value);

  const {getLocalStore, setLocalStore} = useLocalStore();

  function setUserSession(session: UserSession) {
      authState.value = session;
      setLocalStore<UserSession>(LocalStorageParam.authKey, session);
  }

  function removeUserSession() {
      authState.value = emptyUserSession;
      setLocalStore<UserSession>(LocalStorageParam.authKey, emptyUserSession);
  }

  function initialAuthState() {
      if (import.meta.client){
          const session = getLocalStore<UserSession>(LocalStorageParam.authKey);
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