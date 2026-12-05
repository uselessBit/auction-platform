export interface NavItem {
  readonly label: string;
  readonly route: string;
  readonly description: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'Активные лоты',
    route: '/catalog',
    description: 'Торги в реальном времени и анонсы',
  },
  {
    label: 'Завершённые лоты',
    route: '/catalog/ended',
    description: 'Архив финальных ставок и проданных авто',
  },
  {
    label: 'О компании',
    route: '/about',
    description: 'Терминалы осмотра: Минск, Гродно, Брест',
  },
  {
    label: 'Правила',
    route: '/rules',
    description: 'Возвратный холд 10%, KYC и Анти-снайпер',
  },
];
