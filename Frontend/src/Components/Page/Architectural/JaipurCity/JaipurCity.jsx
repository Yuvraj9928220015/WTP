import React from 'react';
import './JaipurCity.css';

export default function JaipurCity() {
    return (
        <div className="jc-landing-wrapper">

            {/* ── Hero ── */}
            <header className="jc-hero">
                <img src="/jaipur-city-banner.webp" alt="" />
            </header>

            {/* ── Profile ── */}
            <section className="jc-profile">
                <div className="jc-container jc-profile-grid">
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
                    <div className="jc-profile-sketch-zone">
                        <img
                            src="/new-photo-50.webp"
                            alt="Dr. Anoop Bartaria"
                            className="jc-sketch-img"
                        />
                    </div>
                </div>
            </section>

            {/* ── 3. Rajasthan Mandapam (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">01 / World Trade Park</span>
                        <h2 className="jc-heading">World Trade Park</h2>
                        <p className="jc-desc-para">
                            A celebration of Rajputana architecture blended with modern functionality.
                            The spaces are designed to evoke a sense of grandeur while remaining deeply rooted in the local context.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-55.webp" alt="Mandapam 1" />
                            <div className="jc-arch-caption">Exterior View</div>
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-57.webp" alt="Mandapam 2" />
                            <div className="jc-arch-caption">The Grand Hall</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. Detail / Sketch Section ── */}
            <section className="jc-detail-section jc-bg-light">
                <div className="jc-container jc-detail-grid">
                    <div>
                        <h3 className="jc-heading" style={{ fontSize: '24px' }}>Patrika gate Fountain</h3>
                        <p className="jc-desc-para">Integrating traditional craftsmanship with sustainable modern practices to create spaces that breathe.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <img src="/new-photo-3.webp" alt="Sketch" className="jc-sketch-img" style={{ maxWidth: '300px' }} />
                    </div>
                    <div>
                        <ul className="jc-detail-list">
                            <li><img src="https://cdn-icons-png.flaticon.com/512/8121/8121280.png" className="jc-detail-icon" alt="icon" /> Heritage Conservation</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/2928/2928929.png" className="jc-detail-icon" alt="icon" /> Sustainable Materials</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/5968/5968532.png" className="jc-detail-icon" alt="icon" /> Local Artisans</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── 5. World Trade Park (Dark Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">02 / peacock garden</span>
                        <h2 className="jc-heading">peacock garden</h2>
                        <p className="jc-desc-para">
                            A modern marvel in the heart of the city. Designing a commercial hub that respects the architectural language of Jaipur while providing world-class amenities.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-5.webp" alt="WTP 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-6.webp" alt="WTP 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-10.webp" alt="WTP 3" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 6. Patrika Gate (Light Background, 2 Images — FULL WIDTH) ── */}
            <section className="jc-gallery-section jc-bg-light">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">03 / PATRIKA GATE</span>
                        <h2 className="jc-heading">Teej ke Sawari</h2>
                        <p className="jc-desc-para">
                            A colorful gateway that captures the essence of Rajasthan's diverse culture. Every pillar tells a unique story of different regions.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    {/* grid-2 ab full width cover karega — no max-width constraint */}
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-15.webp" alt="Patrika 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-14.webp" alt="Patrika 2" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 7. Constitution Park (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-light" style={{ borderTop: '1px solid #dcd1c4' }}>
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">04 / Khole Ke Hanuman Ji </span>
                        <h2 className="jc-heading">Khole Ke Hanuman Ji </h2>
                        <p className="jc-desc-para">
                            Public spaces designed to inspire civic pride, merging monumental scale with intricate detailing accessible to the masses.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-17.webp" alt="Park 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-23.webp" alt="Park 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-24.webp" alt="Park 3" />
                        </div>
                    </div>
                </div>
            </section>


             {/* ── 8. Rajasthan Mandapam (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">01 / Panch batti</span>
                        <h2 className="jc-heading">Panch batti</h2>
                        <p className="jc-desc-para">
                            A celebration of Rajputana architecture blended with modern functionality.
                            The spaces are designed to evoke a sense of grandeur while remaining deeply rooted in the local context.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-32.webp" alt="Mandapam 1" />
                            <div className="jc-arch-caption">Exterior View</div>
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-33.webp" alt="Mandapam 2" />
                            <div className="jc-arch-caption">The Grand Hall</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. Detail / Sketch Section ── */}
            <section className="jc-detail-section jc-bg-light">
                <div className="jc-container jc-detail-grid">
                    <div>
                        <h3 className="jc-heading" style={{ fontSize: '24px' }}>Laxmi mandir underpass</h3>
                        <p className="jc-desc-para">Integrating traditional craftsmanship with sustainable modern practices to create spaces that breathe.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <img src="/new-photo-25.webp" alt="Sketch" className="jc-sketch-img" style={{ maxWidth: '300px' }} />
                    </div>
                    <div>
                        <ul className="jc-detail-list">
                            <li><img src="https://cdn-icons-png.flaticon.com/512/8121/8121280.png" className="jc-detail-icon" alt="icon" /> Heritage Conservation</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/2928/2928929.png" className="jc-detail-icon" alt="icon" /> Sustainable Materials</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/5968/5968532.png" className="jc-detail-icon" alt="icon" /> Local Artisans</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── 5. World Trade Park (Dark Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">02 / Hair Nitrite at Raj Mahal Circle</span>
                        <h2 className="jc-heading">Hair Nitrite at Raj Mahal Circle</h2>
                        <p className="jc-desc-para">
                            A modern marvel in the heart of the city. Designing a commercial hub that respects the architectural language of Jaipur while providing world-class amenities.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-27.webp" alt="WTP 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-28.webp" alt="WTP 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-29.webp" alt="WTP 3" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 6. Patrika Gate (Light Background, 2 Images — FULL WIDTH) ── */}
            <section className="jc-gallery-section jc-bg-light">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">03 / Kalbeliya Dance</span>
                        <h2 className="jc-heading">Kalbeliya Dance</h2>
                        <p className="jc-desc-para">
                            A colorful gateway that captures the essence of Rajasthan's diverse culture. Every pillar tells a unique story of different regions.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    {/* grid-2 ab full width cover karega — no max-width constraint */}
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-35.webp" alt="Patrika 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-36.webp" alt="Patrika 2" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 7. Constitution Park (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-light" style={{ borderTop: '1px solid #dcd1c4' }}>
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">04 / CONSTITUTION PARK</span>
                        <h2 className="jc-heading">CIVIC GRANDEUR</h2>
                        <p className="jc-desc-para">
                            Public spaces designed to inspire civic pride, merging monumental scale with intricate detailing accessible to the masses.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-38.webp" alt="Park 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-41.webp" alt="Park 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-42.webp" alt="Park 3" />
                        </div>
                    </div>
                </div>
            </section>

            {/*  */}

             {/* ── 3. Rajasthan Mandapam (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">01 / Residences</span>
                        <h2 className="jc-heading">Residences</h2>
                        <p className="jc-desc-para">
                            A celebration of Rajputana architecture blended with modern functionality.
                            The spaces are designed to evoke a sense of grandeur while remaining deeply rooted in the local context.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-48.webp" alt="Mandapam 1" />
                            <div className="jc-arch-caption">Exterior View</div>
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-49.webp" alt="Mandapam 2" />
                            <div className="jc-arch-caption">The Grand Hall</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. Detail / Sketch Section ── */}
            <section className="jc-detail-section jc-bg-light">
                <div className="jc-container jc-detail-grid">
                    <div>
                        <h3 className="jc-heading" style={{ fontSize: '24px' }}>Chokhi Dhani</h3>
                        <p className="jc-desc-para">Integrating traditional craftsmanship with sustainable modern practices to create spaces that breathe.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <img src="/new-photo-34.webp" alt="Sketch" className="jc-sketch-img" style={{ maxWidth: '300px' }} />
                    </div>
                    <div>
                        <ul className="jc-detail-list">
                            <li><img src="https://cdn-icons-png.flaticon.com/512/8121/8121280.png" className="jc-detail-icon" alt="icon" /> Heritage Conservation</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/2928/2928929.png" className="jc-detail-icon" alt="icon" /> Sustainable Materials</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/5968/5968532.png" className="jc-detail-icon" alt="icon" /> Local Artisans</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── 5. World Trade Park (Dark Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-dark">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">02 / Rajasthali</span>
                        <h2 className="jc-heading">Rajasthali</h2>
                        <p className="jc-desc-para">
                            A modern marvel in the heart of the city. Designing a commercial hub that respects the architectural language of Jaipur while providing world-class amenities.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-43.webp" alt="WTP 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-44.webp" alt="WTP 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-46.webp" alt="WTP 3" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 6. Patrika Gate (Light Background, 2 Images — FULL WIDTH) ── */}
            <section className="jc-gallery-section jc-bg-light">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">03 / Toran dwar</span>
                        <h2 className="jc-heading">Toran dwar</h2>
                        <p className="jc-desc-para">
                            A colorful gateway that captures the essence of Rajasthan's diverse culture. Every pillar tells a unique story of different regions.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    {/* grid-2 ab full width cover karega — no max-width constraint */}
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-63.webp" alt="Patrika 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-64.webp" alt="Patrika 2" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 7. Constitution Park (Light Background, 3 Images) ── */}
            <section className="jc-gallery-section jc-bg-light" style={{ borderTop: '1px solid #dcd1c4' }}>
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">04 / Patrika gate</span>
                        <h2 className="jc-heading">Patrika gate</h2>
                        <p className="jc-desc-para">
                            Public spaces designed to inspire civic pride, merging monumental scale with intricate detailing accessible to the masses.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    <div className="jc-arch-container grid-3">
                        <div className="jc-arch-card">
                            <img src="/new-photo-59.webp" alt="Park 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-60.webp" alt="Park 2" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-62.webp" alt="Park 3" />
                        </div>
                    </div>
                </div>
            </section>


             {/* ── 4. Detail / Sketch Section ── */}
            <section className="jc-detail-section jc-bg-light">
                <div className="jc-container jc-detail-grid">
                    <div>
                        <h3 className="jc-heading" style={{ fontSize: '24px' }}>Arjuna statue</h3>
                        <p className="jc-desc-para">Integrating traditional craftsmanship with sustainable modern practices to create spaces that breathe.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <img src="/new-photo-4.webp" alt="Sketch" className="jc-sketch-img" style={{ maxWidth: '300px' }} />
                    </div>
                    <div>
                        <ul className="jc-detail-list">
                            <li><img src="https://cdn-icons-png.flaticon.com/512/8121/8121280.png" className="jc-detail-icon" alt="icon" /> Heritage Conservation</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/2928/2928929.png" className="jc-detail-icon" alt="icon" /> Sustainable Materials</li>
                            <li><img src="https://cdn-icons-png.flaticon.com/512/5968/5968532.png" className="jc-detail-icon" alt="icon" /> Local Artisans</li>
                        </ul>
                    </div>
                </div>
            </section>

               {/* ── 6. Patrika Gate (Light Background, 2 Images — FULL WIDTH) ── */}
            <section className="jc-gallery-section jc-bg-light">
                <div className="jc-container jc-gallery-grid">
                    <div className="jc-gallery-text">
                        <span className="jc-section-label">03 / Amar Jawan Jyoti</span>
                        <h2 className="jc-heading">Amar Jawan Jyoti</h2>
                        <p className="jc-desc-para">
                            A colorful gateway that captures the essence of Rajasthan's diverse culture. Every pillar tells a unique story of different regions.
                        </p>
                        <a href="#view" className="jc-link-btn">VIEW PROJECT <span>→</span></a>
                    </div>
                    {/* grid-2 ab full width cover karega — no max-width constraint */}
                    <div className="jc-arch-container grid-2">
                        <div className="jc-arch-card">
                            <img src="/new-photo-67.webp" alt="Patrika 1" />
                        </div>
                        <div className="jc-arch-card">
                            <img src="/new-photo-68.webp" alt="Patrika 2" />
                        </div>
                    </div>
                </div>
            </section>

            
        </div>
    );
}