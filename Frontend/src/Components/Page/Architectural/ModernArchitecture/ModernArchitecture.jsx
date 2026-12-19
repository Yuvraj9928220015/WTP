import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Clock, MapPin, Phone, Users, Maximize2, Star, ChevronLeft, ChevronRight, Menu, X, Facebook, Twitter, Instagram, Youtube, Rss, Mail } from 'lucide-react';
import "./ModernArchitecture.css";

const projectBlocks = [
    {
        sectionId: "rooms-1",
        luxuryId: "about",
        roomsTitle: "Residential Projects",
        rooms: [
            {
                id: 1,
                image: "/modern-architecture-new-image-11.webp",
                price: 29,
            },
            {
                id: 2,
                image: "/modern-architecture-new-image-12.webp",
                price: 39,
            },
            {
                id: 3,
                image: "/modern-architecture-new-image-14.webp",
                price: 49,
            },
        ],
        luxury: {
            img1: "/modern-architecture-new-image-13.webp",
            img2: "/modern-architecture-new-image-15.webp",
            title: "Spaces Designed Around Life",
            desc: "Homes that balance contemporary aesthetics with comfort, privacy and a strong connection to their surroundings. Our residential architecture focuses on creating refined, functional spaces shaped by natural light, proportion and everyday living. Each project is conceived as a distinctive response to its site, lifestyle and context",
        },
    },
    {
        sectionId: "rooms-2",
        luxuryId: "about-2",
        roomsTitle: "Commercial Projects",
        rooms: [
            {
                id: 4,
                image: "/modern-architecture-new-image-1.webp",
                price: 29,
            },
            {
                id: 5,
                image: "/modern-architecture-new-image-3.webp",
                price: 39,
            },
            {
                id: 6,
                image: "/modern-architecture-new-image-5.webp",
                price: 49,
            },
        ],
        luxury: {
            img1: "/modern-architecture-new-image-2.webp",
            img2: "/modern-architecture-new-image-4.webp",
            title: "Architecture That Drives Experience",
            desc: "Dynamic environments designed to strengthen identity, performance and interaction. From workplaces and retail destinations to large-scale commercial developments, our approach combines efficient planning with a strong architectural presence. The result is contemporary architecture that is purposeful, adaptable and memorable.",
        },
    },
    {
        sectionId: "rooms-3",
        luxuryId: "about-3",
        roomsTitle: "Public & Cultural Projects",
        rooms: [
            {
                id: 7,
                image: "/modern-architecture-new-image-6.webp",
                price: 29,
            },
            {
                id: 8,
                image: "/modern-architecture-new-image-7.webp",
                price: 39,
            },
            {
                id: 9,
                image: "/modern-architecture-new-image-10.webp",
                price: 49,
            },
        ],
        luxury: {
            img1: "/modern-architecture-new-image-9.webp",
            img2: "/modernarchitecture-new-6.webp",
            title: "Public & Cultural Projects",
            desc: "Spaces that connect communities, culture and collective experience Our public and cultural projects are designed with a sense of identity, accessibility and permanence. Architecture becomes a medium to celebrate context, encourage interaction and create meaningful landmarks for the city.",
        },
    },
];

export default function ModernArchitecture() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <div className="sh-root">

                {/* ── HERO ── */}
                <section className="sh-hero" id="home">
                    <img src="/slider-2.webp" alt="Modern Architecture Interior" className="sh-hero__img" />
                    <div className="sh-hero__overlay" />
                    <div className="sh-hero__content">
                        <p className="sh-hero__eyebrow">Architecture Studio</p>
                        <h1 className="sh-hero__title">
                            Modern<br />Architecture
                        </h1>
                        <p className="sh-hero__sub">
                            Modern Architecture is the right choice for clients who are searching for a combination of innovation, beauty, and timeless design.
                        </p>
                        <a href="#rooms" className="sh-hero__cta">EXPLORE WORK</a>
                    </div>
                </section>

                {/* ── INFO BAR ── */}
                <div className="sh-infobar">
                    <div className="sh-infobar__item">
                        <Clock size={26} className="sh-infobar__icon" />
                        <div>
                            <p className="sh-infobar__label">WORKING HOURS</p>
                            <p className="sh-infobar__val">Monday – Friday: 09:00 – 18:00</p>
                        </div>
                    </div>
                    <div className="sh-infobar__item">
                        <MapPin size={26} className="sh-infobar__icon" />
                        <div>
                            <p className="sh-infobar__label">STUDIO LOCATION</p>
                            <p className="sh-infobar__val">100 Design Ave, Jaipur, RJ</p>
                        </div>
                    </div>
                    <div className="sh-infobar__item">
                        <Phone size={26} className="sh-infobar__icon" />
                        <div>
                            <p className="sh-infobar__label">CLIENT SUPPORT</p>
                            <p className="sh-infobar__val">+91 98765 43210</p>
                        </div>
                    </div>
                </div>

                {/* ── OUR PROJECTS + LUXURY BLOCK — REPEATED 4 TIMES ── */}
                {projectBlocks.map((block, blockIndex) => (
                    <React.Fragment key={block.sectionId}>

                        {/* ── OUR ROOMS / PROJECTS ── */}
                        <section className="sh-rooms" id={block.sectionId}>
                            <div className="sh-rooms__bg" />
                            <div className="sh-rooms__inner">
                                <h2 className="sh-rooms__title">{block.roomsTitle}</h2>
                                <div className="sh-rooms__grid">
                                    {block.rooms.map((room, i) => (
                                        <div className="sh-room-card" key={room.id} style={{ animationDelay: `${i * 0.15}s` }}>
                                            <div className="sh-room-card__img-wrap">
                                                <img src={room.image} alt={room.title} className="sh-room-card__img" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* ── LUXURY BANNER ── */}
                        <div className="sh-luxury-container">
                            <section className="sh-luxury" id={block.luxuryId}>
                                <div className="sh-luxury__images">
                                    <div className="sh-luxury__img-wrap sh-luxury__img-wrap--1">
                                        <img src={block.luxury.img1} alt="Luxury space 1" />
                                    </div>
                                    <div className="sh-luxury__img-wrap sh-luxury__img-wrap--2">
                                        <img src={block.luxury.img2} alt="Luxury space 2" />
                                    </div>
                                </div>
                                <div className="sh-luxury__text">
                                    <h2 className="sh-luxury__title">{block.luxury.title}</h2>
                                    <div className="sh-luxury__divider" />
                                    <p className="sh-luxury__desc">{block.luxury.desc}</p>
                                    <a href="#contact" className="sh-luxury__cta">
                                        BOOK CONSULTATION <ArrowRight size={14} />
                                    </a>
                                </div>
                            </section>
                        </div>

                    </React.Fragment>
                ))}

                {/* ── FOOTER ──*/}

            </div>
        </>
    );
}