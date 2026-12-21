import React from "react";
import "./PatrikaGate.css";

const CornerSVG = () => (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M2 2 L2 14 M2 2 L14 2"
            stroke="#C9963A"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <path
            d="M6 6 L6 12 M6 6 L12 6"
            stroke="#C9963A"
            strokeWidth="1"
            strokeLinecap="round"
        />
        <circle cx="2" cy="2" r="2" fill="#C9963A" />
        <circle cx="14" cy="2" r="1.5" fill="#C9963A" fillOpacity="0.5" />
        <circle cx="2" cy="14" r="1.5" fill="#C9963A" fillOpacity="0.5" />
    </svg>
);

const OrnamentLine = () => (
    <div className="PatrikaGate-ornament-line">
        <div className="PatrikaGate-ornament-diamond" />
    </div>
);

/* ── Main gallery groups ── */
const galleryGroups = [
    [
        {
            id: "gc1",
            badge: "ART",
            img: "/patrikagate-4.webp",
            imgAlt: "Elegant Sculptures",
            title: "Rajput Valor",
            desc: "Symbolizing courage, honour, and the enduring spirit of Rajasthan’s royal legacy",
        },
        {
            id: "gc2",
            badge: "ICON",
            img: "/patrikagate-10.webp",
            imgAlt: "Guardian Elephants",
            title: "Royal Craftsmanship ",
            desc: "a magnificent showcase of Rajasthan’s extraordinary craftsmanship, sculptural detailing and ornamental frescoes",
        },
        {
            id: "gc3",
            badge: "EPIC",
            img: "/maills-new-image-7.webp",
            imgAlt: "Rajput Soldiers",
            title: "Decorative elephant",
            desc: "sculptures stand as symbols of power, dignity, prosperity, and ceremonial importance",
        },
    ],
    [
        {
            id: "gc4",
            badge: "FOLK",
            img: "/patrikagate-13.webp",
            imgAlt: "Festival and Folk Art",
            title: "Pink Sandstone Look",
            desc: "The natural hues of red, pink, yellow, and gold reflect Rajasthan’s royal legacy and timeless cultural artistry",
        },
        {
            id: "gc5",
            badge: "ART",
            img: "/maills-new-image-9.webp",
            imgAlt: "Elegant Sculptures",
            title: "Domes",
            desc: "The majestic domes crown the structure with regal grandeur, reflecting the timeless beauty and ceremonial spirit of Rajasthan’s royal architecture.",
        },
        {
            id: "gc6",
            badge: "ICON",
            img: "/maills-new-image-8.webp",
            imgAlt: "Guardian Elephants",
            title: "Ornamental Arches & Fresco Art",
            desc: "Every archway is adorned with intricate carvings, floral patterns, painted frescoes, and decorative motifs that celebrate Rajasthan’s rich artistic heritage. The detailing transforms each passage into a visual narrative of royal craftsmanship.",
        },
    ],
];

/* ── Story Behind the Gate Data ── */
const storyGroups = [
    [
        {
            id: "sg1",
            badge: "HISTORY",
            img: "/patrikagate-12.webp",
            imgAlt: "Grand Arches",
            title: "Royal Doorway",
            desc: "An elegant composition of carved wooden doors, floral ornamentation, and symbolic elephant motifs",
        },
        {
            id: "sg2",
            badge: "HERITAGE",
            img: "patrikagate-18.webp",
            imgAlt: "Architectural Wonder",
            title: "The Elegance of Stone Jali Craft",
            desc: "Intricately carved stone jali screens filter light beautifully into the interiors while showcasing the refined craftsmanship and geometric precision of traditional Rajasthani artisans.",
        },
        {
            id: "sg3",
            badge: "ART",
            img: "/patrikagate-16.webp",
            imgAlt: "Painted Stories",
            title: "Painted Narratives of Rajasthan",
            desc: "A vibrant celebration of Rajasthan’s artistic heritage, where intricate frescoes, floral motifs, and traditional jharokha architecture come together in a masterpiece of colour and craftsmanship.",
        },
    ]
];

const footerTags = ["Rajput Style", "Mughal Influence", "Rajasthani Heritage"];

const sectionBanners = [
    {
        id: "b1",
        eyebrow: "✦  ROYAL HERITAGE  ✦",
        heading: "Jharokhas",
        desc: "Gracefully projecting from the façade, the intricately carved jharokhas embody the elegance, symmetry, and royal craftsmanship of traditional Rajput architecture.",
        img: "/patrikagate-new-1.webp",
    },
    {
        id: "b2",
        eyebrow: "✦  MUGHAL INFLUENCE  ✦",
        heading: "Ornamental Arch Composition",
        desc: "A masterpiece of layered arches, floral frescoes, and intricate detailing that reflects the refined elegance of Rajasthan’s royal architectural heritage.",
        img: "/maills-new-image-10.webp",
    },
];

/* ── Gallery Card Component ── */
const GalleryCard = ({ badge, img, imgAlt, title, desc, isCenterHighlight }) => (
    <div className={`PatrikaGate-gallery-card${isCenterHighlight ? " PatrikaGate-gallery-card--center-highlight" : ""}`}>
        {isCenterHighlight ? (
            <>
                <div className="PatrikaGate-gallery-card-body PatrikaGate-gallery-card-body--top">
                    <div className="PatrikaGate-gallery-card-title">{title}</div>
                    <div className="PatrikaGate-gallery-card-desc">{desc}</div>
                </div>
                <img
                    className="PatrikaGate-gallery-card-img"
                    src={img}
                    alt={imgAlt}
                    loading="lazy"
                />
            </>
        ) : (
            <>
                <img
                    className="PatrikaGate-gallery-card-img"
                    src={img}
                    alt={imgAlt}
                    loading="lazy"
                />
                <div className="PatrikaGate-gallery-card-body">
                    <div className="PatrikaGate-gallery-card-title">{title}</div>
                    <div className="PatrikaGate-gallery-card-desc">{desc}</div>
                </div>
            </>
        )}
    </div>
);

const GroupBanner = ({ eyebrow, heading, desc, img }) => (
    <div className="PatrikaGate-group-banner">
        <div className="PatrikaGate-group-banner-overlay" />
        <div className="PatrikaGate-group-banner-img-wrap">
            <img src={img} alt={heading} loading="lazy" />
        </div>
    </div>
);

export default function PatrikaGate() {
    return (
        <div className="PatrikaGate">
            <div className="PatrikaGate-wrap">
                <div className="PatrikaGate-frame">

                    {/* ── Hero Banner ── */}
                    <section className="PatrikaGate-hero-zone">
                        <div className="PatrikaGate-banner-wrap">
                            <img src="/patrikagate-banner.webp" alt="Patrika Gate — Jaipur" />
                        </div>
                    </section>

                    <div className="PatrikaGate-divider-container">

                        {/* ── ART & CRAFT Divider ── */}
                        <div className="PatrikaGate-divider">
                            <div className="PatrikaGate-divider-inner">
                                <div className="PatrikaGate-divider-line" />
                                <div className="PatrikaGate-divider-motif">✦ &nbsp; ART &amp; CRAFT &nbsp; ✦</div>
                                <div className="PatrikaGate-divider-line" />
                            </div>
                        </div>

                        {/* ── Main Gallery Section ── */}
                        <section className="PatrikaGate-gallery">
                            <div className="PatrikaGate-gallery-label">
                                <OrnamentLine />
                                <h3>Craftsmanship &amp; Cultural Heritage</h3>
                                <OrnamentLine />
                            </div>

                            {galleryGroups.map((group, groupIdx) => (
                                <div key={`group-${groupIdx}`}>
                                    <div className="PatrikaGate-gallery-grid">
                                        {group.map((card, cardIdx) => (
                                            <GalleryCard
                                                key={card.id}
                                                {...card}
                                                isCenterHighlight={cardIdx === 1}
                                            />
                                        ))}
                                    </div>
                                    {groupIdx < sectionBanners.length && (
                                        <GroupBanner {...sectionBanners[groupIdx]} />
                                    )}
                                </div>
                            ))}

                            <div className="container-fluid">
                                <div className="row">
                                    <div className="col-6">
                                        <div className="PatrikaGate-gallery-Box-1">
                                            <img src="/patrikagate-14.webp" alt="Rajputana Design" />
                                            <div className="PatrikaGate-gallery-Box-section">
                                                <div className="PatrikaGate-gallery-card-title">Rajputana Design</div>
                                                <div className="PatrikaGate-gallery-card-desc">
                                                    Built in traditional Rajasthani style with grand arches (torans), domes, and symmetrical layout.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="PatrikaGate-gallery-Box-2">
                                            <img src="/maills-new-image-12.webp" alt="Cultural Storytelling" />
                                            <div className="PatrikaGate-gallery-Box-section">
                                                <div className="PatrikaGate-gallery-card-title">Cultural Storytelling</div>
                                                <div className="PatrikaGate-gallery-card-desc">
                                                    Paintings depict Rajasthan's history, traditions, festivals, and famous monuments
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── NEW SECTION: 3 Image Grid (Story Behind the Gate) ── */}
                        <section className="PatrikaGate-story-zone">
                            <div className="PatrikaGate-story-grid PatrikaGate-gallery-grid">
                                {storyGroups[0].map((card, cardIdx) => (
                                    <GalleryCard
                                        key={card.id}
                                        {...card}
                                        isCenterHighlight={cardIdx === 1}
                                    />
                                ))}
                            </div>
                        </section>

                        {/* ── Footer ── */}
                        <div className="PatrikaGate-footer-footer-section">
                            <footer className="PatrikaGate-footer">
                                <div className="PatrikaGate-footer-eyebrow">
                                    ✦ &nbsp; Jaipur, Rajasthan, India &nbsp; ✦
                                </div>
                                <h2 className="PatrikaGate-footer-heading">A Masterpiece of Art</h2>
                                <div className="PatrikaGate-footer-divider" />
                                <p className="PatrikaGate-footer-text">
                                    <em>Patrika Gate</em> stands as a testament to the{" "}
                                    <strong>rich cultural heritage of Rajasthan</strong>, welcoming
                                    visitors with its breathtaking beauty and intricate{" "}
                                    <strong>craftsmanship</strong>. A fusion of Rajput, Mughal and
                                    traditional Rajasthani styles, it remains an enduring symbol of
                                    artistic grandeur.
                                </p>
                                <div className="PatrikaGate-footer-tags">
                                    {footerTags.map((tag, i) => (
                                        <span key={tag}>
                                            <span className="PatrikaGate-footer-tag">{tag}</span>
                                            {i < footerTags.length - 1 && (
                                                <span className="PatrikaGate-footer-tag-sep"> &nbsp;✦&nbsp; </span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </footer>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}