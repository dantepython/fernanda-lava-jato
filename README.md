# Fernanda Lava Jato - Site Oficial

Site moderno para a **Fernanda Lava Jato** em Recife, construído com **Next.js 15**, **React Three Fiber (R3F)**, **Framer Motion**, **GSAP** e **Tailwind CSS**.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **3D Graphics**: React Three Fiber (@react-three/fiber) + Drei (@react-three/drei) + Three.js
- **Animations**: Framer Motion + GSAP (ScrollTrigger)
- **Styling**: Tailwind CSS 3.4+
- **Language**: TypeScript 5.5+
- **Deploy**: Vercel (recomendado)

## 📁 Estrutura do Projeto

```
fernanda-lava-jato/
├── public/
│   ├── icon.svg          # Favicon SVG (32x32)
│   ├── og-image.svg      # Open Graph image (1200x630) - converter para JPG
│   ├── grid.svg          # Pattern de background
│   └── manifest.json     # PWA Manifest
├── src/
│   ├── app/
│   │   ├── globals.css   # Estilos globais + Tailwind
│   │   ├── layout.tsx    # Layout raiz + Metadata SEO
│   │   ├── providers.tsx # Providers (Framer Motion, GSAP, R3F)
│   │   ├── page.tsx      # Home page
│   │   ├── servicos/
│   │   │   └── page.tsx  # Página de serviços
│   │   └── contato/
│   │       └── page.tsx  # Página de contato
│   ├── components/
│   │   ├── three/        # Componentes Three.js/R3F
│   │   │   ├── HeroScene.tsx       # Cena principal do hero
│   │   │   ├── WaterParticles.tsx  # Partículas de água
│   │   │   ├── FoamParticles.tsx   # Partículas de espuma
│   │   │   ├── Bubbles.tsx         # Bolhas de sabão
│   │   │   └── LowPolyCar.tsx      # Carro low-poly animado
│   │   ├── ui/           # Componentes UI reutilizáveis
│   │   │   ├── Button.tsx          # Button + WhatsAppButton
│   │   │   ├── Header.tsx          # Header responsivo
│   │   │   ├── Footer.tsx          # Footer com links
│   │   │   └── ServiceCard.tsx     # Card de serviço
│   │   └── animations/   # Animações scroll
│   │       ├── ScrollReveal.tsx    # Framer Motion scroll
│   │       └── GSAPScrollEffects.tsx # GSAP ScrollTrigger
│   └── lib/              # Utilities (futuro)
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── next-env.d.ts
```

## 🎨 Funcionalidades

### Hero 3D Interativo
- **WaterParticles**: 3000 partículas simulando jatos de água
- **FoamParticles**: 2000 partículas de espuma com ciclo de vida
- **Bubbles**: 80 bolhas de sabão com transmissão/ior realista
- **LowPolyCar**: Carro animado (rodas, suspensão, faróis)
- Câmera com movimento suave automático

### Animações de Scroll
- **Framer Motion**: ScrollReveal, StaggerContainer, TextReveal, Counter
- **GSAP ScrollTrigger**: Parallax, Pin, GSAPReveal, TextScramble
- Redução de movimento respeitada (`prefers-reduced-motion`)

### Páginas
1. **Home** (`/`): Hero 3D, Stats animados, Serviços em destaque, Sobre, CTA
2. **Serviços** (`/servicos`): 6 serviços detalhados, processo 5 passos, CTA
3. **Contato** (`/contato`): 4 métodos de contato, FAQ accordion, Horários, Mapa

### WhatsApp Integration
- Botão `WhatsAppButton` em todas as páginas
- Links diretos: `https://wa.me/5581999999999?text=...`
- Pré-preenchimento de mensagem por serviço

### SEO & Performance
- Metadata completo (OpenGraph, Twitter, robots)
- Sitemap automático via Next.js
- PWA Manifest + Service Worker ready
- Imagens otimizadas (AVIF/WebP)
- Compressão gzip/brotli

## 🛠️ Desenvolvimento

```bash
# Instalar dependências
npm install

# Desenvolvimento com Turbopack
npm run dev

# Build de produção
npm run build

# Preview produção
npm run start

# Lint
npm run lint
```

## 📦 Deploy na Vercel

1. Push para GitHub/GitLab/Bitbucket
2. Import na Vercel
3. Configurar variáveis de ambiente (se necessário):
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` - Número do WhatsApp
   - `NEXT_PUBLIC_PHONE` - Telefone para ligação
   - `NEXT_PUBLIC_EMAIL` - Email de contato
4. Deploy automático

## ⚙️ Configurações Importantes

### WhatsApp Number
Edite em `src/components/ui/Button.tsx`:
```typescript
const phoneNumber = '5581999999999'; // Substituir pelo número real
```

### Cores da Marca
Edite em `tailwind.config.js`:
```javascript
colors: {
  primary: { /* tons de azul */ },
  accent: { /* tons de rosa/roxo */ },
}
```

### Conteúdo
- Textos: Editar diretamente nos arquivos `.tsx` das páginas
- Serviços: Array `services` em `page.tsx` e `servicos/page.tsx`
- FAQ: Array `faqs` em `contato/page.tsx`

## 📱 PWA Features

- Installable como app nativo
- Shortcuts: WhatsApp + Telefone
- Offline-ready (service worker futuro)
- Theme color personalizado

## ♿ Acessibilidade

- Semantic HTML5
- ARIA labels em elementos interativos
- Focus visible states
- Reduced motion support
- Contraste WCAG AA
- Navegação por teclado

## 🔧 Próximos Passos (Opcionais)

- [ ] Converter `og-image.svg` para JPG (1200x630)
- [ ] Criar `favicon.ico` (16x16, 32x32, 48x48) a partir do SVG
- [ ] Adicionar Service Worker para offline
- [ ] Implementar formulário de contato real (API Routes + Email)
- [ ] Adicionar analytics (Vercel Analytics / GA4)
- [ ] Testes E2E com Playwright
- [ ] Storybook para componentes UI

## 📄 Licença

Projeto privado - Fernanda Lava Jato © 2024