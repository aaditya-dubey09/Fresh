import React from 'react'
import { motion } from "framer-motion";
import Image from "next/image";

export const SectionHeader = ({ tag, txt1, txt2, txt3 }: { tag: string; txt1: string; txt2: string; txt3: string }) => {
    return (
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-12 z-1 lg:gap-32">
            <motion.span
                className="section-eyebrow bg-gradient-to-t from-[#2d5a27]/15 to-transparent w-fit shrink-0"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
            >
                <Image
                    src="/images/strawberry.png?v=20260421"
                    alt="Fresh strawberry"
                    width={20}
                    height={20}
                    className="object-contain drop-shadow-lg"
                />
                {tag}
            </motion.span>

            <motion.div
                className="text-3xl sm:text-4xl md:text-5xl text-[#1b3617] leading-tight flex-1"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
                        <span className="inline-flex flex-wrap items-center gap-1">
                            <span>{txt1}</span>
                            <span className="inline-flex items-center">
                                <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-[20px] md:text-[24px] drop-shadow-2xl inline-flex items-center justify-center">🥝</span>
                                <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-[20px] md:text-[24px] drop-shadow-2xl inline-flex items-center justify-center">🍍</span>
                                <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-[20px] md:text-[24px] drop-shadow-2xl inline-flex items-center justify-center">🍎</span>
                            </span>
                        </span>
                        <span className="text-[#1b3617] font-normal tracking-tight text-sm sm:text-base md:text-xl sm:ml-2">
                            Fresh fruits for a healthy life
                        </span>
                        <span className="inline-block">{txt2}</span>
                    </div>
                    <div className="mt-2 font-bold">{txt3}</div>
                </div>
            </motion.div>
        </div>
    )
}
