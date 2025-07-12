import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const ImpactSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Impact Quote */}
          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
            "Já vi muito trabalhador sendo{" "}
            <span className="text-gold">passado pra trás</span>.{" "}
            <br className="hidden md:block" />
            Agora, é a nossa vez de{" "}
            <span className="text-gold">lutar pelos seus direitos</span>."
          </blockquote>

          {/* Attribution */}
          <p className="text-xl text-muted-foreground mb-8 italic">
            - Vagner Rocha, Advogado Trabalhista
          </p>

          {/* CTA Button */}
          <Button 
            variant="gold" 
            size="lg" 
            className="text-lg px-8 py-4 h-auto shadow-gold"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Fale com um especialista
          </Button>

          {/* Decorative Elements */}
          <div className="mt-16 flex justify-center">
            <div className="w-24 h-1 bg-gradient-gold rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;