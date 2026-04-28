import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const cases = {
  "voice-1c-real-estate": {
    title: "Голосовая интеграция 1С для застройщика: Автоматизация отдела продаж",
    category: "Real Estate · Интеграция",
    client: "Крупный застройщик (ТОП-20 РФ)",
    industry: "B2B / Real Estate",
    timeline: "3 недели",
    stack: ["Telegram Bot API", "OpenAI Whisper", "1С:Предприятие", "AmoCRM", "FastAPI"],
    problem:
      "Менеджеры тратили до 2 часов в день на ручной ввод данных в CRM и 1С после встреч на объектах. Данные вносились вечером по памяти — ошибки в 23% сделок приводили к потере броней и конфликтам с клиентами.",
    solution:
      "Мы внедрили Telegram-бота с AI-ядром на базе OpenAI Whisper, интегрированного напрямую с шиной данных 1С и AmoCRM через FastAPI. Теперь менеджер наговаривает голосом итог встречи прямо с объекта — система сама распознаёт, структурирует и записывает данные в обе системы.",
    results: [
      { val: "5×", label: "Ускорение отчётности", desc: "Время на отчётность: с 120 до 22 минут в день" },
      { val: "99%", label: "Точность данных", desc: "Ошибки в 1С снизились с 23% до менее 1%" },
      { val: "400%", label: "ROI за 3 месяца", desc: "За счёт высвобождения времени на реальные продажи" },
      { val: "+18%", label: "Конверсия", desc: "Менеджеры успевают обрабатывать больше лидов в день" },
    ],
  },
  "ai-support-ecommerce": {
    title: "AI-саппорт L1 для E-commerce: 80% запросов без человека",
    category: "AI Агенты · E-commerce",
    client: "Online-ритейлер (10k+ заказов/месяц)",
    industry: "B2C / E-commerce",
    timeline: "2 недели",
    stack: ["GPT-4o", "Telegram", "WhatsApp Business API", "Python", "Redis"],
    problem:
      "Служба поддержки не справлялась с потоком: 300+ обращений в день при команде из 5 операторов. Среднее время первого ответа — 4 часа. Клиенты уходили к конкурентам.",
    solution:
      "Развернули AI-агента на базе GPT-4o с базой знаний по товарам, политикой возврата и FAQ. Агент отвечает мгновенно в Telegram и WhatsApp, эскалирует только сложные кейсы к живым операторам.",
    results: [
      { val: "80%", label: "Авто-закрытие", desc: "4 из 5 запросов закрываются без участия человека" },
      { val: "45 сек", label: "Время ответа", desc: "Вместо 4 часов ожидания" },
      { val: "3×", label: "Скорость отклика", desc: "Операторы фокусируются только на сложных кейсах" },
      { val: "-60%", label: "Затраты на саппорт", desc: "Без сокращения качества обслуживания" },
    ],
  },
  "auto-onboarding-retail": {
    title: "Сквозной онбординг персонала для ритейл-сети",
    category: "HR Тех · Retail",
    client: "Федеральная ритейл-сеть (150+ точек)",
    industry: "B2B / Retail / HR",
    timeline: "4 недели",
    stack: ["n8n", "Telegram Bot API", "1С:ЗУП", "PostgreSQL", "FastAPI"],
    problem:
      "Введение нового сотрудника занимало 30 дней и требовало участия 6 разных отделов. Потеря документов, задержки оформления и непоследовательный трейнинг приводили к оттоку сотрудников в первый месяц.",
    solution:
      "Создали автоматический пайплайн: от получения оффера до выхода на смену. Telegram-бот проводит сотрудника через все шаги, собирает документы, автоматически создаёт карточку в 1С:ЗУП и назначает тренинги.",
    results: [
      { val: "7 дней", label: "Онбординг вместо 30", desc: "Сотрудник выходит на смену быстрее в 4.3 раза" },
      { val: "0", label: "Потерянных документов", desc: "Полная цифровая цепочка без бумажного архива" },
      { val: "-45%", label: "Текучка в 1-й месяц", desc: "Чёткий онбординг снижает стресс новичков" },
      { val: "6 отд.", label: "Заменил 1 бот", desc: "Координация без ручного вмешательства HR" },
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cases[slug as keyof typeof cases];
  if (!c) return { title: "Кейс не найден" };
  return {
    title: `${c.title} | NexusFlow`,
    description: c.problem.slice(0, 155),
  };
}

export default async function CaseArticlePage({ params }: Props) {
  const { slug } = await params;
  const content = cases[slug as keyof typeof cases];
  if (!content) notFound();

  return (
    <div className="min-h-screen bg-[var(--color-apple-dark)] relative overflow-hidden">
      {/* Blobs */}
      <div className="blur-blob top-[-100px] right-[-200px] animate-float" />
      <div className="blur-blob-purple bottom-[20%] left-[-150px] animate-float2" />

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

      <article className="max-w-4xl mx-auto pt-36 pb-28 px-6 relative z-10">
        {/* Back */}
        <Link
          href="/cases"
          className="inline-flex items-center gap-2 text-[var(--color-apple-muted)] hover:text-white transition-colors text-sm mb-12"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Назад к кейсам
        </Link>

        {/* Header */}
        <header className="mb-16">
          <span className="text-[var(--color-apple-accent)] text-xs font-bold tracking-widest uppercase mb-4 block">
            {content.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-[-0.03em] leading-tight mb-10">
            {content.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 py-8 border-y border-white/8">
            {[
              { label: "Клиент", val: content.client },
              { label: "Отрасль", val: content.industry },
              { label: "Срок внедрения", val: content.timeline },
            ].map((m) => (
              <div key={m.label}>
                <span className="block text-[var(--color-apple-muted)] text-xs uppercase tracking-widest mb-1">{m.label}</span>
                <span className="text-white font-medium text-sm">{m.val}</span>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {content.stack.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 text-[var(--color-apple-muted2)] bg-white/4"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        {/* Body */}
        <div className="space-y-12">
          {/* Problem */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">Проблема</h2>
            <p className="text-lg text-[var(--color-apple-muted)] font-light leading-relaxed">
              {content.problem}
            </p>
          </div>

          {/* Solution */}
          <div className="glass rounded-3xl p-8 border border-[var(--color-apple-accent)]/15 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--color-apple-accent)]/60 to-transparent" />
            <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">Решение</h2>
            <p className="text-lg text-[var(--color-apple-muted)] font-light leading-relaxed">
              {content.solution}
            </p>
          </div>

          {/* Results */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Результаты в цифрах</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {content.results.map((r, i) => (
                <div key={i} className="stat-card">
                  <span className="stat-number">{r.val}</span>
                  <span className="text-white font-medium text-sm">{r.label}</span>
                  <span className="text-[var(--color-apple-muted)] text-xs font-light">{r.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 glass rounded-3xl p-12 text-center border border-white/6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Хотите такой же результат?</h3>
          <p className="text-[var(--color-apple-muted)] font-light mb-8">
            Разберём вашу ситуацию и предложим решение — бесплатно.
          </p>
          <Link href="/#audit" className="btn-primary">
            Запросить аудит процессов →
          </Link>
        </div>
      </article>
    </div>
  );
}
