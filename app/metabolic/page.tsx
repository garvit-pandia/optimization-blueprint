import { ContentOverlay } from "@/components/ContentOverlay";
import { CyberCard } from "@/components/ui/CyberCard";

export default function MetabolicPage() {
    return (
        <ContentOverlay
            title="Metabolic Health"
            subtitle="FUEL_OPTIMIZATION"
        >
            <div className="space-y-6 text-gray-300 max-w-4xl">
                <p className="text-xl text-white">
                    Metabolism isn't just about burning calories—it's about how your cells produce and utilize energy.
                </p>

                <div className="grid md:grid-cols-3 gap-6 my-8">
                    <CyberCard>
                        <h3 className="text-xl text-neon-green mb-2">Insulin Sensitivity</h3>
                        <p className="text-sm">The ability of your cells to respond to insulin. Key to longevity and avoiding chronic disease.</p>
                    </CyberCard>
                    <CyberCard>
                        <h3 className="text-xl text-neon-green mb-2">Mitochondrial Function</h3>
                        <p className="text-sm">The powerhouse of the cell. Quality beats quantity. Optimize for density and efficiency.</p>
                    </CyberCard>
                    <CyberCard>
                        <h3 className="text-xl text-neon-green mb-2">Metabolic Flexibility</h3>
                        <p className="text-sm">The ability to seamlessly switch between burning glucose and ketones (fat) for fuel.</p>
                    </CyberCard>
                </div>

                <h3 className="text-2xl font-mono text-white mt-8 mb-4">Core Strategies</h3>
                <ul className="list-disc pl-6 space-y-4">
                    <li>
                        <strong className="text-white">Time Restricted Feeding (TRF):</strong> Compressing your eating window to 8-10 hours to allow for cellular repair (autophagy).
                    </li>
                    <li>
                        <strong className="text-white">Zone 2 Cardio:</strong> Low intensity, steady state exercise that builds mitochondrial base.
                    </li>
                    <li>
                        <strong className="text-white">Strength Training:</strong> Muscle is the largest glucose disposal organ in the body. Build it.
                    </li>
                </ul>
            </div>
        </ContentOverlay>
    );
}
