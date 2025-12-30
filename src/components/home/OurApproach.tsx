import SectionHeader from "@/components/ui/SectionHeader";
import { approachData } from "@/data/landingPageData";

const OurApproach = () => {
    return (
        <section className="section">
            <div className="container-academic">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div>
                        <SectionHeader
                            label={approachData.sectionHeader.label}
                            title={approachData.sectionHeader.title}
                        />
                    </div>
                    <div className="space-y-6 prose-academic">
                        {approachData.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurApproach;
