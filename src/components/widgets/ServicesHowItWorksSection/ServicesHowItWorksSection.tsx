'use client';

import { useContent } from '@/hooks/useContent';
import { HowItWork } from '@/components/widgets/HowItWork/HowItWork';
import { SERVICE_STEP_BACKGROUND_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepBackgrounds';
import { MobileServiceCards } from '@/components/widgets/ServicesHowItWorksSection/MobileServiceCards';
import { useT } from '@/components/app/LangProvider';
import { SERVICE_STEP_PANEL_IMAGE_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepPanelImages';

export function ServicesHowItWorksSection() {
    const { services } = useContent();
    const t = useT();
    const items = services.map(({ number, slug, tagLabel, title, description, iconId }) => ({
        number,
        slug,
        tagLabel,
        title,
        description,
        iconId,
    }));
    const total = items.length;

    return (
        <>
        <section className="container mx-auto px-4 py-10 md:hidden">
            <h2 className="mb-5 text-2xl font-bold text-onlan-blue">{t('Наші послуги', 'Our services')}</h2>
            <MobileServiceCards
                layout="scroll"
                items={items.map((item) => ({
                    slug: item.slug,
                    title: item.title,
                    description: item.description,
                    image: SERVICE_STEP_PANEL_IMAGE_BY_SLUG[item.slug],
                }))}
            />
        </section>
        <div className="relative hidden w-full md:block">
            {items.map((item, index) => (
                <HowItWork
                    key={item.number}
                    {...item}
                    index={index}
                    total={total}
                    backgroundImageSrc={SERVICE_STEP_BACKGROUND_BY_SLUG[item.slug]}
                    panelImageSrc={SERVICE_STEP_PANEL_IMAGE_BY_SLUG[item.slug]}
                />
            ))}
        </div>
        </>
    );
}
