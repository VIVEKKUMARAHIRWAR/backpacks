import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroData } from "@/data/landingPageData";

const Hero = () => {
    return (
        <section className="section-lg border-b border-border">
            <div className="container-academic">
                <div className="max-w-3xl">
                    <p className="text-sm font-medium text-primary uppercase tracking-widest mb-6">
                        {heroData.subtext}
                    </p>
                    <h1 className="mb-6">
                        {heroData.heading}
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                        {heroData.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button asChild size="lg">
                            <Link to={heroData.primaryCta.href}>
                                {heroData.primaryCta.text}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link to={heroData.secondaryCta.href}>
                                {heroData.secondaryCta.text}
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
