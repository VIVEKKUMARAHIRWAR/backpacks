import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ctaData } from "@/data/landingPageData";

const CTASection = () => {
    return (
        <section className="section bg-foreground text-background">
            <div className="container-academic text-center">
                <h2 className="text-background mb-4">
                    {ctaData.heading}
                </h2>
                <p className="text-background/70 text-lg mb-8 max-w-2xl mx-auto">
                    {ctaData.subheading}
                </p>
                <Button asChild size="lg" variant="secondary">
                    <Link to={ctaData.button.href}>
                        {ctaData.button.text}
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </section>
    );
};

export default CTASection;
