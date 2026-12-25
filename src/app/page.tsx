import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./portfolio.css";
import PortfolioScripts from "./_components/PortfolioScripts";
import CanvasAnimation from "./_components/CanvasAnimation";
import HeroChart from "./_components/HeroChart";
import ThemeToggle from "./_components/ThemeToggle";
import ContactForm from "./_components/ContactForm";
import { career, profile, projects, portfolioUrl, projectUrl } from "./portfolio-data";

export const metadata: Metadata = {
  description:
    "Senior системный аналитик. AI/LLM, AI-агенты, системные интеграции и проектирование требований. Портфолио с BPMN, C4, Use Cases.",
};

export default function Home() {
  return (
    <div className="portfolio-page">
      <a href="#main-content" className="skip-to-content">Перейти к содержимому</a>

      {/* Scroll progress bar */}
      <div id="scrollBar" className="scroll-progress" />

      {/* Scroll to top */}
      <button id="toTopBtn" className="to-top-btn" aria-label="Наверх">↑</button>

      <Link href="/os" className="fab-os" title="Интерактивное резюме в формате ОС">
        <div className="os-indicator" />
        ЗАПУСТИТЬ ОС
      </Link>

      <nav aria-label="Основная навигация">
        <div className="nav-logo">
          <div className="os-indicator-green" />
          АК
        </div>
        <ul className="nav-links">
          <li><a href="#about">О себе</a></li>
          <li><a href="#skills">Навыки</a></li>
          <li><a href="#projects">Проекты</a></li>
          <li><a href="#stack">Стек</a></li>
          <li><a href="#contact" className="nav-cta">Написать</a></li>
        </ul>
        <ThemeToggle />
        <button className="nav-burger" id="navBurger" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileMenu">
          <span /><span /><span />
        </button>
      </nav>
      <div className="mobile-menu" id="mobileMenu" inert>
        <a href="#about" className="mobile-link">О себе</a>
        <a href="#skills" className="mobile-link">Навыки</a>
        <a href="#projects" className="mobile-link">Проекты</a>
        <a href="#stack" className="mobile-link">Стек</a>
        <a href="#contact" className="mobile-link mobile-cta">Написать</a>
      </div>

      <main id="main-content">
      {/* ── HERO ── */}
      <section id="hero">
        <HeroChart />
        <div className="hero-content">
        <div className="hero-chip">
          <div className="os-indicator-green" />
          Системный анализ · AI / LLM
        </div>
        <h1 className="hero-name reveal visible">
          Артем<br />
          <span className="dim">Козыренко</span>
        </h1>
        <div className="hero-path reveal d1 visible">
          <span className="hp-item">BA / SA</span>
          <span className="hp-sep">→</span>
          <span className="hp-item">Fullstack Analyst</span>
          <span className="hp-sep">→</span>
          <span className="hp-item active">Senior SA</span>
        </div>
        <p className="hero-sub reveal d2 visible">
          <strong>{profile.role}.</strong> {profile.headline}
        </p>
        <div className="hero-actions reveal d2 visible">
          <a href="#projects" className="btn btn-primary">Смотреть кейсы ↓</a>
          <a href="#contact" className="btn btn-ghost">Связаться со мной</a>
        </div>
        <div className="hero-stats reveal d3 visible">
          <div className="hstat"><span className="hstat-num">{profile.experience}</span><span className="hstat-label">В аналитике</span></div>
          <div className="hstat"><span className="hstat-num">LLM</span><span className="hstat-label">AI-агенты и RAG</span></div>
          <div className="hstat"><span className="hstat-num">API</span><span className="hstat-label">Интеграции и требования</span></div>
        </div>
        <p className="hero-os-hint reveal d3 visible">
          Также есть <Link href="/os" className="hero-os-link">интерактивное резюме в формате ОС →</Link>
        </p>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about">
        <div className="section-wrap">
          <div className="reveal">
            <div className="section-label">О себе</div>
            <h2 className="section-title">От требований<br />к AI-решениям</h2>
          </div>
          <div className="about-grid">
            <div className="about-body reveal d1">
              <div className="about-avatar-row">
                <Image
                  src="/avatar.jpg"
                  alt="Артем Козыренко"
                  width={72}
                  height={72}
                  className="about-avatar"
                  priority
                />
                <div className="about-avatar-meta">
                  <div className="about-avatar-name">Артем Козыренко</div>
                  <div className="about-avatar-role">{profile.role}</div>
                </div>
              </div>
              <p><strong>{profile.tagline}</strong> {profile.headline}</p>
              <p>{profile.bio}</p>
              <p className="about-personal">
                Вне работы — Mazda, Nissan, японские классики и хороший кофе.
              </p>
            </div>
            <div className="timeline-v2 reveal d2">
              {career.map(({ period, role, company, focus }, i) => (
                <div className="tv-item" key={company}>
                  <div className="tv-dot-col"><div className={i === 0 ? "os-indicator" : "tv-dot"} />{i < career.length - 1 && <div className="tv-line" />}</div>
                  <div><div className="tv-year">{period}</div><div className="tv-role">{role}</div><div className="tv-co">{company} · {focus}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-info-row reveal d3">
            <div className="ai-card">
              <div className="aic-label">Образование</div>
              <div className="aic-title">{profile.education}</div>
              <div className="aic-sub">{profile.degree}</div>
              <div className="aic-year">{profile.educationYear}</div>
            </div>
            <div className="ai-card">
              <div className="aic-label">Формат работы</div>
              <div className="aic-tags">
                <span className="aic-tag">Удалённая работа</span>
                <span className="aic-tag">Штат / контракт</span>
                <span className="aic-tag">Международные проекты</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills">
        <div className="section-wrap">
          <div className="reveal">
            <div className="section-label">Компетенции</div>
            <h2 className="section-title">Что я умею</h2>
            <p className="section-desc">Фокус на AI/LLM, системной аналитике, требованиях и интеграциях.</p>
          </div>
          <div className="skills-grid">
            <div className="skill-card reveal d1">
              <div className="sc-icon" aria-hidden="true">AI</div>
              <div className="sc-title">AI / LLM</div>
              <div className="sc-desc">Проектирование логики агентов, настройка на прикладных кейсах, критерии качества и обработка исключений.</div>
              <div className="sc-tags"><span className="sc-tag hot">LLM</span><span className="sc-tag">AI Agents</span><span className="sc-tag">RAG</span><span className="sc-tag">Evaluation</span></div>
            </div>
            <div className="skill-card reveal d2">
              <div className="sc-icon">🔀</div>
              <div className="sc-title">Моделирование</div>
              <div className="sc-desc">Проектирование бизнес-процессов и архитектурных решений.</div>
              <div className="sc-tags"><span className="sc-tag hot">BPMN 2.0</span><span className="sc-tag">UML</span><span className="sc-tag">C4</span><span className="sc-tag">ERD</span></div>
            </div>
            <div className="skill-card reveal d3">
              <div className="sc-icon">📊</div>
              <div className="sc-title">Данные</div>
              <div className="sc-desc">Проработка структур данных и автоматизация операций.</div>
              <div className="sc-tags"><span className="sc-tag hot">SQL</span><span className="sc-tag">JavaScript</span><span className="sc-tag">Python (базово)</span></div>
            </div>
            <div className="skill-card reveal d1">
              <div className="sc-icon">🔌</div>
              <div className="sc-title">Интеграции</div>
              <div className="sc-desc">Проектирование межсистемного взаимодействия и API.</div>
              <div className="sc-tags"><span className="sc-tag hot">REST API</span><span className="sc-tag">Контракты</span><span className="sc-tag">Обработка ошибок</span></div>
            </div>
            <div className="skill-card reveal d2">
              <div className="sc-icon">🚀</div>
              <div className="sc-title">Требования</div>
              <div className="sc-desc">Discovery, бизнес- и системные требования, НФТ и критерии приёмки.</div>
              <div className="sc-tags"><span className="sc-tag hot">User Story</span><span className="sc-tag">Use Case</span><span className="sc-tag">AS-IS / TO-BE</span><span className="sc-tag">НФТ</span></div>
            </div>
            <div className="skill-card reveal d3">
              <div className="sc-icon">🛠</div>
              <div className="sc-title">Инструменты</div>
              <div className="sc-desc">Ежедневный рабочий стек для документирования и совместной работы.</div>
              <div className="sc-tags"><span className="sc-tag hot">Confluence</span><span className="sc-tag">Jira</span><span className="sc-tag">Miro</span><span className="sc-tag">Figma</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects">
        <div className="section-wrap">
          <div className="reveal">
            <div className="section-label">Кейсы</div>
            <h2 className="section-title">Избранные проекты</h2>
            <p className="section-desc">Публичная проектная документация: контекст, цели, ограничения, модели и сценарии. Рабочие материалы под NDA здесь не публикуются.</p>
          </div>
          <div className="projects-list">
            {projects.map((project, i) => (
              <a key={project.slug} href={projectUrl(project.slug)} className={`proj-row proj-link reveal d${i % 3 + 1}`} target="_blank" rel="noopener noreferrer">
                <div className="pr-left">
                  <div className="pr-domain">{project.domain} · {project.status}</div>
                  <h3 className="pr-title">{project.title}</h3>
                  <div className="pr-desc">{project.desc}</div>
                  <div className="pr-chips">{project.stack.map((tag) => <span className="pr-chip" key={tag}>{tag}</span>)}</div>
                </div>
                <div className="pr-right"><span className="pr-link-label">Открыть кейс ↗</span></div>
              </a>
            ))}
          </div>
          <a className="btn btn-ghost portfolio-all-link" href={portfolioUrl} target="_blank" rel="noopener noreferrer">Все кейсы и артефакты на GitHub ↗</a>
        </div>
      </section>
      
      {/* ── STACK ── */}
      <section id="stack">
        <div className="section-wrap">
          <div className="reveal">
            <div className="section-label">Инструменты</div>
            <h2 className="section-title">Технический стек</h2>
          </div>
          <div className="stack-grid">
            <div className="stack-group reveal d1">
              <div className="sg-title">Анализ</div>
              <div className="sg-items">
                <div className="sg-item primary"><div className="dot" />Требования / НФТ</div>
                <div className="sg-item primary"><div className="dot" />BPMN 2.0</div>
                <div className="sg-item"><div className="dot" />UML</div>
                <div className="sg-item"><div className="dot" />C4</div>
                <div className="sg-item"><div className="dot" />ERD</div>
              </div>
            </div>
            <div className="stack-group reveal d2">
              <div className="sg-title">Данные</div>
              <div className="sg-items">
                <div className="sg-item primary"><div className="dot" />SQL</div>
                <div className="sg-item"><div className="dot" />JavaScript</div>
                <div className="sg-item"><div className="dot" />Python (базово)</div>
              </div>
            </div>
            <div className="stack-group reveal d3">
              <div className="sg-title">Интеграции</div>
              <div className="sg-items">
                <div className="sg-item primary"><div className="dot" />REST API</div>
                <div className="sg-item"><div className="dot" />Контракты API</div>
                <div className="sg-item"><div className="dot" />Структуры данных</div>
                <div className="sg-item"><div className="dot" />LLM / RAG</div>
              </div>
            </div>
            <div className="stack-group reveal d1">
              <div className="sg-title">Инструменты</div>
              <div className="sg-items">
                <div className="sg-item primary"><div className="dot" />Confluence</div>
                <div className="sg-item primary"><div className="dot" />Jira</div>
                <div className="sg-item"><div className="dot" />Miro</div>
                <div className="sg-item"><div className="dot" />Figma</div>
                <div className="sg-item"><div className="dot" />Git</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">

        <CanvasAnimation />
        <PortfolioScripts />


        <div className="section-wrap">
          <div className="reveal">
            <div className="avail-pill"><div className="ap-dot" />Открыт к предложениям</div>
            <div className="section-label">Контакт</div>
            <h2 className="section-title">Поработаем&nbsp;вместе?</h2>
            <p className="section-desc">Рассматриваю удалённые задачи системного и бизнес-анализа, в том числе проекты AI/LLM. Контракт или штат.</p>
          </div>
          <div className="contact-grid">
            <a className="contact-card reveal d1" href="mailto:arti.k.renko@gmail.com">
              <div className="cc-icon" aria-hidden="true">✉️</div>
              <div>
                <div className="cc-label">Email</div>
                <div className="cc-val">arti.k.renko@gmail.com</div>
              </div>
              <div className="cc-arrow">→</div>
            </a>
            <a className="contact-card reveal d1" href={portfolioUrl} target="_blank" rel="noopener noreferrer">
              <div className="cc-icon" aria-hidden="true">🧾</div>
              <div><div className="cc-label">Портфолио</div><div className="cc-val">Кейсы и документация</div></div>
              <div className="cc-arrow">↗</div>
            </a>
            <a className="contact-card reveal d2" href="https://t.me/SleepyCoffeeT" target="_blank" rel="noopener noreferrer">
              <div className="cc-icon" aria-hidden="true">✈️</div>
              <div><div className="cc-label">Telegram</div><div className="cc-val">@SleepyCoffeeT</div></div>
              <div className="cc-arrow">→</div>
            </a>
            <a className="contact-card reveal d2" href="https://t.me/sleepycoffeem" target="_blank" rel="noopener noreferrer">
              <div className="cc-icon" aria-hidden="true">✈️</div>
              <div><div className="cc-label">Telegram Канал</div><div className="cc-val">Заметки BA/SA · @sleepycoffeem</div></div>
              <div className="cc-arrow">→</div>
            </a>
            <a className="contact-card reveal d3" href="https://www.linkedin.com/in/arti-k-renko/" target="_blank" rel="noopener noreferrer">
              <div className="cc-icon" aria-hidden="true">💼</div>
              <div><div className="cc-label">LinkedIn</div><div className="cc-val">linkedin.com/in/arti-k-renko</div></div>
              <div className="cc-arrow">→</div>
            </a>
            <a className="contact-card reveal d3" href="https://github.com/Arti-Ko" target="_blank" rel="noopener noreferrer">
              <div className="cc-icon" aria-hidden="true">📚</div>
              <div><div className="cc-label">GitHub</div><div className="cc-val">Github.com/Arti-Ko</div></div>
              <div className="cc-arrow">→</div>
            </a>
          </div>
          <div className="contact-form-wrap reveal">
            <div className="cf-form-label">Написать напрямую</div>
            <ContactForm />
          </div>
        </div>
      </section>

      </main>
      <footer>
        <div className="footer-left">© {new Date().getUTCFullYear()} · Артем Козыренко</div>
        <div className="footer-right">{profile.role}</div>
      </footer>

    </div>
  );
}
