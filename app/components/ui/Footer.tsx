import React from 'react'
import Link from 'next/link';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className="relative min-h-[280px] h-full grid grid-cols-1 md:grid-cols-2 rounded-2xl bg-[#292419] overflow-hidden z-99">
            <div className='flex flex-col md:flex-row justify-between items-start h-full w-full p-4 md:p-8'>
                <div className='flex flex-col gap-10 items-start justify-between w-full h-full'>
                    <div className='flex flex-col gap-5 items-start justify-center w-full'>
                        <p className={`font-sans text-2xl font-bold tracking-tight transition-colors text-amber-200`}>FRESH.</p>
                        <p className='text-white text-sm max-w-xs'>Discover healthy drinks tht feel refreshing, nourish your body, and help you thrive with ntural goodness.</p>
                        <div className='flex items-center justify-between bg-white rounded-full p-1 w-fit'>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                aria-label="Enter your email address"
                                className="placeholder:text-gray-400 text-sm text-black pl-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-full"
                            />
                            <button className="bg-amber-500 hover:bg-amber-500/80 text-white font-semibold py-1 px-4 rounded-full transition-colors duration-200 cursor-pointer">
                                Submit
                            </button>
                        </div>
                    </div>
                    <div className='flex w-full flex-col md:flex-row items-start md:items-end justify-between gap-4 md:pr-10'>
                        <div>
                            <h2 className='text-semibold text-amber-200/50'>Contact</h2>
                            <Link href="mailto:hello@sansbrothers.com" className='text-[13px] text-amber-200'>hello@sansbrothers.com</Link>
                            <p className='text-[13px] text-white'>PeakHub, 123 Oak Road,
                                <br /> Greenwich,
                                <br /> London SE10 9NY, United Kingdom
                                <br /> <Link href="tel:1236660873">(123) 666-0873</Link>
                            </p>
                        </div>
                        <button className="bg-amber-500 hover:bg-amber-500/80 text-white px-4 py-2 rounded-full transition-colors duration-200 cursor-pointer text-sm whitespace-nowrap">
                            HOW IT REACH?
                        </button>
                    </div>
                </div>
                <div className='hidden md:block h-full w-0.5 bg-radial from-white/20 to-transparent rounded-full' />
            </div>

            <div className='relative h-full w-full'>
                <div className='absolute z-0 bg-radial from-amber-400 to-transparent h-68 w-54 rounded-full blur-2xl -bottom-15 -right-30' />
                <div className='absolute z-0 bg-radial from-amber-400 to-transparent h-58 w-3/4 rounded-full blur-2xl -bottom-40 right-2' />
                <div className='relative grid grid-flow-col h-full w-full p-4 md:p-8 backdrop-blur-2xl rounded-br-2xl'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-20 md:gap-40 h-full w-full items-start justify-start'>
                        <div className='flex flex-col gap-5 items-start justify-start'>
                            <h2 className='text-amber-500/60 font-semibold text-xl'>Quick Links</h2>
                            <ul className='flex flex-col gap-3 items-start justify-center text-sm text-white/90'>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/discounts">Discount Promo</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/products">Our Product</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/bestsellers">Bestseller</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/about">About Us</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/ingredients">Ingredients</Link>
                                </li>
                            </ul>
                        </div>
                        <div className='flex flex-col gap-5 items-start justify-start'>
                            <h2 className='text-amber-500/60 font-semibold text-xl'>Contact &amp; Support</h2>
                            <ul className='flex flex-col gap-3 items-start justify-center text-sm text-white/90'>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/help">Help Center</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/terms">Terms &amp; Conditions</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/privacy">Privacy Policy</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/blog">Blog</Link>
                                </li>
                                <li className='hover:text-amber-200 transition-colors duration-200'>
                                    <Link href="/faq">FAQ</Link>
                                </li>
                            </ul>
                        </div>
                        <div className='flex flex-row items-start gap-8 justify-start mt-auto'>
                            <Link href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                                <FaFacebookF size={24} className='text-white/80 transition-colors duration-200 hover:text-white' />
                            </Link>
                            <Link href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                                <FaInstagram size={24} className='text-white/80 transition-colors duration-200 hover:text-white' />
                            </Link>
                            <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                <FaXTwitter size={24} className='text-white/80 transition-colors duration-200 hover:text-white' />
                            </Link>
                            <Link href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                                <FaLinkedinIn size={24} className='text-white/80 transition-colors duration-200 hover:text-white' />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer