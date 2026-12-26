/** «Корпоративна культура» / цінності на сторінці «Про нас» */

export type AboutUsValueIconKey = 'partnership' | 'transparency' | 'reliability' | 'growth';

export type AboutUsValueItem = {
    title: string;
    description: string;
    icon: AboutUsValueIconKey;
};

export const ABOUT_US_VALUES_SECTION = {
    eyebrow: 'Корпоративна культура',
    heading: 'Цінності ONLAN',
} as const;

export const ABOUT_US_VALUES: AboutUsValueItem[] = [
    {
        icon: 'partnership',
        title: 'Прозорість',
        description:
            'відкритий діалог із клієнтами та партнерами.',
    },
    {
        icon: 'transparency',
        title: 'Відповідальність',
        description:
            'за кожен вантаж — від завантаження до доставки.',
    },
    {
        icon: 'reliability',
        title: 'Надійність',
        description:
            'домовленості виконуємо, а якщо щось змінюється — повідомляємо одразу.',
    },
    {
        icon: 'growth',
        title: 'Підтримка',
        description:
            'На зв’язку протягом усього маршруту.',
    },
];
