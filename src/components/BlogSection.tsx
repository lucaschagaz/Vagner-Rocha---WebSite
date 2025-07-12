import { Calendar, ArrowRight, Clock } from "lucide-react";

const BlogSection = () => {
  const articles = [
    {
      title: "Grávida e demitida: seus direitos garantidos por lei",
      excerpt: "Entenda a estabilidade da gestante e como proceder quando seus direitos são violados. Guia completo com passo a passo.",
      date: "15 de Janeiro, 2024",
      readTime: "5 min",
      category: "Estabilidade",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&crop=faces"
    },
    {
      title: "Verbas rescisórias: o que você tem direito a receber",
      excerpt: "Lista completa de todos os valores que devem ser pagos na demissão. Não deixe dinheiro para trás por falta de conhecimento.",
      date: "08 de Janeiro, 2024",
      readTime: "7 min",
      category: "Rescisão",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&crop=faces"
    },
    {
      title: "Estabilidade no emprego: quando você não pode ser demitido",
      excerpt: "Conheça as situações que garantem estabilidade no trabalho e como se proteger de demissões arbitrárias.",
      date: "02 de Janeiro, 2024",
      readTime: "6 min",
      category: "Direitos",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&crop=faces"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-section font-bold text-secondary-foreground mb-6">
            Blog <span className="text-gold">Jurídico</span>
          </h2>
          <p className="text-xl text-secondary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Mantenha-se informado sobre seus direitos trabalhistas com nossos artigos especializados.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {articles.map((article, index) => (
            <article 
              key={index} 
              className="bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-gold transition-all duration-300 hover:transform hover:scale-105 border border-border"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-gold text-gold-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readTime}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-card-title font-bold text-card-foreground mb-3 line-clamp-2 hover:text-gold transition-colors duration-300">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Read More */}
                <button className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-muted transition-colors duration-300 group">
                  Ler artigo completo
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-gradient-gold text-gold-foreground px-8 py-4 rounded-lg font-semibold hover:shadow-gold transition-all duration-300">
            Ver todos os artigos
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 max-w-2xl mx-auto text-center bg-card rounded-lg p-8 border border-border">
          <h3 className="text-2xl font-bold text-card-foreground mb-4">
            Receba dicas jurídicas por email
          </h3>
          <p className="text-muted-foreground mb-6">
            Cadastre-se e receba semanalmente artigos sobre direitos trabalhistas direto no seu email.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Seu melhor email"
              className="flex-1 px-4 py-3 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button className="bg-gradient-gold text-gold-foreground px-6 py-3 rounded-lg font-semibold hover:shadow-gold transition-all duration-300 whitespace-nowrap">
              Cadastrar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;