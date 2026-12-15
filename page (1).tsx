import { Metadata } from 'next';
import { Header } from '@/components/ui';
import { Footer } from '@/components/ui';
import { HeroScene } from '@/components/three/HeroScene';
import { ServiceCard } from '@/components/ui';
import { StaggerContainer, ScrollReveal, Counter } from '@/components/animations';
import { WhatsAppButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fernanda Lava Jato | Lava Jato em Recife - Qualidade e Confiança',
  description: 'Fernanda Lava Jato - Serviços de lavagem automotiva em Recife. Lavagem completa, polimento, higienização interna e muito mais. Agende seu horário!',
  keywords: ['lava jato', 'lavagem automotiva', 'Recife', 'polimento', 'higienização', 'detailing', 'carro'],
  openGraph: {
    title: 'Fernanda Lava Jato | Lava Jato em Recife',
    description: 'Serviços de lavagem automotiva em Recife. Qualidade, confiança e atendimento especializado.',
    type: 'website',
    locale: 'pt_BR',
  },
};

const services = [
  {
    title: 'Lavagem Completa',
    description: 'Lavagem externa e interna completa com produtos premium, cera de proteção e acabamento impecável.',
    icon: '🚗',
    features: ['Lavagem externa com shampoo neutro', 'Limpeza de rodas e pneus', 'Aspiração interna completa', 'Limpeza de painel e consoles', 'Aplicação de cera protetora', 'Secagem com microfibra'],
    price: 'R$ 89,90',
    duration: '~45 min',
  },
  {
    title: 'Polimento Técnico',
    description: 'Remoção de riscos, hologramas e oxidação. Recupera o brilho original da pintura com técnicas profissionais.',
    icon: '✨',
    features: ['Análise da pintura', 'Descontaminação química', 'Polimento em 3 etapas', 'Remoção de riscos leves', 'Eliminação de hologramas', 'Proteção cerâmica opcional'],
    price: 'R$ 350,00',
    duration: '~4h',
    popular: true,
  },
  {
    title: 'Higienização Interna',
    description: 'Limpeza profunda e sanitização de todo interior do veículo, eliminando ácaros, fungos e odores.',
    icon: '🧽',
    features: ['Aspiração profunda', 'Limpeza de bancos (tecido/couro)', 'Higienização de tapetes', 'Limpeza de teto e colunas', 'Sanitização com ozônio', 'Hidratação de couro'],
    price: 'R$ 180,00',
    duration: '~2h',
  },
  {
    title: 'Cristalização/Vitrificação',
    description: 'Proteção de longa duração para a pintura. Hidrorrepelência, brilho intenso e facilidade de limpeza.',
    icon: '🛡️',
    features: ['Preparação da superfície', 'Aplicação de coating cerâmico', 'Cura em estufa', 'Garantia de até 2 anos', 'Hidrorrepelência extrema', 'Proteção UV'],
    price: 'R$ 600,00',
    duration: '~6h',
  },
];

const stats = [
  { value: 15, suffix: '+', label: 'Anos de Experiência' },
  { value: 50, suffix: 'k+', label: 'Veículos Atendidos' },
  { value: 98, suffix: '%', label: 'Clientes Satisfeitos' },
  { value: 12, suffix: '+', label: 'Serviços Disponíveis' },
];

const aboutFeatures = [
  {
    icon: '🏆',
    title: 'Experiência Comprovada',
    description: 'Mais de 15 anos no mercado, atendendo Recife com excelência e dedicação.',
  },
  {
    icon: '🛡️',
    title: 'Produtos Premium',
    description: 'Utilizamos apenas produtos de marcas renomadas, homologados e seguros para seu veículo.',
  },
  {
    icon: '👨‍🔧',
    title: 'Equipe Especializada',
    description: 'Profissionais treinados e certificados, apaixonados por carros e detalhes.',
  },
  {
    icon: '⏰',
    title: 'Agendamento Flexível',
    description: 'Horários estendidos e agendamento via WhatsApp para sua comodidade.',
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center" aria-labelledby="hero-title">
          <HeroScene />
          <div className="relative z-20 w-full px-4 py-32">
            <div className="mx-auto max-w-7xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <span className="inline-block px-4 py-2 rounded-full bg-primary-600/10 text-primary-600 text-sm font-medium mb-6 border border-primary-500/20">
                  🏆 Melhor Lava Jato de Recife 2024
                </span>
              </motion.div>

              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6 text-balance"
              >
                Seu Carro
                <br />
                <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                  Impecável
                </span>
                <br />
                Como Novo
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
              >
                Lavagem, polimento, higienização e proteção para seu veículo.
                <br />
                Qualidade, confiança e atendimento especializado há mais de 15 anos.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <WhatsAppButton size="lg" className="w-full sm:w-auto">
                  Agendar no WhatsApp
                </WhatsAppButton>
                <Link
                  href="#servicos"
                  className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-primary-600 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300"
                >
                  Ver Serviços
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900" aria-label="Estatísticas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <ScrollReveal key={stat.label} delay={index * 0.1} className="text-center">
                  <div className="mb-2">
                    <Counter
                      end={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                      delay={0.5}
                      className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
                    />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="py-24 bg-white dark:bg-gray-950" aria-labelledby="servicos-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 text-sm font-medium mb-4">
                Nossos Serviços
              </span>
              <h2 id="servicos-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Cuidamos do Seu Veículo
                <br />
                <span className="text-primary-600 dark:text-primary-400">Com Excelência</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Serviços completos de estética automotiva com produtos premium e equipe especializada.
              </p>
            </motion.div>

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  {...service}
                  delay={index * 0.1}
                  onCtaClick={() => {
                    const message = encodeURIComponent(`Olá! Gostaria de agendar: ${service.title}`);
                    window.open(`https://wa.me/5581999999999?text=${message}`, '_blank');
                  }}
                />
              ))}
            </StaggerContainer>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mt-12"
            >
              <WhatsAppButton size="lg">
                Agendar Qualquer Serviço no WhatsApp
              </WhatsAppButton>
            </motion.div>
          </div>
        </section>

        {/* About/Features Section */}
        <section id="sobre" className="py-24 bg-gray-50 dark:bg-gray-900" aria-labelledby="sobre-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 text-sm font-medium mb-4">
                Por Que Nos Escolher
              </span>
              <h2 id="sobre-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                A Fernanda Lava Jato
                <br />
                <span className="text-primary-600 dark:text-primary-400">Diferença</span>
              </h2>
            </motion.div>

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutFeatures.map((feature, index) => (
                <ScrollReveal key={feature.title} delay={index * 0.1} className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-500/50 transition-colors">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-3xl"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contato" className="py-24 relative overflow-hidden" aria-labelledby="cta-title">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800 to-accent-900/90" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center"
            >
              <h2 id="cta-title" className="text-4xl md:text-5xl font-bold text-white mb-6">
                Pronto para Deixar Seu Carro
                <br />
                <span className="bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                  Impecável?
                </span>
              </h2>
              <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                Agende agora pelo WhatsApp. Rápido, fácil e sem compromisso.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <WhatsAppButton size="lg" className="w-full sm:w-auto bg-white text-primary-700 hover:bg-gray-100 shadow-xl shadow-white/20">
                  Agendar Agora no WhatsApp
                </WhatsAppButton>
                <a
                  href="tel:+5581999999999"
                  className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-xl transition-all duration-300"
                >
                  Ligar: (81) 99999-9999
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}