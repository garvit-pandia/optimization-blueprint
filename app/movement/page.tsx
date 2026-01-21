import { ContentOverlay } from "@/components/ContentOverlay";

export default function MovementPage() {
    return (
        <ContentOverlay
            title="Functional Movement"
            subtitle="DURABILITY_&_BIOMECHANICS"
        >
            <div className="max-w-3xl space-y-8 text-gray-300">
                <p>
                    Standard fitness focuses on "looking" fit. Optimization focuses on capabilities, longevity, and pain-free existence.
                </p>

                <div className="border-l-4 border-neon-green pl-6 py-2 bg-surface/50">
                    <p className="font-mono text-white text-lg">
                        "The body will become better at whatever you do, or don't do. If you sit, you will get better at sitting."
                    </p>
                </div>

                <div>
                    <h3 className="text-2xl text-white font-mono mb-4">The Pillars</h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-neon-green text-xl">1. Stability</h4>
                            <p>Can you control your range of motion? Proximal stability leads to distal mobility.</p>
                        </div>
                        <div>
                            <h4 className="text-neon-green text-xl">2. Strength</h4>
                            <p>Force production. The ability to exert force against resistance. Essential for bone density and hormonal health.</p>
                        </div>
                        <div>
                            <h4 className="text-neon-green text-xl">3. Mobility</h4>
                            <p>The usable range of motion in a joint. Not just flexibility, but controlled movement.</p>
                        </div>
                    </div>
                </div>
            </div>
        </ContentOverlay>
    );
}
