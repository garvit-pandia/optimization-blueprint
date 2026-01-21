import { ContentOverlay } from "@/components/ContentOverlay";
import { CyberCard } from "@/components/ui/CyberCard";

export default function CircadianPage() {
    return (
        <ContentOverlay
            title="Circadian Rhythms"
            subtitle="MASTER_YOUR_CLOCK"
        >
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6 text-gray-300">
                    <p>
                        Your circadian rhythm is the 24-hour internal clock that is running in the background of your brain and cycles between sleepiness and alertness at regular intervals. It is known as your sleep/wake cycle.
                    </p>
                    <p>
                        Optimizing this rhythm is the foundational step in biohacking. Without a synchronized clock, all other interventions (diet, exercise, supplements) are suboptimal.
                    </p>

                    <h3 className="text-2xl font-mono text-white mt-8 mb-4">Protocol_Alpha</h3>
                    <ul className="list-disc pl-6 space-y-2 text-neon-green/80">
                        <li><span className="text-white">Morning Sunlight:</span> View 10-20 mins of direct solar light within 30 mins of waking.</li>
                        <li><span className="text-white">Caffeine Timing:</span> Delay intake 90-120 mins post-waking.</li>
                        <li><span className="text-white">Evening Block:</span> Blue light blockers after sunset. No overhead lights.</li>
                        <li><span className="text-white">Temperature:</span> Sleep environment at 65-68°F (18-20°C).</li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <CyberCard>
                        <h4 className="text-lg font-mono text-neon-green mb-2">Morning Sequence</h4>
                        <div className="text-sm font-mono text-gray-400">
                            07:00 :: WAKE<br />
                            07:15 :: HYDRATE (500ml H2O + Electrolytes)<br />
                            07:30 :: SOLAR_VIEWING<br />
                            08:00 :: MOVEMENT
                        </div>
                    </CyberCard>

                    <CyberCard>
                        <h4 className="text-lg font-mono text-neon-green mb-2">Evening Sequence</h4>
                        <div className="text-sm font-mono text-gray-400">
                            19:00 :: LAST_MEAL<br />
                            20:00 :: BLUE_BLOCKERS_ON<br />
                            21:30 :: MAGNESIUM_THREONATE<br />
                            22:00 :: SLEEP
                        </div>
                    </CyberCard>
                </div>
            </div>
        </ContentOverlay>
    );
}
