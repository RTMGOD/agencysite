"use client";
import { useEffect, useRef } from "react";
import AuditForm from "@/components/AuditForm";
import Link from "next/link";

// ─── Scroll Reveal Hook ───────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Nav ──────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="dot-accent" />
            <span className="text-[17px] font-semibold tracking-tight text-white">
              Nexus<span className="text-[var(--color-apple-muted)]">Flow</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#approach" className="nav-link">Подход</a>
            <Link href="/cases" className="nav-link">Кейсы</Link>
            <a href="#audit" className="nav-link">Аудит</a>
            <a
              href="#audit"
              className="ml-4 px-5 py-2 bg-[var(--color-apple-accent)] text-white rounded-full text-xs font-semibold tracking-wide uppercase transition-all hover:bg-white hover:text-black"
            >
              Запросить
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── Features Data ────────────────────────────────────
const features = [
  {
    icon: "🎙️",
    bg: "rgba(41,151,255,0.12)",
    title: "Голосовое управление 1С",
    desc: "Менеджер диктует итоги встречи — система сама обновляет CRM и выставляет счета в 1С. Экономия до 2 часов в день на сотрудника.",
  },
  {
    icon: "🤖",
    bg: "rgba(94,92,230,0.12)",
    title: "AI-Саппорт L1",
    desc: "Автономный агент, закрывающий до 80% типовых обращений клиентов без участия человека. SLA под контролем 24/7.",
  },
  {
    icon: "📊",
    bg: "rgba(48,209,88,0.12)",
    title: "Умная аналитика продаж",
    desc: "Сводные дашборды из CRM, 1С и рекламных кабинетов. Видите рентабельность каждой сделки в реальном времени.",
  },
  {
    icon: "🔗",
    bg: "rgba(255,159,10,0.12)",
    title: "Интеграции без кода",
    desc: "Соединяем любые корпоративные системы: Bitrix24, AmoCRM, Telegram, WhatsApp, 1С, SAP — через единый AI-хаб.",
  },
];

// ─── Approach Steps ───────────────────────────────────
const steps = [
  {
    num: "01",
    title: "Аудит процессов",
    desc: "Проводим глубокий разбор операционной архитектуры за 3 дня. Находим узкие горлышки и потери.",
  },
  {
    num: "02",
    title: "Дизайн решения",
    desc: "Проектируем кастомную архитектуру под ваши системы, а не шаблонный product.",
  },
  {
    num: "03",
    title: "Внедрение",
    desc: "Разворачиваем решение за 2–4 недели. Без остановки бизнеса и болезненных миграций.",
  },
  {
    num: "04",
    title: "ROI",
    desc: "Замеряем результат: часы, деньги, точность. Средний ROI в первые 3 месяца — 300–400%.",
  },
];

// ─── Stats ────────────────────────────────────────────
const stats = [
  { value: "80%", label: "Запросов обрабатывает AI" },
  { value: "5x", label: "Ускорение отчетности" },
  { value: "400%", label: "Средний ROI за 3 мес." },
  { value: "2–4", label: "Недели до первых результатов" },
];

export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col items-center bg-[var(--color-apple-dark)] relative overflow-hidden">
      {/* Background blobs */}
      <div className="blur-blob top-[-200px] left-[-200px] animate-float" />
      <div className="blur-blob-purple top-[10%] right-[-150px] animate-float2" />
      <div className="blur-blob bottom-[20%] left-[5%] animate-float" style={{ animationDelay: "4s", width: "400px", height: "400px" }} />

      <Navbar />

      {/* ── HERO ────────────────────────────────────── */}
      <main className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto pt-44 md:pt-60 px-6 text-center z-10 relative">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 border border-white/10 text-xs text-[var(--color-apple-muted2)] font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-apple-green)] animate-pulse inline-block" />
          Внедряем AI-автоматизацию для B2B
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-[-0.04em] text-white mb-6 leading-[0.95] max-w-5xl">
          Анализируем бизнес.
          <br />
          <span className="gradient-text">Ускоряем процессы.</span>
        </h1>

        <p className="mt-6 text-xl md:text-2xl text-[var(--color-apple-muted)] max-w-3xl font-light leading-relaxed">
          Погружаемся в вашу архитектуру. Находим узкие горлышки.
          <br className="hidden md:block" />
          Внедряем решения, которые экономят тысячи часов.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 mb-20">
          <a href="#audit" className="btn-primary">
            Запросить бесплатный аудит
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <Link href="/cases" className="btn-ghost">
            Посмотреть кейсы
          </Link>
        </div>

        {/* Stats bar */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mb-32">
          {stats.map((s, i) => (
            <div key={i} className="stat-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="stat-number">{s.value}</span>
              <span className="text-[var(--color-apple-muted)] text-sm font-light">{s.label}</span>
            </div>
          ))}
        </div>
      </main>

      {/* ── FEATURES ────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto mb-36 px-6 z-10 relative">
        <div className="section-divider mb-20" />

        <div className="mb-12 reveal">
          <span className="text-[var(--color-apple-accent)] text-xs font-bold tracking-widest uppercase mb-3 block">
            Что мы автоматизируем
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Решения под каждый узел бизнеса
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass glass-hover p-8 rounded-3xl reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="feature-icon" style={{ background: f.bg }}>
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{f.title}</h3>
              <p className="text-[var(--color-apple-muted)] font-light leading-relaxed text-[15px]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── APPROACH ────────────────────────────────── */}
      <section id="approach" className="w-full max-w-6xl mx-auto mb-36 px-6 z-10 relative scroll-mt-20">
        <div className="section-divider mb-20" />

        <div className="mb-12 reveal">
          <span className="text-[var(--color-apple-accent2)] text-xs font-bold tracking-widest uppercase mb-3 block">
            Наш подход
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            От анализа до ROI за 4 недели
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div
              key={i}
              className="glass glass-hover p-8 rounded-3xl relative reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <span className="text-[60px] font-extrabold text-white/5 leading-none absolute top-4 right-6 select-none tracking-tighter">
                {s.num}
              </span>
              <div className="w-10 h-10 rounded-full bg-[var(--color-apple-accent)]/10 flex items-center justify-center mb-4">
                <span className="text-[var(--color-apple-accent)] text-sm font-bold">{s.num}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{s.title}</h3>
              <p className="text-[var(--color-apple-muted)] font-light leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CASES PREVIEW ───────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto mb-36 px-6 z-10 relative">
        <div className="section-divider mb-20" />

        <div className="flex justify-between items-end mb-12 reveal">
          <div>
            <span className="text-[var(--color-apple-green)] text-xs font-bold tracking-widest uppercase mb-3 block">
              Результаты
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Кейсы внедрения
            </h2>
          </div>
          <Link href="/cases" className="text-[var(--color-apple-accent)] hover:text-white transition-colors text-sm font-medium hidden md:block">
            Все кейсы →
          </Link>
        </div>

        {/* Featured case card */}
        <div className="glass glass-hover rounded-[2.5rem] overflow-hidden reveal">
          <div className="p-12 md:p-16">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="flex-1">
                <span className="text-[var(--color-apple-accent)] text-xs font-bold tracking-widest uppercase mb-5 block">
                  Real Estate · Интеграция
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight leading-tight max-w-xl">
                  Как мы сэкономили застройщику 20 часов в неделю
                </h3>
                <p className="text-lg text-[var(--color-apple-muted)] font-light mb-10 max-w-lg leading-relaxed">
                  Telegram-бот с AI-ядром + интеграция 1С позволила менеджерам вводить данные голосом прямо с объекта.
                </p>
                <Link
                  href="/cases/voice-1c-real-estate"
                  className="inline-flex items-center gap-2 text-white font-semibold hover:text-[var(--color-apple-accent)] transition-colors group"
                >
                  Изучить подробности
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* Metric highlights */}
              <div className="flex md:flex-col gap-4 md:min-w-[200px]">
                {[
                  { val: "5×", label: "Ускорение отчетности" },
                  { val: "99%", label: "Точность данных в 1С" },
                  { val: "400%", label: "ROI за 3 месяца" },
                ].map((m, i) => (
                  <div key={i} className="stat-card flex-1 md:flex-auto">
                    <span className="stat-number text-[2rem]">{m.val}</span>
                    <span className="text-[var(--color-apple-muted)] text-xs font-light">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AUDIT FORM ──────────────────────────────── */}
      <AuditForm />

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer className="w-full border-t border-white/5 px-6 z-10 relative">
        <div className="max-w-7xl mx-auto py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="dot-accent" />
            <span className="text-[15px] font-semibold text-white">
              Nexus<span className="text-[var(--color-apple-muted)]">Flow</span>
            </span>
            <span className="text-[var(--color-apple-muted)] text-sm ml-4">
              © 2026 · Искусство автоматизации
            </span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="nav-link">Telegram</a>
            <a href="#" className="nav-link">LinkedIn</a>
            <a href="#" className="nav-link">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
