import React, { useState, useEffect, useCallback } from 'react';
import './Amritsar.css';

const SectionHeading = ({ text, dark }) => {
    return (
        <div className={`kota-section-heading ${dark ? 'kota-heading-dark' : ''}`}>
            <h2>{text}</h2>
        </div>
    );
};

const SliderControls = ({ current, total, onPrev, onNext, onDot }) => {
    return (
        <div className="kota-slider-controls">
            <button onClick={onPrev} className="kota-slider-btn kota-prev-btn">
                Prev
            </button>
            <button onClick={onNext} className="kota-slider-btn kota-next-btn">
                Next
            </button>
        </div>
    );
};

// ── Slider Data ──
const slides = [
    {
        id: 1,
        oldImage: "/kota-image-11.webp",
        newImage: "/kota-image-10.webp",
        oldLabel: "Earlier",
        newLabel: "Now",
        oldPoints: ["No Effective Flood Control Mechanism"],
        newPoints: ["Flood Control with World Class Riverfront"],
    },
    {
        id: 2,
        oldImage: "/kota-image-13.webp",
        newImage: "/kota-image-12.webp",
        oldLabel: "Earlier",
        newLabel: "Now",
        oldPoints: ["Unutilised ghats"],
        newPoints: ["Emerging Tourism & Cultural Destination"],
    },
    {
        id: 3,
        oldImage: "/kota-image-14.webp",
        newImage: "/kota-image-15.webp",
        oldLabel: "Earlier",
        newLabel: "Now",
        oldPoints: ["Improper Traffic Management"],
        newPoints: ["India's First Traffic light free city"],
    },
    {
        id: 4,
        oldImage: "/kota-image-16.webp",
        newImage: "/kota-image-17.webp",
        oldLabel: "Earlier",
        newLabel: "Now",
        oldPoints: ["Limited Public Spaces & Obsolete infrastructure"],
        newPoints: ["Modern Flyovers & Underpasses"],
    },
];

const streetShowItems = [
    {
        id: 9,
        images: ["/amritsar-new-2.webp"],
        title: "Street Food Trail",
        desc: "From kulchas to lassi — the flavours that define everyday life around the shrine.",
    },
    {
        id: 10,
        images: ["/amritsar-new-3.webp"],
        title: "Living Heritage",
        desc: "Old havelis and bustling streets that carry the soul of the walled city forward.",
    },
    {
        id: 2,
        images: [
            "/amritsar-new-7.webp",
            "/amritsar-new-6.webp",
            "/amritsar-new-8.webp",
        ],
        title: "Bustling Bazaars",
        desc: "Narrow lanes of Guru Bazaar alive with colour, spice and centuries-old trade.",
    },
    {
        id: 9,
        images: ["/amritsar-new-4.webp"],
        title: "Street Food Trail",
        desc: "From kulchas to lassi — the flavours that define everyday life around the shrine.",
    },
    {
        id: 10,
        images: ["/amritsar-new-5.webp"],
        title: "Living Heritage",
        desc: "Old havelis and bustling streets that carry the soul of the walled city forward.",
    },
    {
        id: 4,
        images: [
            "/amritsar-new-11.webp",
            "/amritsar-new-10.webp",
            "/amritsar-new-9.webp",
        ],
        title: "Evening Parikrama",
        desc: "Pilgrims circling the sanctum as the marble walkway glows under the setting sun.",
    },
    {
        id: 5,
        images: ["/amritsar-new-12.webp"],
        title: "Street Food Trail",
        desc: "From kulchas to lassi — the flavours that define everyday life around the shrine.",
    },
    {
        id: 6,
        images: ["/amritsar-new-13.webp"],
        title: "Living Heritage",
        desc: "Old havelis and bustling streets that carry the soul of the walled city forward.",
    },
    {
        id: 7,
        images: ["/amritsar-new-16.webp"],
        title: "The Great Langar",
        desc: "One of the world's largest community kitchens, serving thousands every single day.",
    },
    {
        id: 8,
        images: ["/amritsar-new-17.webp"],
        title: "Evening Parikrama",
        desc: "Pilgrims circling the sanctum as the marble walkway glows under the setting sun.",
    },
    {
        id: 9,
        images: ["/amritsar-new-18.webp"],
        title: "Street Food Trail",
        desc: "From kulchas to lassi — the flavours that define everyday life around the shrine.",
    },
    {
        id: 10,
        images: ["/amritsar-new-19.webp"],
        title: "Living Heritage",
        desc: "Old havelis and bustling streets that carry the soul of the walled city forward.",
    },
];

// ── Main Component ──
export default function Amritsar() {
    const [current, setCurrent] = useState(0);
    const [animClass, setAnimClass] = useState('');
    const [activeStreet, setActiveStreet] = useState(null);

    const safePrev = useCallback(() => {
        setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1));
    }, []);

    const safeNext = useCallback(() => {
        setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    }, []);

    const jumpTo = useCallback((index) => {
        setCurrent(index);
    }, []);

    useEffect(() => {
        setAnimClass('kota-slider--animate');
        const timer = setTimeout(() => {
            setAnimClass('');
        }, 500);
        return () => clearTimeout(timer);
    }, [current]);

    const slide = slides[current];

    return (
        <>
            <div className="jc-landing-wrapper">

                {/* ── Hero ── */}
                <header className="jc-hero">
                    <img src="/banner_amrtisar.webp" alt="" />
                </header>

                {/* ── Profile ── */}

                <section className="jc-profile">
                    <span className="jc-section-label-light street-label-center">A GLIMPSE OF THE HOLY CITY</span>
                    <SectionHeading text="Amritsar: The Golden Temple Street Show" dark={true} />
                    <p className="jc-desc-para street-intro">
                        Beyond the shrine lies a living city — golden domes, bustling bazaars and the
                        warmth of the world's largest free kitchen. A street-level journey through
                        Amritsar's sights, sounds and soul.
                    </p>
                    <div id='jc-container-profile' className="jc-container jc-profile-grid">
                        <div className="jc-profile-bio">
                            <span className="jc-section-label">THE ARCHITECT</span>
                            <h2 className="jc-profile-name">DR. ANOOP BARTARIA</h2>
                            <p className="jc-desc-para">
                                With a deep understanding of context, culture, and craft, Dr. Anoop Bartaria
                                has been shaping the architectural landscape of Jaipur for over two decades.
                                His vision lies in creating timeless, sustainable, and people-centric spaces.
                            </p>
                            <a href="#about" className="jc-link-btn">KNOW MORE <span>→</span></a>
                        </div>
                        <div id='jc-profile-image-zone' className="jc-profile-image-zone">
                            <img
                                src="/new-jallianwala-bagh.webp"
                                alt="Dr. Anoop Bartaria"
                                className="jc-image-img"
                            />
                        </div>
                    </div>
                </section>

                {/* ── Street Show: Amritsar Golden Temple ── */}
                <section className="street-show-section">
                    <div className="street-bg-glow street-bg-glow--left" />
                    <div className="street-bg-glow street-bg-glow--right" />

                    <div className="jc-container">

                        <div className="street-show-grid">
                            {streetShowItems.map((item) => {
                                const isCollage = item.images.length > 1;

                                return (
                                    <div
                                        key={item.id}
                                        className={`street-card ${isCollage ? 'street-card--collage' : ''} ${activeStreet === item.id ? 'street-card--active' : ''}`}
                                        onMouseEnter={() => setActiveStreet(item.id)}
                                        onMouseLeave={() => setActiveStreet(null)}
                                    >
                                        {isCollage ? (
                                            /* ── 3-image Collage Layout (main + 2 stacked) ── */
                                            <div className="street-card-collage-wrap">
                                                <div className="street-collage-main">
                                                    <img
                                                        src={item.images[0]}
                                                        alt={item.title}
                                                        className="street-card-img"
                                                    />
                                                    <div className="street-card-overlay" />
                                                </div>
                                                <div className="street-collage-side">
                                                    <div className="street-collage-sub">
                                                        <img
                                                            src={item.images[1]}
                                                            alt={`${item.title} 2`}
                                                            className="street-card-img"
                                                        />
                                                        <div className="street-card-overlay" />
                                                    </div>
                                                    <div className="street-collage-sub">
                                                        <img
                                                            src={item.images[2]}
                                                            alt={`${item.title} 3`}
                                                            className="street-card-img"
                                                        />
                                                        <div className="street-card-overlay" />
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            /* ── Single Image Layout (original) ── */
                                            <div className="amritsar-street-card-img-wrap">
                                                <img
                                                    src={item.images[0]}
                                                    alt={item.title}
                                                    className="street-card-img"
                                                />
                                                <div className="street-card-overlay" />
                                            </div>
                                        )}

                                        <div className="street-card-info">
                                            <h3 className="street-card-title">{item.title}</h3>
                                            <p className="street-card-desc">{item.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

            </div>
        </>
    );
}