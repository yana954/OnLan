/**
 * Case-specific illustrations (AI-generated, not photos of the real deliveries), keyed by case id
 * (`<service-slug>-<n>`).
 */
import img_automotive_1 from '@images/cases/automotive-1.webp';
import img_automotive_2 from '@images/cases/automotive-2.webp';
import img_sea_container_1 from '@images/cases/sea-container-1.webp';
import img_sea_container_2 from '@images/cases/sea-container-2.webp';
import img_air_1 from '@images/cases/air-1.webp';
import img_air_2 from '@images/cases/air-2.webp';
import img_rail_1 from '@images/cases/rail-1.webp';
import img_rail_2 from '@images/cases/rail-2.webp';
import img_oversized_1 from '@images/cases/oversized-1.webp';
import img_oversized_2 from '@images/cases/oversized-2.webp';
import img_customs_1 from '@images/cases/customs-1.webp';
import img_customs_2 from '@images/cases/customs-2.webp';
import img_multimodal_1 from '@images/cases/multimodal-1.webp';
import img_multimodal_2 from '@images/cases/multimodal-2.webp';

const CASE_IMAGE_BY_ID: Record<string, string> = {
    'automotive-1': img_automotive_1,
    'automotive-2': img_automotive_2,
    'sea-container-1': img_sea_container_1,
    'sea-container-2': img_sea_container_2,
    'air-1': img_air_1,
    'air-2': img_air_2,
    'rail-1': img_rail_1,
    'rail-2': img_rail_2,
    'oversized-1': img_oversized_1,
    'oversized-2': img_oversized_2,
    'customs-1': img_customs_1,
    'customs-2': img_customs_2,
    'multimodal-1': img_multimodal_1,
    'multimodal-2': img_multimodal_2,
};

export function caseImage(serviceSlug: string, index: number): string | undefined {
    return CASE_IMAGE_BY_ID[`${serviceSlug}-${index + 1}`];
}
