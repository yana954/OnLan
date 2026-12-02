/**
 * Illustrative photos for the Cases and Blog pages. These are the site's existing
 * brand/stock images, not photos of the specific deliveries.
 */
import imgRoad from '@images/cargo/road-service.webp';
import imgSea from '@images/cargo/sea-service.webp';
import imgAir from '@images/cargo/air-service.webp';
import imgRail from '@images/cargo/rail-service.webp';
import imgOversized from '@images/cargo/oversize-service.webp';
import imgCustoms from '@images/cargo/customs-service.webp';
import imgContainers from '@images/aboutUsNew/containers.webp';
import imgWarehouse from '@images/aboutUsNew/warehouse.webp';
import imgTruckDock from '@images/aboutUsNew/truck.webp';
import imgPlaneApron from '@images/aboutUsNew/plane.webp';
import imgShipHull from '@images/cargo/container.webp';
import imgCranes from '@images/Morski.webp';

/** Per service, a few photos so two cases of one service do not look identical. */
const CASE_IMAGES_BY_SERVICE: Record<string, string[]> = {
    automotive: [imgRoad, imgTruckDock],
    'sea-container': [imgSea, imgShipHull, imgCranes],
    air: [imgAir, imgPlaneApron],
    rail: [imgRail],
    oversized: [imgOversized, imgCranes],
    customs: [imgCustoms],
    multimodal: [imgContainers, imgShipHull],
};

export function caseImage(serviceSlug: string, index: number): string | undefined {
    const list = CASE_IMAGES_BY_SERVICE[serviceSlug];
    return list ? list[index % list.length] : undefined;
}

export const BLOG_IMAGE_BY_SLUG: Record<string, string> = {
    'fcl-vs-lcl': imgSea,
    'choose-transport-mode': imgContainers,
    'customs-documents-import': imgCustoms,
    'incoterms-basics': imgWarehouse,
    'oversized-cargo-data': imgOversized,
};
