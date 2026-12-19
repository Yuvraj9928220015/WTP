// News.jsx
import React, { useState, useEffect, useRef } from 'react';
import './News.css';

export default function News() {
    const sections = [
        {
            id: 1,
            title: "Latest Updates",
            images: [
                `/news-a1.webp`,
                `/news-a2.webp`,
                `/news-a3.webp`,
                `/news-a4.webp`,
                `/news-a5.webp`
            ]
        },
        {
            id: 2,
            title: "Featured Stories",
            images: [
                `/news-b1.webp`,
                `/news-b2.webp`,
                `/news-b3.webp`,
                `/news-b4.webp`,
                `/news-b5.webp`
            ]
        },
        {
            id: 3,
            title: "Special Coverage",
            images: [
                `/news-c1.webp`,
                `/news-c2.webp`
            ]
        },
        {
            id: 4,
            title: "Event Highlights",
            images: [
                `/news-d1.webp`,
                `/news-d2.webp`
            ]
        },
        {
            id: 5,
            title: "Press Release",
            images: [
                `/news-d1.webp`
            ]
        },
        {
            id: 6,
            title: "Announcements",
            images: [
                `/news-e.webp`
            ]
        },
        {
            id: 7,
            title: "Gallery",
            images: [
                `/news-f.webp`,
            ]
        },
        {
            id: 8,
            title: "Media Coverage",
            images: [
                `/news-g1.webp`,
                `/news-g2.webp`,
                `/news-g3.webp`,
                `/news-g4.webp`
            ]
        },
        {
            id: 9,
            title: "Spotlight",
            images: [
                `/news-h.webp`
            ]
        },
        {
            id: 10,
            title: "Archive",
            images: [
                `/news-i.webp`
            ]
        },
        {
            id: 11,
            title: "Photo Stories",
            images: [
                `/news-j1.webp`,
                `/news-j2.webp`,
                `/news-j3.webp`,
                `/news-j4.webp`
            ]
        }
    ];

    return (
        <>
            <div className="news-page">
                {/* Banner Section */}
                <div className="banner-section">
                    <img
                        src="/illuminations.banner.webp"
                        alt="News Banner"
                        className="banner-image"
                    />
                    <div className="banner-overlay">
                        <div className="banner-content">
                            <h1 className="banner-title">News & Updates</h1>
                            <p className="banner-subtitle">Stay informed with our latest stories</p>
                        </div>
                    </div>
                </div>

                {/* Slider Grid Section */}
                <div className="slider-sections-container">
                    <div className="container-fluid">
                        <div className="slider-grid">
                            {sections.map((section) => (
                                <SliderBox key={section.id} section={section} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function SliderBox({ section }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (!isPaused && section.images.length > 1) {
            intervalRef.current = setInterval(() => {
                setCurrentIndex((prevIndex) =>
                    (prevIndex + 1) % section.images.length
                );
            }, 4000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPaused, section.images.length]);

    const handleMouseEnter = () => {
        setIsPaused(true);
    };

    const handleMouseLeave = () => {
        setIsPaused(false);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % section.images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? section.images.length - 1 : prevIndex - 1
        );
    };

    return (
        <>
            <div
                className={`slider-box ${isLoaded ? 'loaded' : ''}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div className="slider-wrapper">
                    {/* Images */}
                    {section.images.map((image, index) => (
                        <div
                            key={index}
                            className={`slider-image-container ${currentIndex === index ? 'active' : ''
                                }`}
                        >
                            <img
                                src={image}
                                alt={`${section.title} - Slide ${index + 1}`}
                                className="slider-image"
                                onLoad={() => setIsLoaded(true)}
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/800x600/e0e0e0/666666?text=Image+Not+Available';
                                }}
                            />
                            <div className="image-overlay"></div>
                        </div>
                    ))}

                    {/* Navigation Arrows */}
                    {section.images.length > 1 && (
                        <>
                            <button
                                className="nav-arrow nav-arrow-left"
                                onClick={prevSlide}
                                aria-label="Previous slide"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>
                            <button
                                className="nav-arrow nav-arrow-right"
                                onClick={nextSlide}
                                aria-label="Next slide"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </>
                    )}

                    {/* Section Info Badge */}
                    <div className="section-badge">
                        <span className="badge-number">#{section.id}</span>
                        <span className="badge-title">{section.title}</span>
                    </div>

                    {/* Slider Indicators */}
                    {section.images.length > 1 && (
                        <div className="slider-indicators">
                            {section.images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`indicator ${currentIndex === index ? 'active' : ''}`}
                                    aria-label={`Go to slide ${index + 1}`}
                                >
                                    <span className="indicator-progress"></span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}