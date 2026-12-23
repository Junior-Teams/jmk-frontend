"use client";

import { SessionProvider } from "next-auth/react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { useState } from "react";


export function AppProviders({children}: {children: React.ReactNode}) {
    const [queryClient] = useState(
    () => 
    new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60 * 5, // 5 minutes
                gcTime: 1000 * 60 * 10, // 10 minutes
                refetchOnWindowFocus: false,
                refetchOnReconnect: false,
                retry:1
            }
        }
    })
)

return (
    <SessionProvider refetchInterval={30} refetchOnWindowFocus refetchWhenOffline={false}>
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    </SessionProvider>
    )
}