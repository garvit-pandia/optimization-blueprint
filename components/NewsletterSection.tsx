import { CyberButton } from "@/components/ui/CyberButton";
import { Section } from "@/components/ui/Section";
import { Send } from "lucide-react";

export function NewsletterSection() {
    return (
        <Section className="py-20 bg-surface/30 border-t border-surface-border">
            <div className="max-w-3xl mx-auto text-center space-y-6">
                <div className="flex justify-center mb-4">
                    <Send className="w-10 h-10 text-neon-green" />
                </div>
                <h2 className="text-3xl md:text-4xl font-mono text-neon-green uppercase tracking-tight">
                    Join the Neural Link
                </h2>
                <p className="text-muted-foreground text-lg">
                    Receive weekly protocols, research breakdowns, and system upgrades directly to your inbox.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-8">
                    <input
                        type="email"
                        placeholder="ENTER_EMAIL_ADDRESS..."
                        className="bg-background border border-surface-border text-foreground px-4 py-3 font-mono w-full focus:outline-none focus:border-neon-green transition-colors"
                    />
                    <CyberButton className="w-full sm:w-auto">
                        SUBSCRIBE
                    </CyberButton>
                </form>
            </div>
        </Section>
    );
}
