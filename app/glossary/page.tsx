import { ContentOverlay } from "@/components/ContentOverlay";

export default function GlossaryPage() {
    const terms = [
        { term: "Autophagy", def: "A cellular cleanup process where the body removes damaged cells and proteins (literally 'self-eating')." },
        { term: "Bioavailability", def: "The proportion of a substance which enters the circulation when introduced into the body and so is able to have an active effect." },
        { term: "Circadian Rhythm", def: "Physical, mental, and behavioral changes that follow a 24-hour cycle. These natural processes respond primarily to light and dark." },
        { term: "Hormesis", def: "A favorable biological response to low exposures to toxins and other stressors." },
        { term: "Ketosis", def: "A metabolic state characterized by elevated levels of ketone bodies in the blood or urine." },
        { term: "Mitochondria", def: "Membrane-bound cell organelles that generate most of the chemical energy needed to power the cell's biochemical reactions." },
        { term: "Nootropic", def: "Substances that may improve cognitive function, particularly executive functions, memory, creativity, or motivation." },
        { term: "Zeitgeber", def: "External cues that synchronize biological rhythms to the earth's 24-hour light/dark cycle (e.g., light, temperature, food)." },
    ];

    return (
        <ContentOverlay
            title="Glossary"
            subtitle="TERMINOLOGY_DATABASE"
        >
            <div className="max-w-4xl grid gap-6">
                {terms.map((item) => (
                    <div key={item.term} className="border-b border-surface-border pb-4 last:border-0 hover:bg-surface/30 p-4 transition-colors">
                        <h3 className="text-xl font-mono text-neon-green mb-1">{item.term}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.def}</p>
                    </div>
                ))}
            </div>
        </ContentOverlay>
    );
}
