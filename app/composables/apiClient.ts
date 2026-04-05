import type {Method} from "#shared/method.model";

export function useApiClient() {

    async function fetcher<T>(path: string, method: Method, body?: Record<string, any>) {
        return await $fetch<T>(path, {
            method,
            body,
        })
    }

    return {fetcher}
}