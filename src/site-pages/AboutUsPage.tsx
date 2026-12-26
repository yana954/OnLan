'use client';

import { Containers, Widgets } from '@components';

export default function AboutUsPage() {
    return (
        <>
            <Containers.Section el={<Widgets.AboutUsHero />} />
            <Containers.Section el={<Widgets.AboutUsStorytellScrollSection />} />
            {/* <Containers.Section el={<Widgets.AboutUsStorytellSplitSection />} />
            <Containers.Section el={<Widgets.AboutUsStorytellMapSection />} /> */}
            {/* <Containers.Section el={<Widgets.AboutUsCompanyIntro />} /> */}
            <Containers.Section el={<Widgets.AboutUsAdvantagesSection />} />
            {/* Company timeline hidden: the old dates (2012, 5 000 shipments) are not confirmed. Restore with real dates.
            <Containers.Section el={<Widgets.AboutUsHistorySection />} /> */}
            {/* Team block hidden for now — restore when team photos and bios are ready.
            <Containers.Section el={<Widgets.AboutUsTeamSection />} /> */}
            <Containers.Section el={<Widgets.AboutUsValuesSection />} />
            <Containers.Section el={<Widgets.AboutUsNew />} />
            <Containers.Section el={<Widgets.ContactUsSection />} />
        </>
    );
}
