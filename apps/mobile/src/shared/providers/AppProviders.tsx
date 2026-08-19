import { QueryClientProvider } from "@tanstack/react-query";
import { Provider as JotaiProvider } from "jotai";
import { useEffect, type PropsWithChildren } from "react";

import { queryClient } from "@/shared/query";
import { useSession } from "@/shared/state";

function SessionHydrator({ children }: PropsWithChildren) {
  const { hydrate } = useSession();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return <>{children}</>;
}

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <JotaiProvider>
      <QueryClientProvider client={queryClient}>
        <SessionHydrator>{children}</SessionHydrator>
      </QueryClientProvider>
    </JotaiProvider>
  );
}
