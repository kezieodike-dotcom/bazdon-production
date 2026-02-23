"use client";

import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface Partner {
    logoUrl: string;
    href: string;
}

interface ResponsiveHeroBannerProps {
    backgroundImageUrl?: string;
    badgeText?: string;
    badgeLabel?: string;
    title?: string;
    titleLine2?: string;
    description?: string;
    primaryButtonText?: string;
    primaryButtonHref?: string;
    secondaryButtonText?: string;
    secondaryButtonHref?: string;
    partnersTitle?: string;
    partners?: Partner[];
}

import ShaderBackground from './shader-background';

const ResponsiveHeroBanner: React.FC<ResponsiveHeroBannerProps> = ({
    badgeLabel = "New",
    badgeText = "First Commercial Flight to Mars 2026",
    title = "Journey Beyond Earth",
    titleLine2 = "Into the Cosmos",
    description = "Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable.",
    primaryButtonText = "Book Your Journey",
    primaryButtonHref = "#",
    secondaryButtonText = "Watch Launch",
    secondaryButtonHref = "#",
    partnersTitle = "Partnering with leading space agencies worldwide",
    partners = [
        { logoUrl: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=800&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=800&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=800&auto=format&fit=crop", href: "#" }
    ]
}) => {
    return (
        <section className="w-full isolate min-h-screen overflow-hidden relative bg-slate-950 flex flex-col items-center justify-center">
            {/* Background Shader */}
            <ShaderBackground />

            <div className="z-10 relative w-full">
                <div className="sm:pt-[120px] lg:pt-[160px] max-w-[1200px] mx-auto pt-[80px] px-6 md:px-[80px] pb-16 flex flex-col items-center text-center">
                    <div className="mx-auto max-w-[800px]">
                        {/* Badge */}
                        <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-white/5 px-3 py-1.5 ring-1 ring-white/10 backdrop-blur-md animate-fade-slide-in-1">
                            <span className="text-[12px] md:text-[14px] uppercase tracking-[0.2em] font-bold text-white/90 font-sans">
                                {badgeText}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-[40px] md:text-[56px] lg:text-[88px] leading-[1.1] font-bold text-white tracking-tight font-display animate-fade-slide-in-2 mb-6">
                            {title}
                            <br className="hidden sm:block" />
                            {titleLine2}
                        </h1>

                        {/* Description */}
                        <p className="text-[16px] md:text-[20px] leading-relaxed font-medium text-slate-200 max-w-[650px] mx-auto animate-fade-slide-in-3">
                            {description}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center mt-10 gap-4 animate-fade-slide-in-4">
                            <a
                                href={primaryButtonHref}
                                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-white transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                            >
                                <span className="relative z-10 font-bold">{primaryButtonText}</span>
                                <ArrowRight className="h-4 w-4 relative z-10 transition-transform group-hover:translate-x-1" />
                            </a>
                            <a
                                href={secondaryButtonHref}
                                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20"
                            >
                                {secondaryButtonText}
                            </a>
                        </div>
                    </div>

                    {/* Partners Section */}
                    <div className="mt-24 w-full">
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                            <div className="flex flex-col items-center md:items-start">
                                <span className="text-[28px] md:text-[32px] font-extrabold text-white tracking-tight">40,000+</span>
                                <span className="text-[12px] md:text-[14px] text-slate-400 font-bold uppercase tracking-widest">Active Users Worldwide</span>
                            </div>

                            <div className="h-14 w-[1px] bg-white/20 hidden md:block"></div>

                            <div className="flex flex-wrap justify-center gap-10 md:gap-14">
                                {partners.slice(0, 4).map((partner, index) => (
                                    <div
                                        key={index}
                                        className="w-[120px] h-[40px] bg-center bg-contain bg-no-repeat transition-all duration-300 hover:scale-110"
                                        style={{ backgroundImage: `url(${partner.logoUrl})` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResponsiveHeroBanner;
