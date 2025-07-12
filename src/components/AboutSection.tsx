import lawTeam from "@/assets/law-team.jpg";
import { Users, Calendar, Globe, Award } from "lucide-react";

const AboutSection = () => {
  const stats = [
    {
      icon: Calendar,
      value: "2011",
      label: "Fundado em"
    },
    {
      icon: Users,
      value: "1000+",
      label: "Clientes atendidos"
    },
    {
      icon: Globe,
      value: "100%",
      label: "Atendimento online"
    },
    {
      icon: Award,
      value: "95%",
      label: "Taxa de sucesso"
    }
  ];

  return (
    <section id="quem-somos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src={lawTeam}
              alt="Equipe Vagner Rocha Advogados"
              className="rounded-lg shadow-elegant w-full"
            />
            <div className="absolute inset-0 bg-gradient-dark opacity-20 rounded-lg"></div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-section font-bold text-foreground mb-6">
              Quem <span className="text-gold">Somos</span>
            </h2>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Fundado em <strong className="text-gold">2011</strong>, o escritório Vagner Rocha Advogados 
                nasceu com um propósito claro: defender os direitos dos trabalhadores que foram 
                injustiçados por seus empregadores.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Com mais de <strong className="text-gold">13 anos de experiência</strong> exclusiva em 
                Direito do Trabalho, nossa equipe conhece profundamente as estratégias utilizadas 
                pelas empresas e está preparada para enfrentá-las.
              </p>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Atuamos <strong className="text-gold">100% online</strong> em todo o Brasil, oferecendo 
                atendimento ágil, transparente e focado em resultados. Nosso compromisso é simples: 
                <strong className="text-foreground"> fazer justiça acontecer</strong>.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-gold rounded-lg mb-3">
                    <stat.icon className="h-6 w-6 text-gold-foreground" />
                  </div>
                  <div className="text-xl font-bold text-gold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;