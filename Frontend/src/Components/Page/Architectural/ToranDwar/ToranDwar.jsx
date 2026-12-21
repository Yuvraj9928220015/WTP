import React from 'react';
import './ToranDwar.css';

export default function ToranDwar() {
    return (
        <>
            <div className="toran-container">

                <div className="toran-banner">
                    <img src="/torandwar-banner-1.webp" alt="Toran Dwar Banner" />
                </div>

                <div className="infographic-wrapper">

                    <div className="info-header-row top-header-row">
                        <div className="header-item">
                            <h2 className="header-title">
                                <span className="ornament">✦</span> Arches <span className="ornament">✦</span>
                            </h2>
                            <p className="header-sub">Modern Homage to Ancient Torana Gates</p>
                        </div>
                        <div className="header-spacer" />
                        <div className="header-item right-align">
                            <h2 className="header-title">
                                <span className="ornament">✦</span> Finials (kalash) <span className="ornament">✦</span>
                            </h2>
                            <p className="header-sub">Beautiful Domes on Either Side</p>
                        </div>
                    </div>

                    <div className="top-features-grid">

                        <div className="feature-card card-historical">
                            <div className="img-wrapper">
                                <img src="torandwar-new-1.webp" alt="Ancient Torana Gate" />
                            </div>
                        </div>

                        <div className="feature-card card-main-gate">
                            <div className="img-wrapper">
                                <img src="torandwar-new-6.webp" alt="Main Toran Dwar Gate" />
                            </div>
                        </div>

                    </div>


                    <div className="collage-strip-sec">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-12">
                                    <div className="Toran-collage-card Toran-collage-card--sm">
                                        <div className="collage-overlay-top">
                                            <span className="collage-tag">— Sculpted Details —</span>
                                            <span className="collage-sub">Lotus Motifs &amp; Floral Patterns</span>
                                        </div>
                                        <div className="collage-img-wrap">
                                            <img
                                                src="torandwar-new-4.webp"
                                                alt="Lotus Carvings"
                                            />
                                        </div>
                                        <span className="collage-bottom-label">— Ornate Pillers —</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    <div className="ornamental-divider">
                        <span className="divider-line" />
                        <span className="divider-diamond">◆</span>
                        <span className="divider-line" />
                    </div>

                    <div className="collage-strip">

                        <div className="Toran-collage-card Toran-collage-card--md">
                            <div className="collage-img-wrap">
                                <img
                                    src="torandwar-new-5.webp"
                                    alt="Regal Elephants"
                                />
                            </div>
                            <span className="collage-bottom-label">— Oranametation on Arches —</span>
                        </div>

                        <div className="Toran-collage-card Toran-collage-card--tall">
                            <div className="collage-img-wrap">
                                <img
                                    src="torandwar-new-2.webp"
                                    alt="Blessing Ganesha"
                                />
                            </div>
                            <span className="collage-bottom-label">— Chhataris —</span>
                        </div>
                    </div>

                    <div className="collage-strip-sec">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-12">
                                    <div className="Toran-collage-card Toran-collage-card--sm">
                                        <div className="collage-overlay-top">
                                            <span className="collage-tag">— Sculpted Details —</span>
                                            <span className="collage-sub">Lotus Motifs &amp; Floral Patterns</span>
                                        </div>
                                        <div className="collage-img-wrap">
                                            <img
                                                src="torandwar-new-3.webp"
                                                alt="Lotus Carvings"
                                            />
                                        </div>
                                        <span className="collage-bottom-label">—  Vases —</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="collage-strip-sec-content">
                        <div className="collage-strip-sec-content-title">
                            <div className="collage-strip-sec-line"></div>
                            A Symbol of Heritage & Splendor
                            <div className="collage-strip-sec-line"></div>
                        </div>
                        <div className="collage-strip-sec-content-des">Toran Dwar Jaipur stands as a stunning blend of tradition and modernity, drawing inspiration from India’s <br /> rich past to create an iconic landmark for the Pink City.</div>
                    </div>
                </div>
            </div>
        </>
    );
}