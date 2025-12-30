import SectionHeader from "@/components/ui/SectionHeader";
import OfferingCard from "@/components/ui/OfferingCard";
import { offeringsData } from "@/data/landingPageData";

const Offerings = () => {
    return (
        <section className="section bg-secondary">
            <div className="container-academic">
                <SectionHeader
                    label={offeringsData.sectionHeader.label}
                    title={offeringsData.sectionHeader.title}
                    description={offeringsData.sectionHeader.description}
                    centered
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {offeringsData.cards.map((card, index) => (
                        <OfferingCard
                            key={index}
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                            href={card.href}
                            features={card.features}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offerings;
