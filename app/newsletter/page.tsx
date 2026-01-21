import { ContentOverlay } from "@/components/ContentOverlay";
import { NewsletterSection } from "@/components/NewsletterSection";

export default function NewsletterPage() {
    return (
        <ContentOverlay
            title="Newsletter"
            subtitle="SYSTEM_UPDATE"
        >
            <div className="space-y-8 text-gray-300 max-w-4xl">
                <p className="text-xl text-center mb-8">
                    The optimization landscape changes daily. Don't run legacy hardware.
                </p>

                <NewsletterSection />

                <div className="mt-12 text-center text-sm text-gray-500 font-mono">
                    <p className="mb-2">ARCHIVE_ACCESS // RESTRICTED</p>
                    <p>Join to decrypt past transmissions.</p>
                </div>
            </div>
        </ContentOverlay>
    );
}
