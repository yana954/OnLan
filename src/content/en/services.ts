import { SERVICES } from '@/content/services';
import type { ServiceContent } from '@/types/Service.interface';

/**
 * English copy for each service. Structural fields (`slug`, `number`, `iconId`)
 * come from the Ukrainian source of truth in `@/content/services`, so a slug or
 * icon can never drift between languages.
 */
type ServiceText = Omit<ServiceContent, 'slug' | 'number' | 'iconId'>;

const TEXT: Record<string, ServiceText> = {
    automotive: {
        tagLabel: 'International road freight',
        title: 'Road freight',
        description:
            'FTL and LTL shipping on international routes. We match the vehicle to your cargo type, plan the route and monitor delivery all the way.',
        lead: 'Fast road freight between Ukraine and Europe with full control at every stage: FTL and LTL, curtain-siders, reefers and isothermal trucks. A clear schedule and a personal route manager who is in touch around the clock.',
        highlights: [
            'FTL and LTL shipments with firmly agreed delivery times',
            'Vetted European and Ukrainian carriers selected for every route',
            'A manager always in touch — a real person is responsible for the cargo',
            'Extra insurance on request',
        ],
        benefitsHeading: 'Why choose ONLAN for road freight',
        benefits: [
            {
                title: 'A wide choice of vehicles',
                description: 'From light-duty vans to curtain-siders, reefers, container trucks and tankers.',
            },
            {
                title: 'Vetted carriers and partners',
                description: 'We work with a base of vetted carriers and partners and match them to each route.',
            },
            {
                title: 'Complex cargo — handled',
                description: 'ADR, temperature-controlled, high-value and container cargo.',
            },
            {
                title: 'Wide geography',
                description: 'Ukraine, Europe, Turkey and other international routes.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Request and quote',
                description:
                    'We receive the cargo and route details, calculate the cost and agree the shipping terms.',
            },
            {
                number: '02',
                title: 'Organising the shipment',
                description: 'We select the vehicle and agree the pickup date, route and loading details.',
            },
            {
                number: '03',
                title: 'Loading and dispatch',
                description:
                    'We oversee the truck’s arrival and check the CMR and accompanying documents. If needed, we get photos of the loaded cargo.',
            },
            {
                number: '04',
                title: 'Control and delivery',
                description:
                    'Your manager keeps you informed on the shipment’s status and coordinates the truck’s arrival for unloading.',
            },
        ],
        cases: [
            {
                title: 'Turkey → Ukraine: T1 cleared in 1 day',
                situation:
                    'Three curtain-sider trucks carrying equipment, up to 22 t each, stood idle in Turkey for five days because the supplier could not arrange the T1 transit declaration.',
                solution:
                    'OnLan brought in its partner broker in Turkey, who quickly arranged the T1 and prepared the trucks for onward transit.',
                result:
                    'An issue that had gone unresolved for five days was closed in one. All three trucks continued their journey to Ukraine.',
                takeaway: '5 days of downtime → 1 day to resolve',
            },
            {
                title: 'Italy → Ukraine: when a groupage shipment became urgent',
                seoTitle: 'Italy → Ukraine: groupage cargo turned urgent',
                situation:
                    'A client ordered a batch of components from Italy to Kyiv as part of a groupage load. After loading, it turned out the cargo had to reach customs clearance by a fixed date. Had the critical deadline been known in advance, a separate truck would have been sent straight away.',
                solution:
                    'We did not change the whole international delivery. After crossing the border at Krakovets, the groupage truck arrived in Lviv, where the cargo was promptly transferred at an OnLan partner warehouse. We then arranged a separate truck that took the cargo straight to the client’s customs point without waiting for other drop-offs.',
                result:
                    'The cargo arrived on time, and the client did not have to pay for a separate truck over the whole route.',
                takeaway: 'We changed the logistics mid-journey — and kept both the deadline and the budget.',
            },
        ],
        cargoTypes: [
            'Pallets and boxed cargo',
            'Reefer cargo and food products',
            'Industrial equipment',
            'Groupage cargo (LTL)',
            'Full truckloads (FTL)',
        ],
        faq: [
            {
                question: 'How long does delivery from the EU to Ukraine take?',
                answer:
                    'It depends on the route, border conditions and unloading windows, so we confirm the time for each shipment. Leave a request and we will calculate it together with the cost.',
            },
            {
                question: 'Can several shipments be combined in one truck?',
                answer:
                    'Yes, we work with LTL: we consolidate groupage from several senders and optimise the rate for each of them.',
            },
            {
                question: 'What about cargo insurance?',
                answer:
                    'CMR liability applies as standard. We can arrange additional insurance if you need it.',
            },
            {
                question: 'Do you ship furniture and home goods from Europe?',
                answer:
                    'Yes, it is one of our most popular routes: Italy, Poland, Germany and other EU countries → Ukraine.',
            },
            {
                question: 'What truck types are available for my cargo?',
                answer:
                    'Curtain-sider, reefer, isothermal, ADR — we choose according to temperature requirements, dimensions and delivery SLA.',
            },
            {
                question: 'How do I find out where my cargo is during the trip?',
                answer: 'A manager is responsible for your cargo, controls the process and is in touch around the clock: you can ask for a status at any time.',
            },
        ],
        seo: {
            title: 'Road Freight Ukraine — Europe: FTL and LTL | OnLan Logistic',
            description:
                "Road freight between Ukraine and the EU: FTL and LTL, curtain-sider, reefer, isothermal. a manager in touch 24/7, a fixed rate and a personal route manager.",
        },
    },
    'sea-container': {
        tagLabel: 'Sea logistics',
        title: 'Sea and container freight',
        description:
            'FCL and LCL from key ports, work with different container types and a handover to last-mile road delivery.',
        heroTagline: 'Global routes. Precision in every detail.',
        lead: 'We organise FCL and LCL shipments through the world’s key ports, coordinating the entire logistics chain: ocean freight, port handling, customs procedures and onward delivery by road or rail.',
        highlights: [
            'FCL • LCL',
            '20′ • 40′ • 40′HC • Reefer • OOG',
            'Port-to-Port • Port-to-Door • Door-to-Door',
            'Multimodal logistics',
        ],
        highlightNotes: [
            'Full and groupage container shipments',
            'Standard and specialised container solutions',
            'Flexible delivery schemes',
            'Sea • rail • road',
        ],
        benefitsHeading: 'Why choose ONLAN?',
        benefits: [
            {
                title: 'FCL and LCL to match your cargo',
                description:
                    'Full and groupage container shipping — we choose the format based on volume, weight, route and budget.',
            },
            {
                title: 'We compare routes and rates',
                description:
                    'We compare the available routes, transit times and shipping-line freight terms for your specific shipment.',
            },
            {
                title: 'ETD, ETA and free time control',
                description:
                    'We follow the schedule, the container’s movement and ETA changes, and monitor demurrage/detention terms and the available free time.',
            },
            {
                title: 'Container delivery to the final point',
                description:
                    'We arrange the onward leg from the port by road or rail — within one logistics solution.',
            },
        ],
        cases: [
            {
                title: 'How switching from CIF to FOB optimised sea freight from Vietnam',
                seoTitle: 'CIF to FOB switch: cheaper sea freight',
                situation:
                    'A client regularly imported frozen seafood from Vietnam in reefer containers on CIF terms. They came to ONLAN for delivery of a container from a European port to Ukraine. During the first shipment it turned out that, because of limited free time, document delays and extra port charges, the real logistics cost was far above the original estimate.',
                solution:
                    'We proposed switching to FOB and took control of ocean freight from the port of departure. We chose the best line terms, checked the documents in advance and prepared the inland delivery before the container arrived.',
                result:
                    'The client got a predictable cost structure and control of the whole route, and handed ONLAN their next container shipments.',
            },
            {
                title: 'How changing the arrival port avoided a delivery delay',
                seoTitle: 'Changing the arrival port to avoid delays',
                situation:
                    'A client imported industrial equipment from China in a 40′HC container. After departure it became clear that, because of congestion at the planned port and changes to the shipping line’s schedule, onward delivery to Ukraine could be seriously delayed.',
                solution:
                    'We proposed an alternative route through another European port, agreed a new logistics scheme and arranged the container’s onward delivery to Ukraine in advance.',
                result:
                    'We minimised the delay and kept control of the entire route — from ocean freight to final delivery.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Booking and preparation',
                description:
                    'We select the line, fix the rate and confirm the booking. We agree packing and document requirements.',
            },
            {
                number: '02',
                title: 'Loading at origin',
                description:
                    'We coordinate container delivery and oversee stuffing and photo documentation.',
            },
            {
                number: '03',
                title: 'Sea voyage',
                description:
                    'We track the vessel and account for possible schedule changes caused by weather and port operations.',
            },
            {
                number: '04',
                title: 'Destination port and delivery',
                description:
                    'We organise the full cycle: customs clearance, truck pickup at the terminal and prompt delivery of the container straight to your warehouse.',
            },
        ],
        cargoTypes: [
            'FCL 20′/40′/40′HC',
            'LCL — groupage sea cargo',
            'Reefer and temperature control',
            'OOG / Out-of-Gauge',
            'Imports from China and Southeast Asia',
        ],
        faq: [
            {
                question: 'Which ports do you work with?',
                answer:
                    'Main ones: Odesa, Chornomorsk, Rotterdam, Koper, Gdańsk, Gdynia, Constanța, Bremerhaven. We pick the most convenient port for your unloading address.',
            },
            {
                question: 'Can I ship LCL without my own container?',
                answer:
                    'Yes, we build consolidated shipments and you pay only for the actual volume in m³.',
            },
            {
                question: 'How long does delivery from China take?',
                answer:
                    'It depends on booking, the voyage, transshipment and last-mile trucking, so we confirm the time for each shipment after the quote.',
            },
            {
                question: 'Do you deliver furniture from China?',
                answer:
                    'Yes, furniture from China is one of our key routes. We work with FCL and LCL and handle documents and door delivery.',
            },
            {
                question: 'Can sea freight be combined with road delivery in Ukraine?',
                answer: 'Yes, we organise the full chain: port → customs → truck to your warehouse.',
            },
            {
                question: 'Which containers are available?',
                answer:
                    "20' / 40' / 40'HC • Reefer • Out-of-gauge cargo (OOG) — chosen to match the cargo type and volume.",
            },
        ],
        seo: {
            title: 'Sea and Container Freight FCL and LCL | OnLan Logistic',
            description:
                "FCL and LCL sea freight through the world’s key ports: ocean freight, port handling, customs procedures and onward delivery by road or rail. Quote on request.",
        },
    },
    air: {
        tagLabel: 'International air freight',
        title: 'Air freight',
        description:
            'Fast international delivery of urgent and valuable cargo. Optimal air routes, customs clearance and control at every stage.',
        lead: 'Air delivery of urgent and high-value cargo from China, the USA, India, European and other countries to Ukraine. Direct and consolidated flights, optimal routes and cargo control at every stage of the journey.',
        highlights: [
            'Express and General Cargo',
            'DGR and special cargo',
            'Airport-to-Airport • Door-to-Door',
            'Flight and AWB status tracking',
        ],
        benefitsHeading: 'Why businesses choose ONLAN for air freight',
        benefits: [
            {
                title: 'Speed for critical deadlines',
                description:
                    'We organise air delivery when time is decisive: for manufacturing, pharma, electronics and urgent supplies.',
            },
            {
                title: 'Flexible routes',
                description:
                    'Direct and consolidated flights and, if needed, charter solutions. We choose the route to fit your deadlines, budget and cargo.',
            },
            {
                title: 'DGR and special cargo',
                description:
                    'We arrange the carriage of dangerous, temperature-controlled and high-value cargo in line with air freight requirements.',
            },
            {
                title: 'Control at every stage',
                description:
                    'We monitor the shipment status by AWB and the key stages of the route, and promptly tell you about any changes.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Calculation and routing',
                description:
                    'We clarify the cargo, weight, dimensions, deadlines and special requirements, choose the route and calculate the air freight cost.',
            },
            {
                number: '02',
                title: 'Booking and preparation for departure',
                description:
                    'We book space on the flight and check the documents and airline requirements. If needed, we arrange cargo pickup and delivery to the airport.',
            },
            {
                number: '03',
                title: 'Air carriage and control',
                description:
                    'We oversee cargo acceptance at the airport, departure and transit connections. We track the shipment by AWB and report the key statuses.',
            },
            {
                number: '04',
                title: 'Arrival and delivery to the consignee',
                description:
                    'We coordinate cargo handling at the destination airport, customs clearance and, if needed, door delivery to the consignee.',
            },
        ],
        cases: [
            {
                title: 'The cargo was offloaded from the planned flight. ONLAN found an alternative the very next day',
                seoTitle: 'Cargo offloaded from flight: alternative found',
                teaser: 'We checked other airlines’ departures and sent the cargo the very next day.',
                situation:
                    'An urgent batch of electronic components from China was due to fly to Ukraine on the agreed route. Space on the flight was booked and the cargo had been delivered to the airport. Before departure the airline said some cargo would be moved to the next flight because of lack of space on board, and our shipment was affected too. The airline’s next flight was several days away, and for the client waiting meant missing the agreed delivery dates.',
                solution:
                    'We did not wait for the next flight. We checked other airlines’ departures and found a way to send the cargo the following day. The ONLAN team rebooked the shipment, coordinated the handover to the new carrier and checked the documents for the new route. We handled all the changes with agents and airlines.',
            },
            {
                title: 'Part of the cargo wasn’t ready. How ONLAN avoided delaying the whole shipment',
                seoTitle: 'Partial cargo not ready: no delay to shipment',
                situation:
                    'Before an air shipment from the USA, the supplier said part of the order would be ready later. Waiting meant losing the booked flight and changing the delivery dates for the whole consignment.',
                solution:
                    'We split the shipment: the ready part went on the original booking, and for the rest we immediately arranged dispatch on the nearest optimal flight.',
                result:
                    'The main cargo arrived on the agreed dates, and the rest was delivered as a separate shipment — without delaying the whole consignment.',
            },
        ],
        cargoTypes: [
            'Express parcels and samples',
            'Electronics and IT equipment',
            'Temperature-controlled pharmaceuticals',
            'High-value and jewellery cargo',
            'Production-line spare parts',
        ],
        faq: [
            {
                question: 'How much does air freight cost?',
                answer:
                    'The rate depends on weight, dimensions, route, cargo type and urgency. We send a quote once we have your cargo details.',
            },
            {
                question: 'Do you handle DGR?',
                answer:
                    'Yes, we work with dangerous goods in the categories permitted on a given flight. We prepare the full document package.',
            },
            {
                question: 'Is door-to-door available?',
                answer:
                    'Yes, we combine air with a road leg in the origin and destination countries so you receive the cargo at your own warehouse.',
            },
            {
                question: 'What cargo is air freight best for?',
                answer: 'Electronics, expensive goods, urgent deliveries, spare parts, samples and small consignments.',
            },
            {
                question: 'What is the minimum delivery time?',
                answer:
                    'It depends on the route and flight. For urgent shipments we confirm an indicative time for the specific flight.',
            },
            {
                question: 'Can I track the AWB status?',
                answer:
                    'Yes, we provide the AWB number and updates by stage: acceptance, departure, transit, arrival, release.',
            },
        ],
        seo: {
            title: 'Air Freight | Express and DGR | OnLan Logistic',
            description:
                "Air delivery of urgent and high-value cargo from China, the USA, India and Europe to Ukraine: Express, General Cargo, DGR, AWB tracking. Quote on request.",
        },
    },
    rail: {
        tagLabel: 'International rail logistics',
        title: 'Rail freight',
        description:
            'From the rail terminal to your business’s door. International container and wagon freight with comprehensive support.',
        lead: 'International rail freight of container and wagon cargo from China, Asia and Europe to Ukraine.\n\nWe organise the route, terminal handling, customs transit and delivery of the cargo to the final consignee.',
        highlights: [
            'Container shipping China — Europe — Ukraine',
            'Covered wagons • flatcars • tank cars',
            'Multimodal delivery: rail + road',
            'Terminals • transshipment • customs transit',
        ],
        benefitsHeading: 'Rail delivery under control at every stage',
        benefits: [
            {
                title: 'Large-volume shipments',
                description:
                    'We organise delivery of raw materials, materials and finished goods in containers and wagons.',
            },
            {
                title: 'Supply planning',
                description:
                    'We agree the dispatch schedule, track the cargo and tell you about changes to arrival times.',
            },
            {
                title: 'Transparent cost',
                description:
                    'We calculate the cost of carriage, terminal handling and any necessary extra services in advance.',
            },
            {
                title: 'Delivery to your warehouse',
                description: 'We coordinate transshipment, document preparation and customs clearance.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Request and agreeing terms',
                description:
                    'We receive the cargo details and the origin and destination points, then agree the route, cost and delivery times.',
            },
            {
                number: '02',
                title: 'Preparation and dispatch',
                description:
                    'We order wagons or containers and agree the loading date and place. We prepare the rail consignment notes.',
            },
            {
                number: '03',
                title: 'Carriage and cargo release',
                description:
                    'We accompany the shipment to the destination station. We agree the receipt of the cargo and its removal from the station or terminal.',
            },
        ],
        cases: [
            {
                title: 'The right wagons weren’t available on the route. ONLAN changed the departure station',
                situation:
                    'For a large batch of raw materials, the client needed a specific type of wagon. At the planned station there was no free rolling stock on the required dates, and waiting would have changed the delivery dates.',
                solution:
                    'We checked neighbouring stations, found available rolling stock and rebuilt the cargo supply. Loading was moved to another station without waiting for wagons at the original one.',
                result:
                    'The shipment did not join a queue — the cargo went by an alternative rail route within the agreed dates.',
            },
            {
                title: 'No space on the nearest train — we found an alternative terminal',
                seoTitle: 'No space on the train: alternative route',
                situation:
                    'A container had to be sent from Europe to Ukraine, but the nearest rail service had no free space. Waiting for the next departure would have changed the agreed delivery dates.',
                solution:
                    'We checked alternative rail terminals and found a way to send the container earlier. We arranged road delivery of the container to another terminal and onward rail carriage to Ukraine.',
                result:
                    'Instead of waiting for the next train, the container was sent by an alternative route and the agreed delivery dates were kept.',
            },
        ],
        cargoTypes: [
            'Containers on a train',
            'Boxcars and flatcars',
            'Tank cars',
            'Raw materials and supplies',
            'Regular industrial shipments',
        ],
        faq: [
            {
                question: 'Can you arrange a train from China?',
                answer:
                    'Yes, we work with regular China — Europe container services with a fixed schedule and transparent booking.',
            },
            {
                question: 'How do you handle the track-gauge difference?',
                answer:
                    'At 1435/1520 interchanges we use transshipment terminals, prepare the documents and monitor storage time.',
            },
            {
                question: 'Can I insure the cargo?',
                answer: 'Yes, if you need insurance we arrange it to match the value and nature of the cargo.',
            },
            {
                question: 'What do we ship by rail most often?',
                answer:
                    'Industrial cargo, building materials, equipment, raw materials, large consignments and containers from China.',
            },
            {
                question: 'Is rail cheaper than road on long legs?',
                answer:
                    'Often yes — especially for regular large shipments between Europe, Asia and Ukraine.',
            },
            {
                question: 'Do you arrange a road leg after rail?',
                answer: 'Yes, we deliver the container or wagon to the final point by road.',
            },
        ],
        seo: {
            title: 'Rail Freight from Europe and Asia | OnLan Logistic',
            description:
                "Rail freight of container and wagon cargo from China, Asia and Europe to Ukraine: terminal handling, customs transit and delivery to the consignee.",
        },
    },
    oversized: {
        tagLabel: 'Project logistics',
        title: 'Oversized cargo',
        description: 'Complex cargo needs precise solutions. We organise the transport of oversized equipment, special machinery and heavy-lift structures.',
        lead: 'We organise international transport of oversized, heavy and project cargo from countries around the world to Ukraine and in the opposite direction. We select specialised transport, plan the route, arrange the required permits and organise escort.',
        cases: [
            {
                title: 'Transporting a power transformer from Poland to Ukraine',
                route: 'Gdańsk — Lviv | 32 t',
                situationLabel: 'Challenge',
                situation: 'While preparing for loading, we found discrepancies between the declared and actual dimensions of the transformer. The transport conditions had to be reviewed.',
                solutionLabel: 'ONLAN solution',
                solution: 'We promptly clarified the cargo’s specifications, adjusted the layout on the platform and arranged a repeat route approval.',
                result: 'The transport was carried out under the updated plan, with no damage to the cargo.',
            },
            {
                title: 'Oversized transport of an excavator from Germany to Ukraine',
                route: 'Hamburg — Kyiv | Crawler excavator | Low-loader trailer',
                situationLabel: 'Challenge',
                situation: 'Because of the excavator’s height, the vehicle with the cargo exceeded the permitted parameters for the planned route.',
                solutionLabel: 'ONLAN solution',
                solution: 'We agreed on removing the bucket and changing the boom position, then adjusted the loading scheme and organised transport based on the actual dimensions.',
                result: 'The machine was delivered to its destination undamaged.',
            },
        ],
        processHeading: 'Stages of organising oversized transport',
        benefitsHeading: 'Our advantages in oversized transport',
        highlights: [
            'Lowboys • low-loaders • modular platforms',
            'Route calculation and approval',
            'Special permits and escort if required',
            'Loading schemes • cargo securing',
        ],
        benefits: [
            {
                title: 'A route built around the cargo',
                description: 'We plan the route around the cargo’s dimensions and weight, permissible bridge loads, road restrictions and tunnel specifics.',
            },
            {
                title: 'Permits and escort',
                description: 'We arrange the required permits, route approval and escort for the shipment in line with the requirements of the transit countries.',
            },
            {
                title: 'Reliable cargo securing',
                description: 'We check that the cargo is positioned and secured correctly, given its weight, dimensions and design features.',
            },
            {
                title: 'Loading and unloading coordination',
                description: 'We agree the vehicle arrival time, site access conditions and the organisation of loading and unloading work.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Technical preparation',
                description: 'We analyse the cargo’s dimensions, weight and design features. We define the requirements for the vehicle and the transport conditions.',
            },
            {
                number: '02',
                title: 'Route development and permits',
                description: 'We plan the route around road restrictions and arrange the required permits and approvals.',
            },
            {
                number: '03',
                title: 'Loading and transport',
                description: 'We coordinate loading, check how the cargo is positioned and secured, and provide escort if needed.',
            },
            {
                number: '04',
                title: 'Delivery and completion',
                description: 'We coordinate the vehicle’s arrival, agree unloading with the consignee and hand over the accompanying documents.',
            },
        ],
        cargoTypes: [
            'Industrial equipment',
            'Power equipment and transformers',
            'Construction machinery',
            'Structures and metalwork',
            'Project oversized cargo',
        ],
        faq: [
            {
                question: 'How long does it take to obtain permits?',
                answer:
                    'It depends on the country and route. Complex routes take longer, so we give an indicative time after assessing the route.',
            },
            {
                question: 'Is an escort required?',
                answer:
                    'For a number of routes and dimensions — yes. We clarify the requirements for specific countries and roads.',
            },
            {
                question: 'Can you design the lashing?',
                answer:
                    'Yes, we provide securing schemes that take the weight, centre of mass and geometry of the cargo into account.',
            },
            {
                question: 'What projects do you handle?',
                answer:
                    'Industrial equipment, construction machinery, metal structures, tanks, special vehicles and large-dimension cargo.',
            },
            {
                question: 'Do you assess the route before the request is submitted?',
                answer:
                    'Yes, we check bridges, tunnels, night restrictions and detours at the technical assessment stage.',
            },
            {
                question: 'Who prepares the special permits?',
                answer:
                    'Our team coordinates the documents and approvals with road authorities and the police.',
            },
        ],
        seo: {
            title: 'Oversized Cargo and Project Logistics | OnLan Logistic',
            description:
                "Oversized and heavy cargo transport: lowboys, special permits, lashing engineering and route escort from the factory to installation. Quote on request.",
        },
    },
    customs: {
        tagLabel: 'Customs brokerage',
        title: 'Customs clearance',
        description: 'Documents, codes, customs payments — we handle the details so you can focus on your business.',
        lead: 'We organise customs clearance of imports, exports and transit for businesses. We help determine HS (UKT ZED) codes, prepare documents and calculate customs payments in advance.',
        cases: [
            {
                title: 'We helped a client cut customs duty costs',
                situation: 'During earlier clearance of the client’s shipments, the option of applying a tariff preference had not been considered.',
                solutionLabel: 'Our solution',
                solution: 'We checked the documents and pointed out the grounds for applying the preference. We helped factor it into customs clearance.',
                result: 'The client saved on duty thanks to the preferential rate.',
            },
            {
                title: 'We fixed a document error and delivered the cargo to Ukraine',
                seoTitle: 'Document error fixed, cargo delivered',
                situation: 'When transporting transformers from Turkey, the export declaration wrongly stated 2 packages instead of 5. Because of the discrepancy, further transport required the documents to be reissued.',
                solutionLabel: 'Our solution',
                solution: 'We coordinated with the Turkish broker the correction of the export documents, the cancellation of two T1 declarations and the subsequent customs clearance of the cargo.',
                result: 'We removed the document discrepancies and successfully delivered the cargo to Ukraine.',
            },
        ],
        processHeading: 'Stages of customs clearance',
        benefitsHeading: 'Why choose ONLAN',
        heroForm: {
            title: 'Need customs clearance?',
            text: 'Leave a request — we’ll discuss your cargo, the documents required and the cost of clearance.',
            routeLabel: 'Country of departure and destination',
            routePlaceholder: 'e.g. Turkey → Ukraine',
            cargoLabel: 'Short description of the cargo',
            cargoPlaceholder: 'e.g. furniture, 2 containers',
        },
        highlights: [
            'Classification of goods by HS code (UKT ZED)',
            'Clearance of imports, exports, re-exports and transit',
            'Preparation and checking of documents',
            'Advice on certificates of origin and tariff preferences',
        ],
        benefits: [
            {
                title: 'Early document checks',
                description: 'We check documents and HS (UKT ZED) codes before customs clearance starts, to catch inaccuracies and reduce the risk of delays.',
            },
            {
                title: 'Advance calculation of customs payments',
                description: 'We estimate the customs payments before the cargo is dispatched, so you can plan costs in advance.',
            },
            {
                title: 'Tariff preference support',
                description: 'We check whether reduced or zero duty rates can be applied and which proof-of-origin documents are required.',
            },
            {
                title: 'Transport and customs clearance',
                description: 'We coordinate delivery, document preparation and customs clearance. You come to ONLAN for all transport matters.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Document check',
                description: 'We check the invoice, packing list, contract and other required documents. We help determine the goods’ HS (UKT ZED) codes.',
            },
            {
                number: '02',
                title: 'Customs declaration filing',
                description: 'We prepare and electronically file the customs declaration with supporting documents under the chosen customs regime.',
            },
            {
                number: '03',
                title: 'Clearance support',
                description: 'We liaise with customs, handle queries and, if needed, help prepare additional documents and explanations.',
            },
            {
                number: '04',
                title: 'Completing clearance',
                description: 'We hand over the cleared customs documents and agree the onward transport or delivery of the cargo.',
            },
        ],
        cargoTypes: [
            'Import for free circulation',
            'Export',
            'Re-export and re-import',
            'Transit',
            'Temporary import',
        ],
        faq: [
            {
                question: 'Can you clear cargo without using your transport?',
                answer:
                    'Yes, we work as a standalone customs service — even if the cargo travels with another carrier.',
            },
            {
                question: 'What documents are needed for import?',
                answer:
                    'Basics: contract, invoice, packing list, CMR / bill of lading / AWB. In addition — certificates and permits depending on the goods.',
            },
            {
                question: 'How quickly is clearance done?',
                answer:
                    'It depends on how complete the document package is, the type of goods and customs workload. We give exact timing after checking your documents.',
            },
            {
                question: 'Do you help with goods from China?',
                answer:
                    'Yes, we support imports of furniture, electronics, equipment, textiles and industrial goods.',
            },
            {
                question: 'Can customs payments be calculated in advance?',
                answer: 'Yes, we forecast duties, VAT and fees before the cargo crosses the border.',
            },
            {
                question: 'Do you work with origin preferences?',
                answer: 'Yes, we apply EUR.1, Form A and other mechanisms where permitted.',
            },
        ],
        seo: {
            title: 'Customs Clearance: Import and Export | OnLan Logistic',
            description:
                "Turnkey customs clearance: HS code classification, documents, preferences and liaison with customs. Fewer stops and no surprise charges. Quote on request.",
        },
    },
    multimodal: {
        tagLabel: 'Combined logistics',
        title: 'Multimodal freight',
        description: 'Sea, road, air or rail — we combine transport modes to fit your deadlines and budget.',
        lead: 'We organise international cargo delivery combining sea, road, rail or air transport. We choose a route to suit your budget and deadlines, and coordinate transshipment and delivery to the consignee’s warehouse.',
        cases: [
            {
                title: 'Furniture delivery from China to Ukraine via Gdańsk',
                teaser: 'The containers covered most of the overland route by rail, with trucks only for the final leg.',
                situationLabel: '',
                situation: 'Two 40′ HQ containers of tables and chairs were shipped by sea from Xingang to Gdańsk. ONLAN organised rail transport to Ternopil, arranged T1 transit to the terminal and the supply of container trucks to the customs post in Khmelnytskyi.',
                solutionLabel: 'ONLAN solution',
                solution: 'We planned the route around the client’s customs office. The containers covered most of the overland route by rail, and trucks were used only for the final leg.',
            },
            {
                title: 'Urgent delivery of industrial inverters from India to Ukraine',
                seoTitle: 'Inverters from India: urgent delivery',
                teaser: 'The client got the inverters as a priority and saved on road freight thanks to the groupage rate.',
                route: 'India → Warsaw airport → Ukraine',
                situationLabel: '',
                situation: 'To restart a production line, the client urgently needed two industrial inverters. ONLAN organised air freight from India to Warsaw and onward delivery to Ukraine by groupage truck.',
                solutionLabel: 'ONLAN solution',
                solution: 'We agreed with the carrier that, of all the cargo on the groupage trip, the inverters would be presented for customs clearance first and, once cleared, delivered to the client first for unloading. This way the client received the cargo as a priority and saved on road freight thanks to the groupage rate.',
            },
        ],
        processHeading: 'Your cargo — our delivery plan',
        benefitsHeading: 'Why choose ONLAN',
        highlights: [
            'One contract for the whole route',
            'Transport matched to your cargo',
            'Transshipment at ports and terminals',
            'One manager to coordinate delivery',
        ],
        benefits: [
            {
                title: 'We choose the best-value route',
                description: 'We compare delivery options by cost and transit time and propose a solution for your cargo.',
            },
            {
                title: 'The urgent part ships first',
                description: 'If needed, we send part of the cargo faster — without overpaying for urgent delivery of the whole shipment.',
            },
            {
                title: 'We consolidate cargo',
                description: 'We consolidate goods from different suppliers to reduce the cost of separate shipments.',
            },
            {
                title: 'We coordinate the whole delivery',
                description: 'We align carriers and partners. You get information on the whole route from a single ONLAN manager.',
            },
        ],
        process: [
            {
                number: '01',
                title: 'Route and calculation',
                description: 'We analyse the cargo parameters and your requirements. We choose the transport combination and calculate the cost and delivery time.',
            },
            {
                number: '02',
                title: 'Preparation and dispatch',
                description: 'We agree the terms, check documents and book the transport. We align dispatch and transshipment schedules.',
            },
            {
                number: '03',
                title: 'Support to the consignee',
                description: 'We coordinate all stages of the route and report the cargo status. If delays occur, we propose solutions and agree the next steps.',
            },
        ],
        cargoTypes: [
            'Imports from China and Southeast Asia',
            'Europe — Ukraine',
            'Regular industrial shipments',
            'Groupage cargo (LCL/LTL)',
            'Project multimodal legs',
        ],
        faq: [
            {
                question: 'How is multimodal freight different from regular shipping?',
                answer:
                    'It combines several transport modes in a single chain under one contract — this lowers the price and speeds up reaction to changes.',
            },
            {
                question: 'How much does it cost?',
                answer:
                    'The calculation is individual: it depends on the legs, volume and timing. We prepare 1–3 scheme options with prices.',
            },
            {
                question: 'Who is responsible for the cargo?',
                answer:
                    'An OnLan Logistic manager — a real person — is responsible for the cargo. All communication goes through them.',
            },
            {
                question: 'What cargo is most often shipped multimodally?',
                answer:
                    'Imports from China, large shipments, equipment, electronics, furniture and e-commerce goods.',
            },
            {
                question: 'Can a leg be changed during the route?',
                answer:
                    'Yes, if deadlines change we switch — for example, to air on a critical section.',
            },
            {
                question: 'Is customs included in the single chain?',
                answer:
                    'Yes, we coordinate documents at the transitions between transport modes and customs clearance.',
            },
        ],
        seo: {
            title: 'Multimodal Freight: Road, Sea, Air | OnLan Logistic',
            description:
                "Multimodal freight combining road, sea, air and rail for the best transit time and price. One contract, one manager, transparent cost across the chain.",
        },
    },
};

export const SERVICES_EN: ServiceContent[] = SERVICES.map((service) => {
    const text = TEXT[service.slug];
    if (!text) {
        throw new Error(`Missing English copy for service "${service.slug}"`);
    }
    return { slug: service.slug, number: service.number, iconId: service.iconId, ...text };
});

export function getServiceBySlugEn(slug: string): ServiceContent | undefined {
    return SERVICES_EN.find((service) => service.slug === slug);
}
