import { ContentOverlay } from "@/components/ContentOverlay";
import { CyberButton } from "@/components/ui/CyberButton";

export default function ResearchPage() {
    return (
        <ContentOverlay
            title="Research"
            subtitle="EVIDENCE_LOCKER"
        >
            <div className="space-y-8 text-gray-300 max-w-4xl">
                <p>
                    We do not rely on "bro-science". All protocols are derived from peer-reviewed literature or significant signal-to-noise anecdotal data from the optimization community.
                </p>

                <div className="space-y-6">
                    <div className="bg-surface border border-surface-border p-6">
                        <span className="text-xs font-mono text-neon-green border border-neon-green px-2 py-0.5 rounded-full mb-2 inline-block">NEUROSCIENCE</span>
                        <h3 className="text-xl text-white mb-2 font-bold">Sleep and Mental Health</h3>
                        <p className="text-sm mb-4">Walker, M. P. (2017). Why We Sleep: Unlocking the Power of Sleep and Dreams.</p>
                        <CyberButton className="text-xs py-2 h-auto">READ_ABSTRACT</CyberButton>
                    </div>

                    <div className="bg-surface border border-surface-border p-6">
                        <span className="text-xs font-mono text-cyber-blue border border-cyber-blue px-2 py-0.5 rounded-full mb-2 inline-block">LONGEVITY</span>
                        <h3 className="text-xl text-white mb-2 font-bold">Hallmarks of Aging</h3>
                        <p className="text-sm mb-4">López-Otín, C., et al. (2013). The Hallmarks of Aging. Cell.</p>
                        <CyberButton className="text-xs py-2 h-auto" variant="secondary">READ_ABSTRACT</CyberButton>
                    </div>

                    <div className="bg-surface border border-surface-border p-6">
                        <span className="text-xs font-mono text-alert-red border border-alert-red px-2 py-0.5 rounded-full mb-2 inline-block">METABOLISM</span>
                        <h3 className="text-xl text-white mb-2 font-bold">Effects of Intermittent Fasting</h3>
                        <p className="text-sm mb-4">de Cabo, R., & Mattson, M. P. (2019). Effects of Intermittent Fasting on Health, Aging, and Disease. NEJM.</p>
                        <CyberButton className="text-xs py-2 h-auto" variant="secondary">READ_ABSTRACT</CyberButton>
                    </div>
                </div>
            </div>
        </ContentOverlay>
    );
}
