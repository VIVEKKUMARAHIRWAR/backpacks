import SectionHeader from "@/components/ui/SectionHeader";
import { problemData } from "@/data/landingPageData";

const ProblemStatement = () => {
    return (
        <section className="section bg-secondary">
            <div className="container-academic">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div>
                        <SectionHeader
                            label={problemData.sectionHeader.label}
                            title={problemData.sectionHeader.title}
                        />
                    </div>
                    <div className="space-y-6 prose-academic">
                        {problemData.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                        <p className="font-medium text-foreground">
                            {problemData.closing}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemStatement;
