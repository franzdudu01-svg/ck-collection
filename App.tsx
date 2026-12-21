import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  BorderBeamButton,
  LoadingScreen,
  MagneticButton,
  NumberTicker,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
  SiteFooter,
  SiteHeader,
  Typewriter,
  WhatsappFloat,
  WordRotate,
  type NavLink,
  // Descomente abaixo quando adicionar depoimentos reais de clientes:
  // TestimonialsMarquee,
  // type Testimonial,
} from "@/components/ui";

const WHATSAPP_DIGITS = "47997062135";
const WHATSAPP_DISPLAY = "(47) 99706-2135";
const INSTAGRAM_URL = "https://instagram.com/e.dev.sites";
const LOGO_SRC = "/logo-edev.png";

const NAV_LINKS: NavLink[] = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Investimento", href: "#investimento" },
  { label: "Contato", href: "#contato" },
];

function buildWhatsappHref(message: string) {
  return `https://wa.me/55${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  tags: string[];
  accent: string;
  previewBadge: string;
  previewHeadline: string;
  previewCta: string;
  /** Opcional: cole aqui um link ImgBB ou caminho em /public para substituir a prévia visual em CSS */
  imageSrc?: string;
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Academia",
    category: "Landing Page",
    description:
      "Estrutura direta para captação de novos alunos, destaque de planos e agendamento de aula experimental pelo WhatsApp.",
    tags: ["Mobile-First", "Captação de Leads", "WhatsApp Direto"],
    accent: "from-violet-600/30 via-fuchsia-600/15 to-zinc-950",
    previewBadge: "Treino & Performance",
    previewHeadline: "Planos claros e aula experimental em 1 clique",
    previewCta: "Agendar aula experimental",
  },
  {
    title: "Cafeteria",
    category: "Cardápio & Presença Local",
    description:
      "Visual acolhedor com destaque para produtos, localização, horário de atendimento e pedidos rápidos pelo celular.",
    tags: ["Cardápio Visual", "Carregamento Rápido", "Animações Fluidas"],
    accent: "from-amber-500/25 via-orange-600/15 to-zinc-950",
    previewBadge: "Café Especial",
    previewHeadline: "Cardápio interativo pensado para o celular",
    previewCta: "Ver cardápio & pedir",
  },
  {
    title: "Minha empresa",
    category: "Site Institucional",
    description:
      "Apresentação profissional de serviços, diferenciais e contato imediato para transmitir autoridade e fechar negócios.",
    tags: ["Autoridade", "5 Seções", "Domínio Próprio"],
    accent: "from-sky-500/25 via-indigo-600/15 to-zinc-950",
    previewBadge: "Institucional",
    previewHeadline: "Presença digital profissional para fechar orçamentos",
    previewCta: "Solicitar orçamento",
  },
  {
    title: "Verde e forma",
    category: "Portfólio & Serviços",
    description:
      "Vitrine elegante com foco visual nos projetos realizados, navegação leve e botões estratégicos de orçamento.",
    tags: ["Design Limpo", "Galeria Visual", "Alta Conversão"],
    accent: "from-emerald-500/25 via-teal-600/15 to-zinc-950",
    previewBadge: "Paisagismo & Design",
    previewHeadline: "Projetos autorais apresentados com clareza",
    previewCta: "Pedir proposta",
  },
];

const SEGMENTS = [
  "Barbearias",
  "Concessionárias",
  "Restaurantes",
  "Lojas de tintas",
  "Lanchonetes",
  "Lojas de roupas / e-commerce",
];

const DIFFERENTIALS = [
  {
    icon: Smartphone,
    title: "Design mobile-first",
    description:
      "Projetado primeiro para o celular, com leitura confortável, botões fáceis de tocar e zero rolagem lateral.",
  },
  {
    icon: Sparkles,
    title: "Animações fluidas e carregamento seguro",
    description:
      "Movimentos suaves que valorizam a marca, com tela de carregamento protegida por trava de segurança contra travamentos.",
  },
  {
    icon: ShoppingBag,
    title: "WhatsApp ou e-commerce integrado",
    description:
      "Jornada direta para fechar vendas pelo WhatsApp ou finalizar pedidos online com catálogo, frete e checkout.",
  },
  {
    icon: Rocket,
    title: "Publicação rápida na Netlify",
    description:
      "Infraestrutura moderna, certificado SSL ativo e deploy ágil para o seu site entrar no ar com estabilidade.",
  },
];

/*
// Bloco pronto para ativar quando houver depoimentos reais de clientes:
const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    name: "Nome do Cliente",
    role: "Empresa / Segmento",
    text: "Depoimento real do cliente sobre o projeto desenvolvido pela E.DEV.",
  },
];
*/

export default function App() {
  const openWhatsapp = (message: string) => {
    window.open(buildWhatsappHref(message), "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[var(--edev-bg)] text-[var(--edev-text)] selection:bg-[#a78bfa]/30 selection:text-white">
      {/* Componentes globais da base v2 */}
      <LoadingScreen
        brandName="E.DEV"
        logoSrc={LOGO_SRC}
        minDurationMs={900}
        maxDurationMs={2500}
        accentColor="#a78bfa"
      />

      <WhatsappFloat
        phone={WHATSAPP_DIGITS}
        greeting="Oi! Quer um site pro seu negócio? Me chama!"
        message="Olá! Vim pelo site da E.DEV e quero fazer um orçamento."
      />

      <SiteHeader
        variant="dark"
        brandName="E.DEV"
        logoSrc={LOGO_SRC}
        links={NAV_LINKS}
        ctaLabel="Orçamento"
        ctaHref="https://wa.me/5547997062135?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20site."
      />

      <main>
        {/* SEÇÃO 1 — HERO (#inicio) */}
        <section
          id="inicio"
          className="relative px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-0 mx-auto h-[420px] max-w-4xl rounded-full bg-[#a78bfa]/10 blur-[120px]"
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[var(--edev-surface)]/80 px-4 py-1.5 text-xs font-medium text-[var(--edev-muted)] backdrop-blur sm:text-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#a78bfa]" />
                <span className="text-zinc-300">E.DEV •</span>
                <Typewriter
                  words={[
                    "Landing pages",
                    "Sites institucionais",
                    "Lojas virtuais",
                  ]}
                  className="font-semibold text-[#a78bfa]"
                />
              </div>

              <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.1]">
                Sites profissionais que geram clientes para
                <span className="mt-2 block text-[#a78bfa]">
                  <WordRotate
                    words={[
                      "restaurantes",
                      "barbearias",
                      "academias",
                      "lojas",
                      "empresas",
                    ]}
                  />
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--edev-muted)] sm:text-lg">
                Desenvolvemos sites rápidos, responsivos no celular e pensados
                para converter visitantes em orçamentos no WhatsApp ou vendas
                diretas no checkout online.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <MagneticButton
                  onClick={() =>
                    openWhatsapp(
                      "Olá! Vim pelo site da E.DEV e quero fazer um orçamento."
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  <span>Solicitar orçamento no WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <BorderBeamButton
                  color="#a78bfa"
                  onClick={() => scrollToSection("portfolio")}
                  className="shrink-0"
                >
                  <span>Ver portfólio</span>
                  <ArrowUpRight className="h-4 w-4 text-[#a78bfa]" />
                </BorderBeamButton>
              </div>

              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[var(--edev-surface)]/70 px-4 py-3.5 text-left">
                  <div className="text-xs font-medium text-[var(--edev-muted)]">
                    Criação sob medida
                  </div>
                  <div className="mt-1 text-base font-bold text-white">
                    Até R$ 1.500
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[var(--edev-surface)]/70 px-4 py-3.5 text-left">
                  <div className="text-xs font-medium text-[var(--edev-muted)]">
                    Incluso na entrega
                  </div>
                  <div className="mt-1 text-base font-bold text-white">
                    1 ano de domínio grátis
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[var(--edev-surface)]/70 px-4 py-3.5 text-left">
                  <div className="text-xs font-medium text-[var(--edev-muted)]">
                    Manutenção &amp; suporte
                  </div>
                  <div className="mt-1 text-base font-bold text-white">
                    R$ 99,90/mês
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2 — NÚMEROS E DIFERENCIAIS (#diferenciais) */}
        <section id="diferenciais" className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal amount={0.05} className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                Proposta transparente
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Estrutura profissional com valores claros desde o primeiro contato
              </h2>
              <p className="mt-3 text-base text-[var(--edev-muted)]">
                Cada site é montado com foco em velocidade, visual moderno e
                conversão no celular, sem surpresas no orçamento.
              </p>
            </ScrollReveal>

            {/* Números reais da proposta */}
            <ScrollStagger
              amount={0.05}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <ScrollStaggerItem>
                <div className="h-full rounded-3xl border border-white/10 bg-[var(--edev-surface)] p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--edev-muted)]">
                    <span>Teto de criação</span>
                    <Zap className="h-4 w-4 text-[#a78bfa]" />
                  </div>
                  <div className="mt-4 text-3xl font-extrabold text-white">
                    <span className="mr-1 text-sm font-semibold text-[#a78bfa]">
                      até
                    </span>
                    <NumberTicker prefix="R$ " value={1500} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--edev-muted)]">
                    Valor ajustado conforme as funcionalidades que você pedir.
                  </p>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem>
                <div className="h-full rounded-3xl border border-white/10 bg-[var(--edev-surface)] p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--edev-muted)]">
                    <span>Domínio incluso</span>
                    <Globe className="h-4 w-4 text-[#a78bfa]" />
                  </div>
                  <div className="mt-4 text-3xl font-extrabold text-white">
                    <NumberTicker value={1} suffix=" ano" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--edev-muted)]">
                    Primeiro ano de domínio grátis incluso na criação do site.
                  </p>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem>
                <div className="h-full rounded-3xl border border-white/10 bg-[var(--edev-surface)] p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--edev-muted)]">
                    <span>Manutenção e suporte</span>
                    <ShieldCheck className="h-4 w-4 text-[#a78bfa]" />
                  </div>
                  <div className="mt-4 text-3xl font-extrabold text-white">
                    <NumberTicker
                      prefix="R$ "
                      decimals={2}
                      value={99.9}
                      suffix="/mês"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--edev-muted)]">
                    Acompanhamento contínuo, atualizações e suporte direto.
                  </p>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem>
                <div className="h-full rounded-3xl border border-white/10 bg-[var(--edev-surface)] p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--edev-muted)]">
                    <span>Arquitetura enxuta</span>
                    <Layers className="h-4 w-4 text-[#a78bfa]" />
                  </div>
                  <div className="mt-4 text-3xl font-extrabold text-white">
                    <NumberTicker value={5} suffix=" seções" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--edev-muted)]">
                    Estrutura otimizada para conduzir o cliente até o contato.
                  </p>
                </div>
              </ScrollStaggerItem>
            </ScrollStagger>

            {/* Cards de diferenciais */}
            <ScrollStagger
              amount={0.05}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {DIFFERENTIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <ScrollStaggerItem key={item.title}>
                    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-[#a78bfa]/40">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#a78bfa]/25 bg-[#a78bfa]/10 text-[#a78bfa]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--edev-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </ScrollStaggerItem>
                );
              })}
            </ScrollStagger>
          </div>
        </section>

        {/* SEÇÃO 3 — PORTFÓLIO (#portfolio) */}
        <section id="portfolio" className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal amount={0.05} className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                Portfólio E.DEV
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projetos desenvolvidos com foco em visual e resultado
              </h2>
              <p className="mt-3 text-base text-[var(--edev-muted)]">
                Layouts exclusivos e responsivos adaptados para a identidade de
                cada negócio.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PORTFOLIO_PROJECTS.map((project, idx) => (
                <ScrollReveal
                  key={project.title}
                  amount={0.05}
                  delay={idx * 0.06}
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[var(--edev-surface)] transition-colors hover:border-[#a78bfa]/40">
                    {/* Prévia visual limpa em CSS/Tailwind (ou imagem se imageSrc for preenchido) */}
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accent} p-5`}
                    >
                      {project.imageSrc ? (
                        <img
                          src={project.imageSrc}
                          alt={`Projeto ${project.title} — E.DEV`}
                          className="h-full w-full rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/75 p-4 backdrop-blur-sm transition-transform duration-300 group-hover:scale-[1.01]">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                            </div>
                            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                              {project.previewBadge}
                            </span>
                          </div>

                          <div className="my-auto py-3">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                              {project.title}
                            </div>
                            <p className="mt-1.5 max-w-xs text-base font-bold leading-snug text-white sm:text-lg">
                              {project.previewHeadline}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-zinc-950">
                              {project.previewCta}
                            </span>
                            <span className="text-[11px] text-zinc-400">
                              100% responsivo
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-bold text-white">
                          {project.title}
                        </h3>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
                          {project.category}
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--edev-muted)]">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <a
                          href={buildWhatsappHref(
                            `Olá! Vi o projeto "${project.title}" no portfólio da E.DEV e quero um site parecido para o meu negócio.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a78bfa] transition-colors hover:text-white"
                        >
                          <span>Quero um projeto nesse estilo</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {/* Segmentos atendidos */}
            <ScrollReveal amount={0.05} className="mt-8">
              <div className="rounded-3xl border border-white/10 bg-[var(--edev-surface)]/80 p-6 sm:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Segmentos que também atendemos
                    </h3>
                    <p className="mt-1 text-sm text-[var(--edev-muted)]">
                      Adaptamos o layout, a identidade e as integrações para o
                      dia a dia do seu negócio.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SEGMENTS.map((segment) => (
                      <span
                        key={segment}
                        className="rounded-full border border-white/10 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-200 sm:text-sm"
                      >
                        {segment}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SEÇÃO 4 — INVESTIMENTO (#investimento) */}
        <section id="investimento" className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal amount={0.05} className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                Investimento
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Preço justo, sem letras miúdas
              </h2>
              <p className="mt-3 text-base text-[var(--edev-muted)]">
                Você sabe exatamente quanto vai investir na criação e na
                manutenção do seu site.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Card 1: Criação */}
              <ScrollReveal amount={0.05} className="lg:col-span-7">
                <div className="flex h-full flex-col rounded-3xl border border-[#a78bfa]/40 bg-[var(--edev-surface)] p-7 shadow-[0_0_50px_-20px_rgba(167,139,250,0.35)] sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-white">
                      Criação de Site Profissional
                    </h3>
                    <span className="rounded-full bg-[#a78bfa]/15 px-3.5 py-1 text-xs font-semibold text-[#a78bfa]">
                      1 ano de domínio grátis
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--edev-muted)]">
                    Landing pages, sites institucionais e lojas virtuais feitos
                    sob medida. O valor varia conforme as funcionalidades
                    solicitadas, com teto máximo garantido.
                  </p>

                  <div className="mt-6 flex items-baseline gap-2 border-y border-white/10 py-5">
                    <span className="text-sm font-medium text-[var(--edev-muted)]">
                      Até
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                      R$ 1.500
                    </span>
                    <span className="text-sm text-[var(--edev-muted)]">
                      pagamento único da criação
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                    {[
                      "1 ano de domínio grátis incluso",
                      "Visual responsivo para celular e desktop",
                      "Animações fluidas e carregamento otimizado",
                      "Integração direta com WhatsApp ou loja virtual",
                      "Publicação rápida na Netlify com HTTPS/SSL",
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#a78bfa]/15 text-[#a78bfa]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <BorderBeamButton
                      color="#a78bfa"
                      onClick={() =>
                        openWhatsapp(
                          "Olá! Vim pelo site da E.DEV e quero solicitar um orçamento para criação de site (até R$ 1.500 com 1 ano de domínio grátis)."
                        )
                      }
                      className="shrink-0"
                    >
                      <span>Pedir orçamento no WhatsApp</span>
                      <ArrowRight className="h-4 w-4 text-[#a78bfa]" />
                    </BorderBeamButton>
                  </div>
                </div>
              </ScrollReveal>

              {/* Card 2: Manutenção e Suporte */}
              <ScrollReveal amount={0.05} delay={0.08} className="lg:col-span-5">
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-[var(--edev-surface)] p-7 sm:p-9">
                  <span className="w-fit rounded-full border border-white/10 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300">
                    Plano contínuo
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-white">
                    Manutenção e Suporte
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--edev-muted)]">
                    Para manter o seu site sempre no ar, atualizado e com
                    suporte direto quando você precisar ajustar qualquer detalhe.
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y border-white/10 py-5">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      R$ 99,90
                    </span>
                    <span className="text-sm text-[var(--edev-muted)]">
                      /mês
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 text-sm text-zinc-300">
                    {[
                      "Acompanhamento contínuo do site publicado",
                      "Atualizações de textos, fotos, links e valores",
                      "Suporte direto pelo WhatsApp sem burocracia",
                      "Monitoramento para manter o site rápido e estável",
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-[#a78bfa]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <BorderBeamButton
                      color="#a78bfa"
                      onClick={() =>
                        openWhatsapp(
                          "Olá! Quero saber mais sobre a criação de site + manutenção e suporte de R$ 99,90/mês da E.DEV."
                        )
                      }
                      className="shrink-0"
                    >
                      <span>Falar sobre meu projeto</span>
                      <ArrowUpRight className="h-4 w-4 text-[#a78bfa]" />
                    </BorderBeamButton>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/*
              Seção de depoimentos reais (pronta para ativar quando houver relatos enviados):
              <div className="mt-16">
                <TestimonialsMarquee items={CLIENT_TESTIMONIALS} />
              </div>
            */}
          </div>
        </section>

        {/* SEÇÃO 5 — CTA FINAL E RODAPÉ (#contato) */}
        <section id="contato" className="px-4 pt-12 sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal amount={0.05}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#a78bfa]/15 via-[var(--edev-surface)] to-zinc-950 p-8 text-center sm:p-14">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/80 px-4 py-1.5 text-xs font-semibold text-[#a78bfa]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Atendimento direto no WhatsApp
                </span>

                <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Pronto para colocar o site profissional da sua empresa no ar?
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--edev-muted)] sm:text-base">
                  Chame no WhatsApp{" "}
                  <strong className="text-white">{WHATSAPP_DISPLAY}</strong>,
                  conte o que o seu negócio precisa e receba um orçamento claro
                  (até R$ 1.500 com 1 ano de domínio grátis + R$ 99,90/mês de
                  manutenção e suporte).
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <MagneticButton
                    onClick={() =>
                      openWhatsapp(
                        "Olá! Vim pelo site da E.DEV e quero fazer um orçamento."
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chamar no WhatsApp {WHATSAPP_DISPLAY}</span>
                  </MagneticButton>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-zinc-950/70 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-[#a78bfa]/50 hover:bg-zinc-900 sm:w-auto"
                  >
                    <span>Instagram @e.dev.sites</span>
                    <ArrowUpRight className="h-4 w-4 text-[#a78bfa]" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <SiteFooter
        variant="dark"
        brandName="E.DEV"
        logoSrc={LOGO_SRC}
        tagline="Sites profissionais, rápidos e responsivos para fazer o seu negócio vender mais."
        links={NAV_LINKS}
        contact={{
          phone: WHATSAPP_DIGITS,
          whatsappMessage:
            "Olá! Vim pelo site da E.DEV e quero fazer um orçamento.",
        }}
        socials={[
          { label: "Instagram @e.dev.sites", href: INSTAGRAM_URL },
        ]}
        showCredit={true}
        creditLabel="Desenvolvido por E.DEV"
        creditHref="https://wa.me/5547997062135"
      />
    </div>
  );
}
