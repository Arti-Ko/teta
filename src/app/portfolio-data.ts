// Single source of public career facts and selected portfolio projects.
// Descriptions only; no production metrics or internal employer information.
export const portfolioUrl = "https://github.com/Arti-Ko/portfolio";

export const career = [
  { period: "Август 2026 - н.в.", role: "Senior системный аналитик", company: "Сбер", focus: "AI/LLM, агенты, системные интеграции" },
  { period: "Июль 2025 - август 2026", role: "Fullstack-аналитик", company: "Purrweb", focus: "Discovery, требования, RAG, BPMN, C4, API" },
  { period: "Май 2022 - май 2025", role: "Fullstack-аналитик", company: "Light4u", focus: "Автоматизация процессов, JavaScript, SQL" },
];

export const profile = {
  role: "Senior системный аналитик",
  tagline: "Системный аналитик с инженерным бэкграундом.",
  headline: "Специализируюсь на проектировании LLM-решений, AI-агентов и межсистемных интеграций: от бизнес-требований до технических спецификаций и критериев приёмки.",
  bio: "В Сбере прорабатываю системные требования, логику AI-агентов, входные и выходные данные, API и исключения. Совместно с командой обучаю и настраиваю агентов на прикладных кейсах, проверяю корректность сценариев. В Purrweb проектировал on-premises LLM/RAG-решения и процессы, в Light4u автоматизировал рабочие операции.",
  experience: "4+ года",
  education: "ОмГУ им. Ф. М. Достоевского",
  degree: "Информационные системы и программирование",
  educationYear: "2022",
};

export interface PortfolioProject {
  title: string;
  domain: string;
  desc: string;
  slug: string;
  status: string;
  metrics: string[][];
  goals: string[];
  work: string[];
  stack: string[];
  artifacts: string[];
  images?: string[];
}

export const projectUrl = (slug: string) =>
  `${portfolioUrl}/tree/main/projects/${slug}`;

export const projects: PortfolioProject[] = [
  {
    title: "AI-агент для обработки заявок на обслуживание оборудования",
    domain: "AI / LLM / SERVICE DESK", status: "Демонстрационный кейс",
    slug: "12-agent-service-desk",
    desc: "Синтетический сценарий: логика агента, обработка заявок, взаимодействие с инструментами, передача задачи сотруднику и требования безопасности. Не описание реального корпоративного процесса.",
    metrics: [["Тип", "Демо"]], goals: ["Показать системное проектирование агента", "Зафиксировать границы автоматизации и критерии приёмки"],
    work: ["BPMN", "C4", "User Stories", "Use Cases", "Тестовые сценарии"],
    stack: ["AI Agents", "API", "BPMN", "C4"], artifacts: [],
  },
  {
    title: "Контур настройки и регрессионной оценки AI-агентов",
    domain: "AI / LLM / EVALUATION", status: "Демонстрационный кейс",
    slug: "13-agent-quality-gate",
    desc: "Синтетический сценарий оценки поведения AI-агента на прикладных кейсах: набор проверок, критерии качества и безопасный выпуск изменений. Не результаты реального внедрения.",
    metrics: [["Тип", "Демо"]], goals: ["Продемонстрировать проектирование регрессионных проверок", "Обозначить критерии сравнения версий агента"],
    work: ["BPMN", "C4", "User Stories", "Use Cases", "Тестовая матрица"],
    stack: ["LLM", "Evaluation", "Requirements", "C4"], artifacts: [],
  },
  {
    title: "Enterprise AI-помощники", domain: "AI / INSURTECH",
    status: "Проектирование", slug: "05-enterprise-ai-assistants",
    desc: "Проектная проработка четырёх сценариев on-premises AI, включая RAG-поиск по нормативной базе. Требования, границы доступа, критерии оценки качества и модель угроз.",
    metrics: [["Статус", "Проектирование"]], goals: ["Спроектировать AI-решения для закрытого контура", "Формализовать критерии качества и безопасности"],
    work: ["BPMN 2.0", "C4 и требования", "User Stories и Use Cases", "Модель угроз"],
    stack: ["LLM", "RAG", "C4", "BPMN", "ИБ"], artifacts: [],
  },
  {
    title: "HR-платформа массового найма", domain: "ENTERPRISE / HR",
    status: "Проектная документация", slug: "07-mass-hiring-platform",
    desc: "Проработка интеграций и отказоустойчивости воронки найма. Архитектурные решения по событийной шине, варианты использования и критерии приёмки.",
    metrics: [["Статус", "Проект"]], goals: ["Согласовать процессы и межсистемное взаимодействие", "Зафиксировать сценарии ошибок"],
    work: ["BPMN", "C4", "Use Cases", "ADR событийной шины"],
    stack: ["Интеграции", "C4", "BPMN", "ADR"], artifacts: [],
  },
  {
    title: "B2B веб-мессенджер клиентских задач", domain: "B2B / SAAS",
    status: "Discovery и проектирование", slug: "09-b2b-task-messenger",
    desc: "Два канала над одной сущностью задачи: веб для сотрудников и привычный мессенджер для клиента. Discovery, требования и проектирование двусторонней синхронизации.",
    metrics: [["Статус", "Discovery"]], goals: ["Разделить каналы взаимодействия без дублирования задач", "Уточнить границы интеграции с CRM"],
    work: ["Discovery-вопросник", "BPMN", "C4", "User Stories", "Use Cases"],
    stack: ["API", "CRM", "BPMN", "C4"], artifacts: [],
  },
  {
    title: "B2B-платформа управления стройпроектами", domain: "B2B / CONSTRUCTION",
    status: "Анализ требований", slug: "10-construction-platform",
    desc: "Проработка полного цикла взаимодействия участников и разрешение противоречий в требованиях. Журнал решений связывает требования, роли и процессы.",
    metrics: [["Статус", "Анализ"]], goals: ["Устранить противоречия в исходных требованиях", "Формализовать целевые процессы и роли"],
    work: ["Журнал решений", "BPMN", "C4", "User Stories", "Use Cases"],
    stack: ["Discovery", "Требования", "BPMN", "C4"], artifacts: [],
  },
];
