import Link from 'next/link';
import { motion } from 'framer-motion';
import { WhatsAppButton } from './Button';

const footerLinks = {
  servicos: [
    { href: '/servicos', label: 'Lavagem Completa' },
    { href: '/servicos', label: 'Polimento Técnico' },
    { href: '/servicos', label: 'Higienização Interna' },
    { href: '/servicos', label: 'Cristalização' },
    { href: '/servicos', label: 'Vitrificação' },
  ],
  empresa: [
    { href: '#sobre', label: 'Sobre Nós' },
    { href: '#contato', label: 'Contato' },
    { href: '/privacidade', label: 'Política de Privacidade' },
    { href: '/termos', label: 'Termos de Uso' },
  ],
  contato: [
    { href: 'tel:+5581999999999', label: '(81) 99999-9999' },
    { href: 'mailto:contato@fernandalavajato.com.br', label: 'contato@fernandalavajato.com.br' },
    { href: 'https://maps.google.com/?q=Recife,PE', label: 'Recife - PE' },
  ],
};

const socialLinks = [
  { href: 'https://instagram.com', label: 'Instagram', icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )},
  { href: 'https://facebook.com', label: 'Facebook', icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )},
  { href: 'https://wa.me/5581999999999', label: 'WhatsApp', icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.76.372-1.663.584-2.733.532-1.595-.074-2.958-.827-3.805-2.127-1.467-2.25-1.576-4.803-.413-6.232 1.074-1.301 2.537-2.006 4.064-2.102 2.523-.16 4.703 1.41 5.698 3.305.994 1.896.88 3.868.652 5.124-.23 1.315-.725 2.348-1.569 3.02-.604.47-1.31.57-2.093.373" />
    </svg>
  )},
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white mb-6" aria-label="Fernanda Lava Jato - Início">
              <svg className="h-8 w-8 text-primary-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.79 7.46c-.11-.31-.35-.58-.67-.75l-1.69-1.01c-.32-.19-.69-.21-.99-.06-.62.32-1.02.94-1.02 1.64 0 .53.24 1.01.62 1.32l1.34 1.99c.17.25.19.58.06.84l-1.29 2.62c-.1.22.02.46.24.57.39.2.82.14 1.11-.13l1.6-1.52c.6-.57 1.48-.58 2.04-.01.31.31.43.73.33 1.11l-.87 3.24c-.06.22.1.44.3.54.37.18.77.07 1.01-.25l1.55-2.07c.39-.53.25-1.29-.31-1.69-1.21-.87-2.22-2.08-2.9-3.52zM11.93 15.87c-.69.53-1.63.54-2.2-.02l-1.61-1.52c-.54-.5-.8-.1-.8-.68 0-.25.1-.49.27-.66l1.43-2.04c-.46-.26-.86-.59-1.18-.96-.22-.25-.26-.61-.1-.89l1.29-2.62c.1-.21-.04-.47-.29-.63-.5-.32-1.07-.24-1.43.18l-1.34 1.99c-.27.41-.83.58-1.27.39-.3-.14-.55-.41-.66-.74l-1.69-1.01c-.31-.19-.62-.07-.8.27-.3.57-.32 1.23-.06 1.79l1.75 2.23c.18.24.37.5.54.78l1.34 1.99c.44.65 1.24.81 1.76.36.21-.18.37-.41.47-.66l.85-2.1c.2-.5.06-1.02-.36-1.36-.56-.45-1.22-.69-1.88-.69-.4 0-.78.1-1.12.29l-1.55 2.07c-.23.3-.05.69.4 1.04 1.58 1.23 2.84 2.72 3.7 4.46l.77 2.12c.11.3.38.5.68.44.25-.05.47-.23.55-.48l.74-2.07c.4-.31.75-.64 1.08-.97.05-.05.1-.1.15-.15l1.74-1.55c.35-.3.48-.75.29-1.11l-2.36-4.41c-.09-.18-.28-.32-.48-.36l-1.43 1.07c-.74.55-1.43 1.2-2.02 1.92l-1.03 1.65c-.52.84-1.27 1.37-2.11 1.64" />
              </svg>
              <span>Fernanda Lava Jato</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-xs">
              Há mais de 15 anos cuidando do seu veículo com qualidade, confiança e atendimento especializado em Recife.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Serviços */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            aria-label="Serviços"
          >
            <h3 className="text-white font-semibold mb-4">Serviços</h3>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Empresa */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            aria-label="Empresa"
          >
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contato & WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3 mb-6">
              {footerLinks.contato.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <WhatsAppButton fullWidth className="mt-4">
              Falar no WhatsApp
            </WhatsAppButton>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-gray-500 text-sm"
          >
            © {currentYear} Fernanda Lava Jato. Todos os direitos reservados.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}