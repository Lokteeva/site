export interface Vacancy {
  id: number;
  title: string;
  direction: string;
  tags: string[];
}

export const mockVacancies: Vacancy[] = [
  { id: 1, title: "Senior Frontend-разработчик (React)", direction: "Разработка", tags: ["полная занятость", "москва", "3–6 лет", "гибрид"] },
  { id: 2, title: "Middle Java-разработчик", direction: "Разработка", tags: ["полная занятость", "удалённо по РФ", "1–3 года"] },
  { id: 3, title: "Python-разработчик (Backend)", direction: "Разработка", tags: ["полная занятость", "москва", "3–6 лет", "гибрид"] },
  { id: 4, title: "DevOps-инженер (Kubernetes)", direction: "DevOps и инфраструктура", tags: ["полная занятость", "москва", "3–6 лет", "гибрид"] },
  { id: 5, title: "Инженер SOC (L2)", direction: "DevOps и инфраструктура", tags: ["сменный график", "москва", "1–3 года"] },
  { id: 6, title: "Специалист по сетевой безопасности", direction: "DevOps и инфраструктура", tags: ["полная занятость", "москва", "более 6 лет"] },
  { id: 7, title: "Руководитель ИТ-проектов", direction: "Управление проектами", tags: ["полная занятость", "москва", "более 6 лет"] },
];
