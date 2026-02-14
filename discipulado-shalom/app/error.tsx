"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-shalom-50 p-4">
            <h2 className="text-2xl font-bold text-shalom-900 mb-4">¡Algo salió mal!</h2>
            <p className="text-muted-foreground mb-8 text-center max-w-md">
                Hubo un error al cargar la aplicación. Por favor, intenta de nuevo.
            </p>
            <div className="flex gap-4">
                <Button onClick={() => reset()} variant="outline">
                    Intentar de nuevo
                </Button>
                <Button onClick={() => window.location.reload()} variant="default">
                    Recargar página
                </Button>
            </div>
        </div>
    );
}
