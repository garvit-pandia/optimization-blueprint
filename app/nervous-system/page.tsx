import { ContentOverlay } from "@/components/ContentOverlay";

export default function NervousSystemPage() {
    return (
        <ContentOverlay
            title="Nervous System"
            subtitle="AUTONOMIC_CONTROL"
        >
            <div className="space-y-8 text-gray-300 max-w-4xl">
                <p className="text-xl">
                    The master controller. Your experience of reality is filtered through the state of your nervous system.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-surface p-6 border border-surface-border">
                        <h3 className="text-xl text-neon-green mb-4">Sympathetic (Fight or Flight)</h3>
                        <p>
                            Necessary for high output and survival, but chronic activation leads to burnout, inflammation, and system failure.
                            Most modern humans are stuck here.
                        </p>
                    </div>
                    <div className="bg-surface p-6 border border-surface-border">
                        <h3 className="text-xl text-cyber-blue mb-4">Parasympathetic (Rest and Digest)</h3>
                        <p>
                            Where recovery happens. Digestion, immune function, and neuroplasticity occur primarily in this state.
                        </p>
                    </div>
                </div>

                <h3 className="text-2xl font-mono text-white mt-8 mb-4">Modulation Tools</h3>
                <ul className="space-y-4">
                    <li className="flex items-start">
                        <span className="text-neon-green mr-2">::</span>
                        <span>
                            <strong className="text-white">Physiological Sigh:</strong> Two inhales through the nose, one long exhale through the mouth. Real-time stress reduction.
                        </span>
                    </li>
                    <li className="flex items-start">
                        <span className="text-neon-green mr-2">::</span>
                        <span>
                            <strong className="text-white">Box Breathing:</strong> 4s inhale, 4s hold, 4s exhale, 4s hold. Focus and stabilization.
                        </span>
                    </li>
                    <li className="flex items-start">
                        <span className="text-neon-green mr-2">::</span>
                        <span>
                            <strong className="text-white">Non-Sleep Deep Rest (NSDR):</strong> Protocols like Yoga Nidra to reset dopamine and accelerate learning.
                        </span>
                    </li>
                </ul>
            </div>
        </ContentOverlay>
    );
}
