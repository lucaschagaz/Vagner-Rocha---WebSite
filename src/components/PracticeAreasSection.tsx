import { 
  UserX, 
  AlertTriangle, 
  Heart, 
  Shield, 
  Briefcase, 
  DollarSign, 
  Clock, 
  FileText, 
  Scale 
} from "lucide-react";

const PracticeAreasSection = () => {
  const areas = [
    {
      icon: UserX,
      title: "Rescisão Indireta",
      description: "Quando o empregador comete falta grave e você tem direito a sair com todas as verbas de demissão sem justa causa."
    },
    {
      icon: AlertTriangle,
      title: "Desvio de Função",
      description: "Exerceu função diferente da contratada? Você tem direito a receber a diferença salarial e adicional de função."
    },
    {
      icon: Heart,
      title: "Assédio Moral",
      description: "Perseguições, humilhações e constrangimentos no trabalho geram direito a indenização por danos morais."
    },
    {
      icon: Shield,
      title: "Estabilidade de Gestante",
      description: "Grávida demitida? Lei garante estabilidade desde a confirmação da gravidez até 5 meses após o parto."
    },
    {
      icon: Briefcase,
      title: "Acidente de Trabalho",
      description: "Acidentes e doenças ocupacionais geram direitos a benefícios e indenizações específicas."
    },
    {
      icon: DollarSign,
      title: "Danos Morais",
      description: "Situações vexatórias, discriminação e violação da dignidade no ambiente de trabalho."
    },
    {
      icon: Clock,
      title: "Horas Extras",
      description: "Trabalho além da jornada legal deve ser compensado com adicional mínimo de 50% sobre a hora normal."
    },
    {
      icon: FileText,
      title: "Verbas Rescisórias",
      description: "Cobrança de valores não pagos na rescisão: aviso prévio, férias, 13º salário, FGTS e multa."
    },
    {
      icon: Scale,
      title: "Demissão Discriminatória",
      description: "Demissões por preconceito de raça, gênero, idade, orientação sexual ou condição de saúde."
    }
  ];

  return (
    <section id="areas-atuacao" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-section font-bold text-secondary-foreground mb-6">
            Áreas de <span className="text-gold">Atuação</span>
          </h2>
          <p className="text-xl text-secondary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Especialistas em Direito do Trabalho, lutamos pelos seus direitos em todas as situações de injustiça laboral.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="bg-card rounded-lg p-6 shadow-elegant hover:shadow-gold transition-all duration-300 hover:transform hover:scale-105 border border-border"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-gold rounded-lg mb-4">
                <area.icon className="h-7 w-7 text-gold-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-card-title font-bold text-card-foreground mb-3">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {area.description}
              </p>

              {/* Learn More Link */}
              <button className="mt-4 text-gold font-medium hover:text-gold-muted transition-colors duration-300 text-sm">
                Saiba mais →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-secondary-foreground/80 mb-6">
            Não encontrou sua situação? <strong className="text-secondary-foreground">Fale conosco!</strong>
          </p>
          <button className="inline-flex items-center gap-2 bg-gradient-gold text-gold-foreground px-8 py-4 rounded-lg font-semibold hover:shadow-gold transition-all duration-300">
            Consulte um especialista agora
          </button>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreasSection;