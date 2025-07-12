import { Scale, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    {
      icon: Phone,
      label: "Telefone",
      value: "(11) 99999-9999",
      href: "tel:+5511999999999"
    },
    {
      icon: Mail,
      label: "Email",
      value: "contato@vagnerrocha.adv.br",
      href: "mailto:contato@vagnerrocha.adv.br"
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "São Paulo - SP",
      href: "#"
    },
    {
      icon: Clock,
      label: "Horário",
      value: "Segunda a Sexta: 8h às 18h",
      href: "#"
    }
  ];

  const quickLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Quem Somos", href: "#quem-somos" },
    { label: "Áreas de Atuação", href: "#areas-atuacao" },
    { label: "Blog", href: "#blog" },
    { label: "Política de Privacidade", href: "#" },
    { label: "Termos de Uso", href: "#" }
  ];

  const practiceAreas = [
    "Rescisão Indireta",
    "Desvio de Função", 
    "Assédio Moral",
    "Estabilidade de Gestante",
    "Acidente de Trabalho",
    "Danos Morais",
    "Horas Extras",
    "Verbas Rescisórias"
  ];

  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-gold rounded-lg">
                <Scale className="h-6 w-6 text-gold-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Vagner Rocha
                </h3>
                <p className="text-sm text-muted-foreground">Advogados</p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Especialistas em Direito do Trabalho, defendendo os direitos dos trabalhadores 
              injustiçados em todo o Brasil com atendimento 100% online.
            </p>

            {/* CTA Button */}
            <button className="inline-flex items-center gap-2 bg-gradient-gold text-gold-foreground px-6 py-3 rounded-lg font-semibold hover:shadow-gold transition-all duration-300">
              <MessageCircle className="h-4 w-4" />
              Fale Conosco
            </button>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">Contato</h4>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-start gap-3 text-muted-foreground hover:text-gold transition-colors duration-300 group"
                >
                  <item.icon className="h-5 w-5 mt-0.5 flex-shrink-0 group-hover:text-gold" />
                  <div>
                    <div className="text-sm font-medium text-foreground">{item.label}</div>
                    <div className="text-sm">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">Especialidades</h4>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index}>
                  <a
                    href="#areas-atuacao"
                    className="text-muted-foreground hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © {currentYear} Vagner Rocha Advogados. Todos os direitos reservados.
            </div>
            
            <div className="text-sm text-muted-foreground">
              <span className="mr-4">OAB/SP 123.456</span>
              <span>CNPJ: 12.345.678/0001-90</span>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong>Aviso Legal:</strong> As informações contidas neste site têm caráter meramente informativo 
              e não substituem a consulta a um advogado. Cada caso deve ser analisado individualmente. 
              O escritório atua em todo território nacional através de correspondentes jurídicos devidamente habilitados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;