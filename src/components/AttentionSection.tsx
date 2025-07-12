import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import lawOfficeDark from "@/assets/law-office-dark.jpg";

const AttentionSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={lawOfficeDark}
          alt="Escritório de advocacia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Message */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
            Sua causa merece{" "}
            <span className="text-gold">atenção de verdade</span>.
          </h2>

          {/* Supporting Text */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
            Não deixe seus direitos serem ignorados. Nossa equipe está pronta para 
            analisar seu caso e lutar pela justiça que você merece.
          </p>

          {/* CTA Button */}
          <Button 
            variant="gold" 
            size="lg" 
            className="text-lg px-10 py-4 h-auto shadow-gold transform hover:scale-105 transition-all duration-300"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Fale com um especialista
          </Button>

          {/* Urgency Message */}
          <div className="mt-8 p-4 bg-card/80 rounded-lg border border-gold/30 backdrop-blur-sm">
            <p className="text-sm text-muted-foreground">
              <strong className="text-gold">⚠️ Atenção:</strong> Muitos direitos trabalhistas têm prazo para serem cobrados. 
              Não perca tempo - consulte um advogado hoje mesmo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttentionSection;