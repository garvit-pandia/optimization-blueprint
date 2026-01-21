import { ContentOverlay } from "@/components/ContentOverlay";

export default function HormeticPage() {
    return (
        <ContentOverlay
            title="Hormetic Stress"
            subtitle="ADAPTATION_ENERGY"
        >
            <div className="space-y-6 text-gray-300 max-w-3xl">
                <blockquote className="border-l-4 border-alert-red pl-6 italic text-white text-lg bg-surface/30 py-4">
                    "What doesn't kill you makes you stronger... if you recover."
                </blockquote>

                <p>
                    Hormesis is the biological phenomenon where a beneficial effect results from exposure to low doses of an agent that is otherwise toxic or lethal when given at higher doses. It is the trigger for resilience.
                </p>

                <div className="space-y-8 mt-8">
                    <div>
                        <h3 className="text-2xl text-cyber-blue font-mono mb-2">Deliberate Cold Exposure</h3>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Increases dopamine by 250% for hours.</li>
                            <li>Activates brown fat for metabolic thermogenesis.</li>
                            <li>Reduces inflammation.</li>
                            <li><span className="text-neon-green">Protocol:</span> 1-3 mins at 40-50°F (4-10°C). End on cold.</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-2xl text-alert-red font-mono mb-2">Heat / Sauna</h3>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Releases Heat Shock Proteins (HSPs) which repair misfolded proteins.</li>
                            <li>Mimics moderate cardiovascular exercise.</li>
                            <li>Reduces all-cause mortality risk.</li>
                            <li><span className="text-neon-green">Protocol:</span> 20 mins at 175°F+ (80°C+). Follow with rehydration.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </ContentOverlay>
    );
}
