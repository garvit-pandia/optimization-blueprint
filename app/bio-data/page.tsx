import { ContentOverlay } from "@/components/ContentOverlay";
import { CyberCard } from "@/components/ui/CyberCard";

export default function BioDataPage() {
    return (
        <ContentOverlay
            title="Bio-Data"
            subtitle="QUANTIFIED_SELF"
        >
            <div className="max-w-4xl space-y-8 text-gray-300">
                <p className="text-lg">
                    "What gets measured gets managed." Stop guessing with your biology. Use data to build a feedback loop for optimization.
                </p>

                <h3 className="text-2xl text-white font-mono">Key Metrics</h3>

                <div className="grid gap-6">
                    <CyberCard>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="text-neon-green text-xl">HRV (Heart Rate Variability)</h4>
                            <span className="text-xs font-mono border border-neon-green px-2 py-1">TARGET: &gt;60ms</span>
                        </div>
                        <p className="text-sm">
                            The variation in time between heartbeats. High HRV indicates a responsive, adaptable autonomic nervous system. Low HRV signals stress or illness.
                        </p>
                    </CyberCard>

                    <CyberCard>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="text-neon-green text-xl">Sleep Architecture</h4>
                            <span className="text-xs font-mono border border-neon-green px-2 py-1">TARGET: REM+Deep &gt; 40%</span>
                        </div>
                        <p className="text-sm">
                            Tracking time spent in Deep Sleep (physical repair) vs REM Sleep (psychological repair).
                        </p>
                    </CyberCard>

                    <CyberCard>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="text-neon-green text-xl">Blood Glucose</h4>
                            <span className="text-xs font-mono border border-neon-green px-2 py-1">TARGET: 70-90 mg/dL (Fasted)</span>
                        </div>
                        <p className="text-sm">
                            Continuous Glucose Monitors (CGM) provide insight into how specific foods affect your energy and inflammation levels.
                        </p>
                    </CyberCard>
                </div>
            </div>
        </ContentOverlay>
    );
}
