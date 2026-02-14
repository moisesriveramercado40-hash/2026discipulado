import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-shalom-50 p-4">
            <h2 className="text-4xl font-bold text-shalom-900 mb-4">404</h2>
            <p className="text-xl text-muted-foreground mb-8">Página no encontrada</p>
            <Button asChild>
                <Link href="/">Volver al inicio</Link>
            </Button>
        </div>
    );
}
