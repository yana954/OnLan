import type { ServiceCase, ServiceContent } from '@/types/Service.interface';

export type CaseEntry = {
    /** Anchor id on /cases, e.g. `air-1`. Service pages link to it. */
    id: string;
    service: ServiceContent;
    item: ServiceCase;
};

/** Every real case from every service page, in service order. */
export function collectCases(services: ServiceContent[]): CaseEntry[] {
    return services.flatMap((service) =>
        (service.cases ?? []).map((item, index) => ({
            id: `${service.slug}-${index + 1}`,
            service,
            item,
        })),
    );
}
