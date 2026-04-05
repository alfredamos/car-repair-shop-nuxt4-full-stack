export default defineNuxtRouteMiddleware((to, from) => {
    //----> Check if user is an admin.
    const isAdmin = checkIfUserIsAdmin();

    if (!isAdmin && to.path !== '/forbidden' && to.path !== '/login' && to.path !== '/signup') {
        return navigateTo('/forbidden');
    }
});

function checkIfUserIsAdmin(): boolean {
   //----> Get the session from useAuthStore.
   const authStore = useAuthStore();

   //----> Check for admin role, if not admin, redirect to login page.
   if (!authStore.authSession?.isAdmin) return false;

   //----> It is an admin.
   return true;
}
