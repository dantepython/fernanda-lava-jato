import { Metadata } from 'next';
import { Header } from '@/components/ui';
import { Footer } from '@/components/ui';
import { ServiceCard } from '@/components/ui';
import { ScrollReveal, StaggerContainer } from '@/components/animations';
import { WhatsAppButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Serviços | Fernanda Lava Jato - Lavagem, Polimento e Higienização em Recife',
  description: 'Conheça todos os serviços da Fernanda Lava Jato: lavagem completa, polimento técnico, higienização interna, cristalização e vitrificação. Agende pelo WhatsApp!',
  keywords: ['lava jato serviços', 'lavagem automotiva', 'polimento', 'higienização', 'cristalização', 'vitrificação', 'Recife'],
  openGraph: {
    title: 'Serviços | Fernanda Lava Jato',
    description: 'Serviços completos de estética automotiva em Recife.',
    type: 'website',
    locale: 'pt_BR',
  },
};

const services = [
  {
    title: 'Lavagem Completa',
    description: 'Lavagem externa e interna completa com produtos premium, cera de proteção e acabamento impecável.',
    icon: '🚗',
    features: [
      'Lavagem externa com shampoo neutro ph balanceado',
      'Limpeza profunda de rodas e pneus',
      'Aspiração interna completa (bancos, tapetes, porta-malas)',
      'Limpeza de painel, console e portas',
      'Limpeza de vidros internos e externos',
      'Aplicação de cera protetora de alta durabilidade',
      'Secagem com microfibra premium sem riscos',
      'Finalizador de plásticos e borrachas',
    ],
    price: 'R$ 89,90',
    duration: '~45 min',
    details: [
      'Ideal para manutenção semanal/quinzenal',
      'Remove sujeira superficial e poeira',
      'Protege a pintura por até 30 dias',
      'Não remove riscos ou marcas profundas',
    ],
  },
  {
    title: 'Polimento Técnico',
    description: 'Remoção de riscos, hologramas, oxidação e marcas de boina. Recupera o brilho original da pintura.',
    icon: '✨',
    features: [
      'Análise detalhada da pintura com lâmpada de inspeção',
      'Descontaminação química (clay bar + iron remover)',
      'Polimento em 3 etapas: corte, refino, lustro',
      'Remoção de riscos leves e médios',
      'Eliminação de hologramas e marcas de boina',
      'Remoção de oxidação e manchas de água',
      'Proteção cerâmica opcional (recomendada)',
      'Inspeção final com lâmpada UV',
    ],
    price: 'R$ 350,00',
    duration: '~4h',
    popular: true,
    details: [
      'Indicado para pinturas com riscos visíveis',
      'Remove até 90% dos defeitos de pintura',
      'Prepara a superfície para coating cerâmico',
      'Requer tempo de cura de 24h',
    ],
  },
  {
    title: 'Higienização Interna Completa',
    description: 'Limpeza profunda e sanitização de todo interior, eliminando ácaros, fungos, bactérias e odores.',
    icon: '🧽',
    features: [
      'Aspiração profunda com extratora profissional',
      'Limpeza de bancos (tecido, couro, alcantara)',
      'Higienização de tapetes e carpete',
      'Limpeza de teto, colunas e laterais',
      'Limpeza e hidratação de couro (se aplicável)',
      'Limpeza de painel, console, portas e volante',
      'Sanitização com gerador de ozônio (30 min)',
      'Aplicação de protetor UV em plásticos',
      'Eliminação de odores (cigarro, mofo, pets)',
    ],
    price: 'R$ 180,00',
    duration: '~2h',
    details: [
      'Essencial para saúde (elimina ácaros e fungos)',
      'Remove manchas difíceis de bebidas/comida',
      'Ozônio elimina 99,9% de bactérias e vírus',
      'Recomendado a cada 6 meses',
    ],
  },
  {
    title: 'Cristalização / Vitrificação',
    description: 'Proteção cerâmica de longa duração. Hidrorrepelência extrema, brilho intenso e facilidade de limpeza.',
    icon: '🛡️',
    features: [
      'Polimento técnico completo incluso (etapas 1-3)',
      'Descontaminação total da superfície',
      'Aplicação de coating cerâmico profissional (SiO2 9H+)',
      'Cura em estufa controlada (60°C / 2h)',
      'Segunda camada de coating para máxima durabilidade',
      'Garantia de até 2 anos com manutenção anual',
      'Hidrorrepelência extrema (ângulo de contato >110°)',
      'Proteção UV, química e contra fezes de pássaros',
      'Kit manutenção incluso (shampoo + quick detailer)',
    ],
    price: 'R$ 600,00',
    duration: '~6h + cura',
    details: [
      'Melhor custo-benefício para proteção longa',
      'Facilita lavagens futuras (sujeira não gruda)',
      'Mantém brilho de showroom por anos',
      'Requer lavagem apenas com shampoo neutro',
    ],
  },
  {
    title: 'Proteção de Vidros',
    description: 'Tratamento hidrorrepelente para para-brisa e vidros. Melhora visibilidade na chuva e facilita limpeza.',
    icon: '🌧️',
    features: [
      'Limpeza profunda e descontaminação dos vidros',
      'Aplicação de coating hidrorrepelente profissional',
      'Cura rápida (30 min)',
      'Durabilidade de até 12 meses',
      'Melhora visibilidade em dias de chuva',
      'Reduz uso do limpador de para-brisa',
      'Facilita remoção de insetos e sujeira',
    ],
    price: 'R$ 120,00',
    duration: '~45 min',
    details: [
      'Indicado para quem pega estrada frequentemente',
      'Funciona em todos os vidros do veículo',
      'Não interfere com película/solar',
    ],
  },
  {
    title: 'Higienização de Ar Condicionado',
    description: 'Limpeza e sanitização do sistema de ar condicionado. Elimina fungos, bactérias e mau cheiro.',
    icon: '🌬️',
    features: [
      'Limpeza do evaporador com produto específico',
      'Sanitização do duto de ventilação',
      'Troca do filtro de cabine (incluído)',
      'Aplicação de bactericida/fungicida',
      'Teste de vazamento do sistema',
      'Recarga de gás se necessário (à parte)',
      'Eliminação de odores do ar condicionado',
    ],
    price: 'R$ 150,00',
    duration: '~1h',
    details: [
      'Essencial para saúde respiratória',
      'Resolve cheiro de mofo no ar condicionado',
      'Recomendado anualmente ou a cada 15k km',
      'Melhora eficiência do resfriamento',
    ],
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Agendamento',
    description: 'Entre em contato pelo WhatsApp e escolha o melhor horário. Atendemos de segunda a sábado.',
  },
  {
    number: '02',
    title: 'Recepção',
    description: 'Fazemos checklist do veículo e alinhamos expectativas. Seu carro entra na fila de execução.',
  },
  {
    number: '03',
    title: 'Execução',
    description: 'Nossa equipe especializada executa o serviço com produtos premium e técnicas profissionais.',
  },
  {
    number: '04',
    title: 'Inspeção',
    description: 'Verificação de qualidade com lâmpada de inspeção. Ajustes finos se necessários.',
  },
  {
    number: '05',
    title: 'Entrega',
    description: 'Veículo entregue limpo, protegido e perfumado. Orientações de manutenção inclusas.',
  },
];

export default function ServicosPage() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-primary-900/90 via-primary-800 to-primary-900/90" aria-labelledby="servicos-hero-title">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />
          <div className="relative z-10 w-full px-4 py-20 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-1 rounded-full bg-white/10 text-white text-sm font-medium mb-4 border border-white/20 backdrop-blur-sm"
            >
              Nossos Serviços
            </motion.span>
            <motion.h1
              id="servicos-hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Serviços de
              <br />
              <span className="bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Estética Automotiva
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-primary-100 max-w-2xl mx-auto"
            >
              Do básico ao premium: lavagem, polimento, higienização e proteção cerâmica.
              <br />
              Qualidade que seu veículo merece, com atendimento que você confia.
            </motion.p>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-white dark:bg-gray-950" aria-labelledby="process-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <h2 id="process-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Como Funciona
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Processo simples, transparente e sem surpresas. Do agendamento à entrega.
              </p>
            </motion.div>

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 0.1} className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-primary-500/30"
                  >
                    {step.number}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-center">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="hidden lg:block absolute top-8 left-[50%] w-full h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 -translate-x-1/2"
                      aria-hidden="true"
                    />
                  )}
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900" aria-labelledby="services-grid-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-12"
            >
              <h2 id="services-grid-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Todos os Serviços
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Escolha o serviço ideal para seu veículo. Todos incluem agendamento via WhatsApp.
              </p>
            </motion.div>

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary-900" aria-labelledby="cta-servicos-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2
              id="cta-servicos-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Escolheu Seu Serviço?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            >
              Agende agora pelo WhatsApp. Rápido, fácil e tiramos todas suas dúvidas.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <WhatsAppButton size="lg" className="w-full sm:w-auto bg-white text-primary-700 hover:bg-gray-100 shadow-xl shadow-white/20">
                Agendar no WhatsApp
              </WhatsAppButton>
              <Link
                href="/"
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-xl transition-all duration-300"
              >
                Voltar ao Início
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}