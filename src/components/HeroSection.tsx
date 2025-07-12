import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
import justiceStatue from "@/assets/justice-statue-hero.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={justiceStatue}
          alt="Estátua da Justiça"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-hero font-bold text-foreground mb-6 leading-tight">
            Seu patrão tem advogado.{" "}
            <span className="text-gold">E agora, você também tem!</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Defendemos os direitos do trabalhador injustiçado. 
            <span className="text-foreground font-semibold"> Atendimento 100% online</span> para todo o Brasil.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="gold" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto min-w-[280px]"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Fale com um especialista
            </Button>
            <Button 
              variant="gold-outline" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto min-w-[280px]"
            >
              <Phone className="mr-2 h-5 w-5" />
              Ligue agora: (11) 99999-9999
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-gold mb-2">13+</div>
              <div className="text-sm text-muted-foreground">Anos de experiência</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gold mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Casos ganhos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gold mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Online</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gold rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;