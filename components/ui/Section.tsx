import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    container?: boolean;
}

export function Section({ className, children, container = true, ...props }: SectionProps) {
    return (
        <section className={cn("py-12 md:py-24 relative", className)} {...props}>
            {container ? (
                <div className="container mx-auto px-4 md:px-6 z-10 relative">{children}</div>
            ) : (
                children
            )}
        </section>
    );
}
