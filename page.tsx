import { Metadata } from 'next';
import { Header } from '@/components/ui';
import { Footer } from '@/components/ui';
import { ScrollReveal, StaggerContainer } from '@/components/animations';
import { WhatsAppButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contato | Fernanda Lava Jato - Agende seu Serviço em Recife',
  description: 'Entre em contato com a Fernanda Lava Jato. Agende sua lavagem, polimento ou higienização pelo WhatsApp, telefone ou formulário. Atendimento em Recife - PE.',
  keywords: ['contato lava jato', 'agendar lavagem', 'whatsapp lava jato', 'Recife', 'telefone'],
  openGraph: {
    title: 'Contato | Fernanda Lava Jato',
    description: 'Agende seu serviço automotivo em Recife. WhatsApp, telefone e formulário.',
    type: 'website',
    locale: 'pt_BR',
  },
};

const contactInfo = [
  {
    icon: '📱',
    title: 'WhatsApp',
    description: 'Atendimento rápido e direto',
    value: '(81) 99999-9999',
    href: 'https://wa.me/5581999999999?text=Olá! Gostaria de agendar um serviço na Fernanda Lava Jato.',
    action: 'Chamar no WhatsApp',
  },
  {
    icon: '📞',
    title: 'Telefone',
    description: 'Ligação direta para agendamentos',
    value: '(81) 99999-9999',
    href: 'tel:+5581999999999',
    action: 'Ligar Agora',
  },
  {
    icon: '📧',
    title: 'E-mail',
    description: 'Para orçamentos e dúvidas',
    value: 'contato@fernandalavajato.com.br',
    href: 'mailto:contato@fernandalavajato.com.br?subject=Orçamento%20-%20Fernanda%20Lava%20Jato',
    action: 'Enviar E-mail',
  },
  {
    icon: '📍',
    title: 'Endereço',
    description: 'Nossa localização em Recife',
    value: 'Recife - PE',
    href: 'https://maps.google.com/?q=Recife,PE',
    action: 'Ver no Mapa',
  },
];

const faqs = [
  {
    question: 'Quais formas de pagamento aceitam?',
    answer: 'Aceitamos PIX, cartões de débito e crédito (Visa, Mastercard, Elo, Amex), e dinheiro. Parcelamos em até 3x sem juros no cartão.',
  },
  {
    question: 'Preciso agendar com antecedência?',
    answer: 'Recomendamos agendar com 1 dia de antecedência para garantir o melhor horário. Porém, aceitamos veículos sem agendamento conforme disponibilidade da fila.',
  },
  {
    question: 'Quanto tempo demora cada serviço?',
    answer: 'Lavagem Completa: ~45 min | Polimento Técnico: ~4h | Higienização Interna: ~2h | Cristalização: ~6h + cura. O tempo exato depende do estado do veículo.',
  },
  {
    question: 'Vocês buscam e entregam o veículo?',
    answer: 'Sim! Oferecemos serviço de busca e entrega em Recife e região metropolitana (consulte taxa). Agende pelo WhatsApp e combinamos os detalhes.',
  },
  {
    question: 'Têm garantia nos serviços?',
    answer: 'Sim. Lavagem: 7 dias. Polimento: 30 dias. Cristalização/Vitrificação: até 2 anos com manutenção anual. Higienização: 30 dias. Detalhes no termo de serviço.',
  },
  {
    question: 'Atendem motos e caminhões?',
    answer: 'Atendemos motos (valores diferenciados). Para caminhões e veículos utilitários, favor consultar disponibilidade e orçamento via WhatsApp.',
  },
];

export default function ContatoPage() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-b from-primary-900/90 via-primary-800 to-primary-900/90" aria-labelledby="contato-hero-title">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />
          <div className="relative z-10 w-full px-4 py-20 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-1 rounded-full bg-white/10 text-white text-sm font-medium mb-4 border border-white/20 backdrop-blur-sm"
            >
              Fale Conosco
            </motion.span>
            <motion.h1
              id="contato-hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Entre em
              <br />
              <span className="bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Contato
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-primary-100 max-w-2xl mx-auto"
            >
              Agende seu serviço, tire dúvidas ou peça um orçamento.
              <br />
              Resposta rápida via WhatsApp.
            </motion.p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-20 bg-white dark:bg-gray-950" aria-labelledby="contact-methods-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-12"
            >
              <h2 id="contact-methods-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Como Podemos Ajudar?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Escolha a melhor forma de falar com a gente. Respondemos em minutos no WhatsApp.
              </p>
            </motion.div>

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((contact, index) => (
                <ScrollReveal key={contact.title} delay={index * 0.1} className="group">
                  <motion.article
                    whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.25)' }}
                    transition={{ duration: 0.3 }}
                    className="p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-500/50 transition-all duration-300 h-full"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                      className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-3xl shadow-lg shadow-primary-500/30"
                      aria-hidden="true"
                    >
                      {contact.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">{contact.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-center mb-4">{contact.description}</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-6 break-all">{contact.value}</p>
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block w-full px-6 py-3 text-center font-semibold rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors group-hover:scale-[1.02] transition-transform"
                    >
                      {contact.action}
                    </a>
                  </motion.article>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Quick WhatsApp CTA */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900" aria-labelledby="quick-whatsapp-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" aria-hidden="true" />
              <div className="relative z-10">
                <motion.h2
                  id="quick-whatsapp-title"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold text-white mb-4"
                >
                  Prefere WhatsApp?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-primary-100 mb-8 max-w-xl mx-auto text-lg"
                >
                  Clique no botão abaixo, escolha o serviço e a gente agenda na hora. Sem burocracia, direto no seu WhatsApp.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                  <WhatsAppButton size="lg" className="w-full sm:w-auto bg-white text-primary-700 hover:bg-gray-100 shadow-xl shadow-white/20 px-10 py-4">
                    💬 Abrir WhatsApp Agora
                  </WhatsAppButton>
                  <a
                    href="tel:+5581999999999"
                    className="w-full sm:w-auto px-10 py-4 text-lg font-semibold text-white bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-xl transition-all duration-300"
                  >
                    📞 Ligar: (81) 99999-9999
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-white dark:bg-gray-950" aria-labelledby="faq-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <h2 id="faq-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Perguntas Frequentes
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                As dúvidas mais comuns dos nossos clientes. Não achou sua resposta? Chama no WhatsApp!
              </p>
            </motion.div>

            <StaggerContainer staggerDelay={0.08} className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <ScrollReveal key={faq.question} delay={index * 0.05}>
                  <details className="group bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-lg font-semibold text-gray-900 dark:text-white pr-10"
                      >
                        {faq.question}
                      </motion.h3>
                      <motion.svg
                        className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0 transition-transform duration-300 group-open:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </summary>
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  </details>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Hours & Location */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900" aria-labelledby="hours-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
              >
                <h2 id="hours-title" className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Horário de Funcionamento
                </h2>
                <dl className="space-y-4 text-gray-700 dark:text-gray-300">
                  <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                    <dt>Segunda a Sexta</dt>
                    <dd className="font-semibold">08:00 - 18:00</dd>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                    <dt>Sábado</dt>
                    <dd className="font-semibold">08:00 - 14:00</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt>Domingo</dt>
                    <dd className="font-semibold text-gray-500">Fechado</dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                  * Horários podem variar em feriados. Confirme via WhatsApp.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Localização
                </h2>
                <address className="text-gray-700 dark:text-gray-300 not-italic space-y-2">
                  <p className="font-medium">Fernanda Lava Jato</p>
                  <p>Recife - Pernambuco</p>
                  <p>Atendemos toda a região metropolitana</p>
                </address>
                <div className="mt-6">
                  <a
                    href="https://maps.google.com/?q=Recife,PE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Ver no Google Maps
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-primary-900" aria-labelledby="final-cta-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2
              id="final-cta-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Vamos Deixar Seu Carro Impecável?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            >
              Agende agora. Atendimento rápido, transparente e com a qualidade que seu veículo merece.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <WhatsAppButton size="lg" className="w-full sm:w-auto bg-white text-primary-700 hover:bg-gray-100 shadow-xl shadow-white/20">
                💬 Agendar no WhatsApp
              </WhatsAppButton>
              <a
                href="tel:+5581999999999"
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-xl transition-all duration-300"
              >
                📞 Ligar Agora
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}