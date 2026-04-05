export default defineNuxtRouteMiddleware((to, from) => {
    //----> Get the route params.
    const userId = to.params?.userId as string;

    //----> Check if user is an admin.
    const isAdminOrOwner = checkIfUserIsAdminOrOwner(userId);

    if (!isAdminOrOwner && to.path !== '/forbidden' && to.path !== '/login' && to.path !== '/signup' && to.path !== '/') {
        return navigateTo('/forbidden');
    }
});

function checkIfUserIsAdminOrOwner(userId: string): boolean {
    //----> Get the session from useAuthStore.
    const authStore = useAuthStore();

    //----> Check for admin role or owner, if not admin, redirect to login page.
    if (!authStore.authSession?.isAdmin && (authStore.authSession?.id !== userId)) return false;

    //----> It is an admin or owner.
    return true;
}
