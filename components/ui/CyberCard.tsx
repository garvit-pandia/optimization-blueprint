import { cn } from "@/lib/utils";

interface CyberCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    decorated?: boolean;
}

export function CyberCard({ className, children, decorated = true, ...props }: CyberCardProps) {
    return (
        <div
            className={cn(
                "bg-surface border border-surface-border p-6 relative overflow-hidden",
                className
            )}
            {...props}
        >
            {decorated && (
                <>
                    <div className="absolute top-0 left-0 w-2 h-2 bg-neon-green" />
                    <div className="absolute top-0 right-0 w-2 h-2 bg-surface-border" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 bg-surface-border" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-neon-green/50" />
                </>
            )}
            {children}
        </div>
    );
}
