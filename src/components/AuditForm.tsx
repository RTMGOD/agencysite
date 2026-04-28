"use client";
import { useState } from "react";

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("success"), 1800);
  };

  return (
    <section id="audit" className="w-full max-w-2xl mx-auto py-24 px-6 scroll-mt-20 z-10 relative">
      <div className="glass rounded-[2.5rem] overflow-hidden border border-white/8 relative">
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-apple-accent)] to-transparent" />

        <div className="p-10 md:p-14">
          {status === "success" ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(48,209,88,0.12)", border: "1px solid rgba(48,209,88,0.3)" }}>
                <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="var(--color-apple-green)">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">Заявка принята!</h2>
              <p className="text-[var(--color-apple-muted)] font-light">
                Свяжемся с вами в течение 24 часов.<br />Проверьте почту.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <span className="text-[var(--color-apple-accent)] text-xs font-bold tracking-widest uppercase mb-3 block">
                  Бесплатный аудит
                </span>
                <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">
                  Запросить разбор процессов
                </h2>
                <p className="text-[var(--color-apple-muted)] font-light leading-relaxed">
                  Разберём вашу операционку и покажем, где вы теряете время и деньги. Без обязательств.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  required
                  className="form-input"
                />
                <input
                  type="email"
                  placeholder="Email для связи"
                  required
                  className="form-input"
                />
                <input
                  type="text"
                  placeholder="Ваша компания / сфера"
                  className="form-input"
                />
                <textarea
                  placeholder="Опишите задачу или боль (по желанию)"
                  rows={4}
                  className="form-input resize-none"
                />
                <button
                  type="submit"
                  id="audit-submit-btn"
                  disabled={status === "sending"}
                  className="btn-primary w-full mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" />
                      </svg>
                      Отправка...
                    </>
                  ) : (
                    "Отправить заявку →"
                  )}
                </button>
              </form>

              <p className="text-center text-[var(--color-apple-muted)] text-xs mt-6 font-light">
                Без спама. Только деловой разговор.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
