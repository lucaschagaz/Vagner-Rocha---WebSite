import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Ex-funcionária de empresa de tecnologia",
      content: "Fui demitida grávida e não sabia que tinha direitos. O Dr. Vagner me explicou tudo com clareza e conseguiu minha reintegração. Profissionalismo e agilidade que impressionam!",
      rating: 5,
      case: "Estabilidade de gestante"
    },
    {
      name: "João Santos",
      role: "Operador de máquinas",
      content: "Trabalhei 8 anos fazendo função de supervisor sem receber por isso. Em 6 meses conseguiram toda a diferença salarial que eu tinha direito. Recomendo de olhos fechados!",
      rating: 5,
      case: "Desvio de função"
    },
    {
      name: "Ana Oliveira",
      role: "Auxiliar administrativa",
      content: "Sofria assédio moral diário do meu chefe. Pensei que não tinha saída, mas eles me ajudaram a buscar meus direitos. Atendimento humanizado e resultado excelente.",
      rating: 5,
      case: "Assédio moral"
    },
    {
      name: "Carlos Ferreira",
      role: "Vendedor",
      content: "Empresa não pagou minhas verbas rescisórias corretas. O atendimento foi 100% online, muito prático. Em pouco tempo conseguiram tudo que eu tinha direito e mais uma indenização.",
      rating: 5,
      case: "Verbas rescisórias"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-section font-bold text-foreground mb-6">
            O que nossos <span className="text-gold">clientes dizem</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Confiança, agilidade e clareza no atendimento. Veja o que quem já conquistou seus direitos tem a dizer.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-card rounded-lg p-6 shadow-elegant border border-border hover:shadow-gold transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0">
                  <Quote className="h-8 w-8 text-gold" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 ml-auto">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
              </div>

              {/* Content */}
              <blockquote className="text-card-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author Info */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <cite className="text-card-foreground font-semibold not-italic">
                      {testimonial.name}
                    </cite>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-gold text-sm font-medium">
                      {testimonial.case}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gold mb-2">4.9/5</div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">Avaliação média</div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gold mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Taxa de sucesso<br />nos casos</div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gold mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Clientes<br />satisfeitos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;