export interface Vacancy {
  id: number;
  title: string;
  direction: string;
  tags: string[];
}

export interface VacancyGroup {
  title: string;
  items: Vacancy[];
  /** показываем первых N */
  visibleCount: number;
  /** сколько скрыто */
  hiddenCount: number;
  /** всего вакансий направления */
  total: number;
}

export function groupVacancies(
  vacancies: Vacancy[],
  visibleCount = 3,
): {
  groups: VacancyGroup[];
  total: number;
  directionsCount: number;
} {
  const byDirection = new Map<string, Vacancy[]>();
  for (const vacancy of vacancies) {
    const list = byDirection.get(vacancy.direction) ?? [];
    list.push(vacancy);
    byDirection.set(vacancy.direction, list);
  }

  const groups: VacancyGroup[] = [];
  for (const [direction, list] of byDirection) {
    groups.push({
      title: direction,
      items: list.slice(0, visibleCount),
      visibleCount,
      hiddenCount: Math.max(list.length - visibleCount, 0),
      total: list.length,
    });
  }

  return {
    groups,
    total: vacancies.length,
    directionsCount: byDirection.size,
  };
}
