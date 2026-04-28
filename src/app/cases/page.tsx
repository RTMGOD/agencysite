import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Кейсы внедрения | NexusFlow",
  description: "Реальные результаты автоматизации: как индивидуальная архитектура меняет экономику бизнеса.",
};

const cases = [
  {
    title: "Голосовая интеграция 1С для застройщика",
    description: "Как мы сократили время на заполнение отчётности менеджерами по продажам в 5 раз.",
    slug: "voice-1c-real-estate",
    category: "Интеграция · Real Estate",
    metrics: [{ val: "5×", label: "Ускорение" }, { val: "400%", label: "ROI" }],
    accent: "var(--color-apple-accent)",
  },
  {
    title: "AI-саппорт для E-commerce",
    description: "Автоматизация 80% входящих запросов техподдержки без потери качества обслуживания.",
    slug: "ai-support-ecommerce",
    category: "AI Агенты · E-commerce",
    metrics: [{ val: "80%", label: "Авто-закрытие" }, { val: "3×", label: "Скорость отклика" }],
    accent: "var(--color-apple-accent2)",
  },
  {
    title: "Сквозной онбординг персонала",
    description: "Система автоматического ввода в должность для крупной ритейл-сети.",
    slug: "auto-onboarding-retail",
    category: "HR Тех · Retail",
    metrics: [{ val: "7 дней", label: "Вместо 30" }, { val: "0", label: "Ошибок HR" }],
    accent: "var(--color-apple-green)",
  },
];

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-[var(--color-apple-dark)] relative overflow-hidden">
      {/* Blobs */}
      <div className="blur-blob top-[-200px] right-[-100px] animate-float" />
      <div className="blur-blob-purple bottom-[10%] left-[-150px] animate-float2" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="dot-accent" />
              <span className="text-[17px] font-semibold tracking-tight text-white">
                Nexus<span className="text-[var(--color-apple-muted)]">Flow</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/#approach" className="nav-link">Подход</Link>
              <Link href="/cases" className="nav-link" style={{ color: "white" }}>Кейсы</Link>
              <Link href="/#audit" className="nav-link">Аудит</Link>
              <Link href="/#audit" className="ml-4 px-5 py-2 bg-[var(--color-apple-accent)] text-white rounded-full text-xs font-semibold tracking-wide uppercase hover:bg-white hover:text-black transition-all">
                Запросить
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto pt-40 pb-32 px-6 relative z-10">
        <header className="mb-20">
          <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-apple-muted)] hover:text-white transition-colors text-sm mb-10">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад
          </Link>
          <div>
            <span className="text-[var(--color-apple-accent)] text-xs font-bold tracking-widest uppercase mb-4 block">
              Результаты работы
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-[-0.04em] mb-6">
              Наши Кейсы
            </h1>
            <p className="text-xl text-[var(--color-apple-muted)] max-w-2xl font-light leading-relaxed">
              Подробные разборы того, как индивидуальная архитектура меняет экономику бизнеса.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((item) => (
            <Link key={item.slug} href={`/cases/${item.slug}`} className="group block h-full">
              <div className="glass glass-hover p-8 rounded-3xl h-full flex flex-col">
                {/* Top accent */}
                <div className="h-px w-12 mb-6 transition-all duration-500 group-hover:w-24" style={{ background: item.accent }} />

                <span className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: item.accent }}>
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight leading-snug group-hover:text-[var(--color-apple-accent)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[var(--color-apple-muted)] font-light leading-relaxed text-sm mb-8 flex-grow">
                  {item.description}
                </p>

                {/* Metrics */}
                <div className="flex gap-4 mb-6">
                  {item.metrics.map((m, i) => (
                    <div key={i} className="stat-card flex-1 py-3 px-4">
                      <span className="text-xl font-bold text-white leading-none">{m.val}</span>
                      <span className="text-[var(--color-apple-muted)] text-xs">{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center text-white font-medium gap-2 text-sm group-hover:gap-3 transition-all">
                  Читать кейс
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
