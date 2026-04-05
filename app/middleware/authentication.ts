export default defineNuxtRouteMiddleware((to, from) => {
    //----> Check if user is authenticated.
    const isAuthenticated = checkIfUserIsAuthenticated();

    if (!isAuthenticated && to.path !== '/login' && to.path !== '/signup' && to.path !== '/') {
        return navigateTo('/login'); // Redirect to login page if not authenticated
    }
});

function checkIfUserIsAuthenticated(): boolean {
   //----> Get the session from useAuthStore.
   const authStore = useAuthStore();

   //----> Check for authenticated user.
   if (authStore.authSession?.isLoggedIn) return true;

   //----> If not authenticated, redirect to login page.
   return false;
}
