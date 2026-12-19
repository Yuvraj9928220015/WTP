import React from 'react';
import './CityPark.css';

import imgConstitution from '/city-park-new-8.webp';
import imgFountainTop from '/city-park-new-1.webp';
import imgArcher from '/city-park-new-10.webp';
import imgWalkway from '/city-park-new-9.webp';
import imgFountainNight from '/city-park-new-2.webp';
import imgRoadway from '/city-park-new-7.webp';
import imgPalaceNight from '/city-park-new-6.webp';
import imgHeritageRed from '/city-park-new-11.webp';
import imgModernGlass from '/city-park-new-12.webp';
import imgPalaceTwilight from '/city-park-new-15.webp';
import imgCommercialBlue from '/city-park-new-13.webp';
import imgCommercialGold from '/city-park-new-14.webp';
import imgMallFront from '/city-park-new-19.webp';
import imgPillars from '/city-park-new-21.webp';
import imgKrishna from '/city-park-new-23.webp';
import imgSaints from '/city-park-new-24.webp';
import imgHelipadBldg from '/city-park-new-26.webp';
import imgCurveBldg from '/city-park-new-27.webp';
import imgTwinBldg from '/city-park-new-25.webp';


import imgCommercialBlue1 from '/city-park-new-28.webp';
import imgCommercialGold2 from '/city-park-new-16.webp';
import imgCommercialGold5 from '/city-park-new-35.webp';
import imgMallFront3 from '/city-park-new-38.webp';
import imgPillars4 from '/city-park-new-39.webp';
import imgKrishna5 from '/city-park-new-40.webp';
import imgSaints6 from '/city-park-new-41.webp';
import imgHelipadBldg7 from '/city-park-new-42.webp';
import imgCurveBldg8 from '/city-park-new-43.webp';
import imgTwinBldg9 from '/city-park-new-25.webp';

/* ── Reusable image card with hover overlay ── */
function Card({ src, alt, title, desc, className = '' }) {
    return (
        <div className={`image-card ${className}`}>
            <img src={src} alt={alt} />
            <div className="overlay">
                <h3 className="overlay-title">{title}</h3>
                {desc && <p className="overlay-desc">{desc}</p>}
            </div>
        </div>
    );
}

export default function CityPark() {
    return (
        <div className="city-park-layout">

            {/* ── TOP BANNER ── */}
            <header className="city-park-banner">
                <img src="/city-park-banner.webp" alt="" />
            </header>

            <div className="section-block-container">
                <section className="section-block">
                    <div className="grid-layout type-1">
                        <Card
                            className="tall-card"
                            src={imgConstitution}
                            alt="Constitution of India"
                            title="Lion Fountain"
                            desc="A tribute to India's founding document displayed at the heritage park"
                        />
                        <Card
                            src={imgFountainTop}
                            alt="Fountain Aerial View"
                            title="Canal"
                            desc="Stunning overhead perspective of the iconic park fountain"
                        />
                        <Card
                            src={imgArcher}
                            alt="The Archer Statue"
                            title="Save the Earth Fountain"
                            desc="A celebrated bronze sculpture symbolising focus and precision"
                        />
                    </div>
                </section>

                <section className="section-block">
                    <div className="grid-layout type-2">
                        <Card
                            className="long-vertical"
                            src={imgWalkway}
                            alt="Public Walkway"
                            title="Lion Fountain"
                            desc="Tree-lined pedestrian promenade connecting civic landmarks"
                        />
                        <Card
                            src={imgFountainNight}
                            alt="Fountain at Night"
                            title="Peacock Fountain"
                            desc="Dramatic night-time illumination of the central fountain"
                        />
                        <Card
                            src={imgRoadway}
                            alt="City Road Infrastructure"
                            title="Duck Pond"
                            desc="Modern six-lane boulevard designed for high-volume city traffic"
                        />
                    </div>
                </section>

                <section className="section-block">
                    <Card
                        className="full-width-card"
                        src={imgPalaceNight}
                        alt="Grand Heritage Palace Night"
                        title="Glass House"
                        desc="The magnificent palace resort illuminated in golden light after dusk"
                    />

                    <div className="grid-layout type-3">
                        <Card
                            src={imgHeritageRed}
                            alt="Red Heritage Building"
                            title="Kids Play Area"
                            desc="Rajasthani sandstone architecture blending tradition with grandeur"
                        />
                        <Card
                            src={imgModernGlass}
                            alt="Modern Corporate Glass Office"
                            title="Open Gym"
                            desc="Contemporary glass-and-steel corporate headquarters in the business district"
                        />
                    </div>

                    <Card
                        className="full-width-card mt"
                        src={imgPalaceTwilight}
                        alt="Palace Resort at Twilight"
                        title="Scrap Fountain"
                        desc="Soft twilight hues cascade across the opulent heritage resort facade"
                    />
                </section>

                <section className="section-block">
                    <div className="grid-layout type-3">
                        <Card
                            src={imgCommercialBlue}
                            alt="Blue Glass Commercial Tower"
                            title="Inverted Pyramid 3D projection show"
                            desc="Sleek sapphire-toned high-rise anchoring the financial corridor"
                        />
                        <Card
                            src={imgCommercialGold}
                            alt="Golden Pavilion Tower"
                            title="Inverted Pyramid"
                            desc="Award-winning mixed-use tower with a gilded crown canopy"
                        />
                    </div>

                    <Card
                        className="full-width-card mt"
                        src={imgMallFront}
                        alt="Grand Luxury Mall Facade"
                        title="Cafeteria"
                        desc="The city's premier shopping destination with an iconic neo-classical facade"
                    />
                </section>

                <section className="section-block">
                    <div className="grid-layout type-4">
                        <Card
                            src={imgPillars}
                            alt="Intricate Palace Arches"
                            title="Resting Places"
                            desc="Intricately carved arches that stand as a testament to Mughal craftsmanship"
                        />
                        <Card
                            src={imgKrishna}
                            alt="Lord Krishna Statue"
                            title="Resting Places"
                            desc="A towering devotional statue of Lord Krishna in the city's spiritual precinct"
                        />
                        <Card
                            src={imgSaints}
                            alt="Sacred Assembly Statues"
                            title="Sculptures around the park"
                            desc="Sculptural ensemble honouring revered saints of the region"
                        />
                    </div>
                </section>

                <section className="section-block">
                    <div className="grid-layout type-5">
                        <Card
                            className="helipad-card"
                            src={imgHelipadBldg}
                            alt="Hospital Tower with Helipad"
                            title="Sculptures around the park"
                            desc="State-of-the-art medical tower with rooftop helipad for emergency services"
                        />
                        <div className="right-sub-grid">
                            <Card
                                src={imgCurveBldg}
                                alt="Curved Glass Medical Center"
                                title="Sculptures around the park"
                                desc="Organically shaped outpatient wing designed for natural light and healing"
                            />
                            <Card
                                src={imgTwinBldg}
                                alt="Twin Block Medical Complex"
                                title="Sculptures around the park"
                                desc="Dual-tower specialty hospital campus with integrated diagnostic facilities"
                            />
                        </div>
                    </div>
                </section>

                {/*  */}

                <section className="section-block">
                    <div className="grid-layout type-3">
                        <Card
                            src={imgCommercialBlue1}
                            alt="Blue Glass Commercial Tower"
                            title="Blue Glass Tower"
                            desc="Sleek sapphire-toned high-rise anchoring the financial corridor"
                        />
                        <Card
                            src={imgCommercialGold2}
                            alt="Golden Pavilion Tower"
                            title="Golden Pavilion Tower"
                            desc="Award-winning mixed-use tower with a gilded crown canopy"
                        />
                    </div>

                    <Card
                        className="full-width-card mt"
                        src={imgCommercialGold5}
                        alt="Grand Luxury Mall Facade"
                        title="Kinetic Tower"
                        desc="The city's premier shopping destination with an iconic neo-classical facade"
                    />
                </section>

                <section className="section-block">
                    <div className="grid-layout type-4">
                        <Card
                            src={imgMallFront3}
                            alt="Intricate Palace Arches"
                            title="Palace Arches"
                            desc="Intricately carved arches that stand as a testament to Mughal craftsmanship"
                        />
                        <Card
                            src={imgPillars4}
                            alt="Lord Krishna Statue"
                            title="Lord Krishna"
                            desc="A towering devotional statue of Lord Krishna in the city's spiritual precinct"
                        />
                        <Card
                            src={imgKrishna5}
                            alt="Sacred Assembly Statues"
                            title="Sacred Assembly"
                            desc="Sculptural ensemble honouring revered saints of the region"
                        />
                    </div>
                </section>

                <section className="section-block">
                    <div className="grid-layout type-1">
                        <Card
                            src={imgSaints6}
                            alt="Fountain Aerial View"
                            title="Fountain Aerial View"
                            desc="Stunning overhead perspective of the iconic park fountain"
                        />
                        <Card
                            src={imgCurveBldg8}
                            alt="The Archer Statue"
                            title="The Archer Statue"
                            desc="A celebrated bronze sculpture symbolising focus and precision"
                        />
                        <Card
                            className="tall-card"
                            src={imgHelipadBldg7}
                            alt="Constitution of India"
                            title="Constitution of India"
                            desc="A tribute to India's founding document displayed at the heritage park"
                        />
                    </div>
                </section>
            </div>

        </div>
    );
}