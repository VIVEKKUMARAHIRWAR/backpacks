import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import { impactData } from "@/data/landingPageData";

const ImpactSection = () => {
    return (
        <section className="section">
            <div className="container-academic">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div>
                        <SectionHeader
                            label={impactData.sectionHeader.label}
                            title={impactData.sectionHeader.title}
                        />
                        <div className="space-y-4 prose-academic mt-6">
                            {impactData.description.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mt-8">
                            <Button asChild>
                                <Link to={impactData.primaryCta.href}>
                                    <Users className="mr-2 h-4 w-4" />
                                    {impactData.primaryCta.text}
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link to={impactData.secondaryCta.href}>
                                    {impactData.secondaryCta.text}
                                </Link>
                            </Button>
                        </div>
                    </div>
                    <div className="bg-card border border-border p-8 lg:p-10">
                        <h4 className="font-display text-lg mb-6">We support:</h4>
                        <ul className="space-y-4">
                            {impactData.supportList.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImpactSection;
