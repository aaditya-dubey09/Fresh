'use client'
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { items } from '@/lib/data/products';

const Circle = () => {
    const [activeId, setActiveId] = useState<number | null>(null);
    const [hoverId, setHoverId] = useState<number | null>(null);
    const [isLighthouseMode, setIsLighthouseMode] = useState(false);
    const [hasFallen, setHasFallen] = useState(false);
    const [orbitRadius, setOrbitRadius] = useState(300);

    const dragX = useMotionValue(0);
    const dragY = useMotionValue(0);
    const sectionRef = useRef<HTMLElement>(null);

    // Visual Constants
    const ACTIVATION_THRESHOLD = 80;

    // Derived state for the center content
    const displayedId = hoverId || activeId;
    const currentContent = items.find(item => item.id === displayedId) || {
        img: '/images/products/placeholder.png',
        title: 'Explore',
        desc: 'Drag the circle to discover more',
        price: ''
    };

    const handleDrag = () => {
        const x = dragX.get();
        const y = dragY.get();
        const distance = Math.hypot(x, y);

        // Once elements have fallen, they stay fallen
        if (distance > ACTIVATION_THRESHOLD && !hasFallen) {
            setIsLighthouseMode(true);
            setHasFallen(true);
        }
    };

    // Reset position when component unmounts
    useEffect(() => {
        const updateOrbitRadius = () => {
            if (window.innerWidth < 640) {
                setOrbitRadius(150);
                return;
            }

            if (window.innerWidth < 768) {
                setOrbitRadius(180);
                return;
            }

            if (window.innerWidth < 1024) {
                setOrbitRadius(220);
                return;
            }

            setOrbitRadius(300);
        };

        updateOrbitRadius();
        window.addEventListener('resize', updateOrbitRadius);

        return () => {
            dragX.set(0);
            dragY.set(0);
            window.removeEventListener('resize', updateOrbitRadius);
        };
    }, [dragX, dragY]);

    return (
        <section
            ref={sectionRef}
            id='circle'
            onClick={() => setActiveId(null)}
            onMouseLeave={() => setHoverId(null)}
            className='relative min-h-screen flex items-center justify-center overflow-visible py-24 sm:py-32 md:py-45'
        >
            {/* CIRCLE */}
            <motion.div
                drag
                style={{ x: dragX, y: dragY, backgroundImage: `url(${currentContent.img})` }}
                dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                dragElastic={0.1}
                dragMomentum={false}
                onDrag={handleDrag}
                whileDrag={{ scale: 1.05 }}
                dragTransition={{
                    power: 0.2,
                    timeConstant: 200,
                    modifyTarget: (target) => Math.round(target)
                }}
                className='relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing hover:shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-cover bg-center transition-all duration-300'
            >
                <div
                    className='text-center p-6 bg-radial from-black/70 to-transparent w-full h-full flex flex-col items-center justify-center transition-all duration-300 rounded-full'
                >
                    <div className='text-center p-6 w-full h-full flex flex-col items-center justify-center transition-all duration-300 rounded-full'>
                        <motion.div
                            key={currentContent.title}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className=''>
                                <h2 className='text-lg font-black text-amber-600 uppercase tracking-[0.2em]'>
                                    {currentContent.title}
                                </h2>
                                <p className='text-md text-amber-500/80 mt-2'>
                                    {currentContent.desc}
                                </p>
                                <p className='text-md text-amber-500/80 mt-2'>
                                    {currentContent?.price ? `$${currentContent?.price}/-` : ''}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* ORBITAL MODE (Only shows before elements fall) */}
                <AnimatePresence>
                    {!isLighthouseMode && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className='absolute inset-0'
                        >
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className='absolute left-1/2 top-1/2 bg-cover bg-center rounded-full'
                                    style={{
                                        transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-${orbitRadius}px)`, backgroundImage: `url(${item.img})`
                                    }}
                                >
                                    <motion.button
                                        onMouseEnter={() => setHoverId(item.id)}
                                        onMouseLeave={() => setHoverId(null)}
                                        onClick={() => setActiveId(item.id)}
                                        className={`pointer-events-auto h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-34 lg:w-34 rounded-full flex items-center justify-center transition-colors shadow-xl cursor-pointer group`}
                                    >
                                        <span className='opacity-0 group-hover:opacity-100 group-hover:bg-radial from-black/70 to-transparent group-hover:backdrop-blur-[1px] h-full w-full rounded-full flex items-center justify-center text-[10px] sm:text-[11px] md:text-[12px] text-amber-600 tracking-wider font-bold uppercase transition-opacity duration-300'>{item.title}</span>
                                    </motion.button>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Beams - Elements fixed at the bottom once fallen */}
            <AnimatePresence>
                {isLighthouseMode && hasFallen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className='absolute bottom-0 left-0 right-0 flex justify-center items-end pb-8 sm:pb-10 md:pb-12 gap-2 sm:gap-3 md:gap-4 pointer-events-none'
                    >
                        {items.map((item, index) => {

                            return (
                                <motion.div
                                    key={`beam-${item.id}`}
                                    initial={{ y: 100, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: 100, opacity: 0 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 120,
                                        damping: 14,
                                        delay: index * 0.05
                                    }}
                                    className='relative text-center'
                                >

                                    <motion.div
                                        whileHover={{ y: -10, scale: 1.05 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            console.log('Div clicked:', item.id);
                                            setActiveId(item.id);
                                        }}
                                        onMouseEnter={() => setHoverId(item.id)}
                                        onMouseLeave={() => setHoverId(null)}
                                        style={{ backgroundImage: `url(${item.img})` }}
                                        className='relative bg-cover bg-center rounded-t-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]'
                                    >
                                        <motion.button
                                            className={`pointer-events-auto w-18 h-24 sm:w-22 sm:h-30 md:w-28 md:h-36 lg:w-34 lg:h-42 rounded-t-full transition-all cursor-pointer flex flex-col items-center justify-end pb-3 sm:pb-4 md:pb-6
                                            ${activeId === item.id
                                                    ? 'bg-black/70 shadow-[0_0_30px_rgba(0,0,0,0.4)] border-t-2 border-black/50'
                                                    : 'hover:bg-black/50 border-t-2 border-transparent'}`}
                                        >
                                        </motion.button>
                                    </motion.div>
                                    <p className='text-[9px] sm:text-[10px] text-amber-950/90'>
                                        <span className={`text-[9px] sm:text-[10px] font-bold uppercase text-amber-600 ${activeId === item.id ? 'tracking-wider' : 'tracking-tighter'} `}>{item.title}</span> <br />
                                        {item.desc}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Circle;