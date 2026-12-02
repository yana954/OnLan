import type { BlogPost } from '@/content/blog';

export const BLOG_POSTS_EN: BlogPost[] = [
    {
        slug: 'fcl-vs-lcl',
        title: 'FCL or LCL: which to choose for sea freight',
        description:
            'FCL or LCL: how a full container differs from a shared one, when each format pays off and what data you need for an accurate delivery quote.',
        category: 'Sea freight',
        date: '2026-12-02',
        lead: 'FCL is a container used entirely by your cargo. LCL is shared freight, where you pay for the space your cargo takes in a common container.',
        serviceSlug: 'sea-container',
        sections: [
            {
                heading: 'When FCL makes sense',
                paragraphs: [
                    'Consider FCL (Full Container Load) when your cargo fills a large part of the container. The container is loaded at the shipper’s warehouse and sealed, so your goods are not handled together with someone else’s.',
                    'It suits large shipments, goods sensitive to damage and regular supplies where predictability matters.',
                ],
            },
            {
                heading: 'When LCL makes sense',
                paragraphs: [
                    'LCL (Less than Container Load) is for smaller shipments that do not fill a container. Your cargo is consolidated with other customers’ goods and then split up at the destination port.',
                    'You pay only for the space you use, but you need a time buffer: building and unpacking a shared container takes extra time.',
                ],
            },
            {
                heading: 'How to compare the cost',
                paragraphs: [
                    'Compare the whole delivery, not just the freight rate: port charges, transport to and from the port, customs clearance and transit time. The point at which FCL becomes cheaper than LCL depends on the rates at that moment, so the most reliable way is to ask for a quote for both options.',
                ],
            },
            {
                heading: 'What to prepare for a quote',
                paragraphs: ['To quote both formats quickly, gather the following:'],
                list: [
                    'cargo description, weight and volume',
                    'number of packages or pallets',
                    'city or port of departure and arrival',
                    'delivery terms in the contract (Incoterms)',
                    'whether customs clearance in Ukraine is needed',
                ],
            },
        ],
    },
    {
        slug: 'choose-transport-mode',
        title: 'Air, sea, rail or road: how to choose a delivery mode',
        description:
            'How to choose between air, sea, rail and road freight: what to weigh — deadline, weight, cargo value — and when a combined multimodal route makes sense.',
        category: 'Choosing a route',
        date: '2026-12-02',
        lead: 'There is no single best delivery mode. There is the one that best fits your cargo, deadline and budget.',
        serviceSlug: 'multimodal',
        sections: [
            {
                heading: 'How the modes differ',
                paragraphs: ['Each mode of transport has its own strength:'],
                list: [
                    'Air is the fastest but the most expensive, suited to urgent and high-value cargo.',
                    'Sea is economical for large volumes but takes longer.',
                    'Rail is a compromise between time and cost, common for containers from Asia.',
                    'Road offers flexible routes and door-to-door delivery, especially from Europe and within Ukraine.',
                ],
            },
            {
                heading: 'Three questions that help you choose',
                paragraphs: ['The answers usually narrow the choice down to one or two options right away:'],
                list: [
                    'When do you need the cargo, and how strict is the deadline?',
                    'What are the weight and volume, and how many shipments will there be?',
                    'How valuable or sensitive is the cargo: does it fear shocks, moisture or temperature changes?',
                ],
            },
            {
                heading: 'When a combined route is needed',
                paragraphs: [
                    'Sometimes one mode does not cover the whole way: for example, sea to a European port and then by truck to your warehouse. A multimodal shipment combines the legs into one scheme with a single point of responsibility for the route.',
                ],
            },
        ],
    },
    {
        slug: 'customs-documents-import',
        title: 'Documents for import customs clearance: the basic list',
        description:
            'Which documents are usually needed for import customs clearance: invoice, contract, transport documents, HS (UKT ZED) code. What to prepare before shipping.',
        category: 'Customs clearance',
        date: '2026-12-02',
        lead: 'The exact list depends on the goods, the country of departure and the customs regime. Below is the basic set to start from.',
        serviceSlug: 'customs',
        sections: [
            {
                heading: 'The basic document list',
                paragraphs: ['For most import shipments a customs broker needs:'],
                list: [
                    'the supplier’s commercial invoice',
                    'a packing list',
                    'a foreign trade contract or agreement',
                    'transport documents: CMR, bill of lading, air waybill (AWB) or rail consignment note',
                    'a certificate of origin, if you claim tariff preferences',
                    'permits or certificates for goods that require them',
                ],
            },
            {
                heading: 'Why the HS (UKT ZED) code matters',
                paragraphs: [
                    'The HS (UKT ZED) code determines duty and tax rates and possible requirements for the goods. A classification mistake can change the amount payable and delay clearance, so it is best to determine the code before the cargo is shipped.',
                ],
            },
            {
                heading: 'What to do before shipping',
                paragraphs: ['A few checks in advance save time at the border:'],
                list: [
                    'compare the invoice and the packing list: names, quantities, weights',
                    'ask the supplier for the full set of documents for the goods',
                    'agree the list and the HS (UKT ZED) code with your customs broker',
                ],
            },
        ],
    },
    {
        slug: 'incoterms-basics',
        title: 'Incoterms in plain words: EXW, FOB, CIF, DAP',
        description:
            'Incoterms in plain words: what EXW, FOB, CIF and DAP mean and who is responsible for transport, insurance and customs clearance at each stage.',
        category: 'Delivery terms',
        date: '2026-12-02',
        lead: 'Incoterms are international rules that define which party arranges and pays for delivery and at what point the risk passes to the buyer.',
        serviceSlug: 'sea-container',
        sections: [
            {
                heading: 'The four terms you meet most often',
                paragraphs: ['Short descriptions based on Incoterms 2020:'],
                list: [
                    'EXW — the seller hands over the goods at its own premises; everything after that, including export clearance, is arranged and paid for by the buyer.',
                    'FOB — the seller loads the goods on board the vessel at the port of departure; from then on the risk and the freight costs pass to the buyer. For sea and inland waterway transport only.',
                    'CIF — the seller pays freight and minimum insurance to the destination port, but the risk passes to the buyer once the goods are on board. For sea and inland waterway transport only.',
                    'DAP — the seller delivers the goods to the agreed place of destination, ready for unloading; import clearance and duties remain with the buyer.',
                ],
            },
            {
                heading: 'Why this matters for logistics',
                paragraphs: [
                    'The delivery term decides who orders the transport, who pays for each leg and who bears the risk in transit. That is why it should be agreed before the contract is signed, not after. Sometimes a simple change of term, for example from CIF to FOB, lets you organise the delivery yourself and optimise its cost.',
                ],
            },
            {
                heading: 'What to do if you are unsure',
                paragraphs: [
                    'Send us the draft contract or a pro forma invoice. We will suggest which term suits your route better and quote the delivery for several options.',
                ],
            },
        ],
    },
    {
        slug: 'oversized-cargo-data',
        title: 'Oversized cargo: what data is needed for a quote',
        description:
            'What data is needed to quote oversized cargo transport: dimensions, weight, drawings, addresses and loading conditions. Why accuracy matters.',
        category: 'Oversized cargo',
        date: '2026-12-02',
        lead: 'Oversized cargo exceeds the standard dimensions or weight of ordinary transport. That is why an accurate quote starts with accurate data.',
        serviceSlug: 'oversized',
        sections: [
            {
                heading: 'What to send for a quote',
                paragraphs: ['The more complete the data, the faster and more accurately we can select transport and a route:'],
                list: [
                    'length, width, height and weight including packaging or fastening',
                    'number of units and whether they can be disassembled for transport',
                    'photos, drawings or a technical specification',
                    'loading and unloading addresses, access and loading equipment on site',
                    'desired delivery dates',
                ],
            },
            {
                heading: 'Why the parameters matter so much',
                paragraphs: [
                    'Dimensions and weight determine the type of transport: a trailer, a low-loader or modular platforms. They also decide whether special permits and escort are needed, and they affect the route itself because of limits on bridges, heights and weights.',
                ],
            },
            {
                heading: 'What happens next',
                paragraphs: [
                    'Once we have the data, we select specialised transport, plan the route, arrange the required permits and, if needed, organise an escort. We agree the stages and terms with you along the way.',
                ],
            },
        ],
    },
];
