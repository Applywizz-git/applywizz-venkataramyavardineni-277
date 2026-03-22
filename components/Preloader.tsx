'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const Preloader = () => {
    const preloaderRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                defaults: {
                    ease: 'power1.inOut',
                },
            });

            tl.to('.name-text span', {
                y: 0,
                stagger: 0.05,
                duration: 0.4,
            });

            tl.to('.slide-up-text', {
                autoAlpha: 1,
                duration: 0.5,
            }, '<0.2');

            tl.to('.preloader-item', {
                delay: 0.8,
                y: '100%',
                duration: 0.5,
                stagger: 0.1,
            })
                .to('.name-text', { autoAlpha: 0 }, '<0.2')
                .to(
                    preloaderRef.current,
                    {
                        autoAlpha: 0,
                    },
                    '<0.7',
                );
        },
        { scope: preloaderRef },
    );

    return (
        <div className="fixed inset-0 z-[6] flex" ref={preloaderRef}>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>

            <div className="name-text flex flex-col text-[15vw] lg:text-[150px] font-anton text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none overflow-hidden items-center">
                <div className="flex">
                    <span className="inline-block translate-y-full">R</span>
                    <span className="inline-block translate-y-full">A</span>
                    <span className="inline-block translate-y-full">M</span>
                    <span className="inline-block translate-y-full">Y</span>
                    <span className="inline-block translate-y-full">A</span>
                </div>
                <div className="flex text-primary text-xl tracking-[10px] mt-4 opacity-0 slide-up-text overflow-hidden">
                    <span className="inline-block translate-y-full">AI/ML ENGINEER</span>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
