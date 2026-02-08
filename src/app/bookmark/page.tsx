"use client"

import Image from "next/image";
import {useState} from "react";

export default function Bookmark() {
    const [activePanel, setActivePanel] = useState(1)
    const [isHamburgerMenuOpen, setIsHamburgerMenuOpen] = useState(false)

    const handlePanelClick = (e: React.MouseEvent, panelId: number) => {
        e.preventDefault();
        setActivePanel(panelId);
    };

    return (
        <div className="overflow-x-hidden">
            <nav className="container relative mx-auto p-6">
                <div className="flex items-center justify-between gap-x-20 my-6">
                    {/* Logo */}
                    <div className="z-30">
                        <Image
                            id="logo"
                            src="/bookmark/logo-bookmark.svg"
                            alt="logo"
                            width={148}
                            height={25}
                        />
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden items-center gap-x-10 uppercase text-grayish-blue md:flex">
                        <a href="#features" className="tracking-widest hover:text-soft-red">Features</a>
                        <a href="#download" className="tracking-widest hover:text-soft-red">Download</a>
                        <a href="#faq" className="tracking-widest hover:text-soft-red">FAQ</a>
                        <a href="#login" className="px-8 py-2 text-white bg-soft-red border-2 border-soft-red
                                        rounded-lg shadow-md hover:text-soft-red hover:bg-white transition-colors">
                            Login
                        </a>
                    </div>

                    {/* Hamburger Button */}
                    <button
                        onClick={() => setIsHamburgerMenuOpen(!isHamburgerMenuOpen)}
                        className="z-30 block md:hidden focus:outline-none relative w-6 h-6"
                    >
                    <span className={`absolute left-0 w-6 h-[3px] transition-all duration-100 ease-in-out
                            ${isHamburgerMenuOpen
                        ? 'top-1/2 -translate-y-1/2 rotate-45 bg-white'
                        : 'top-0 rotate-0 bg-black'}`}>
                    </span>
                    <span className={`absolute top-[9px] left-0 w-6 h-[3px] bg-black transition-all duration-100
                            ${isHamburgerMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
                    </span>
                    <span className={`absolute left-0 w-6 h-[3px] transition-all duration-100 ease-in-out
                            ${isHamburgerMenuOpen
                            ? 'top-1/2 -translate-y-1/2 -rotate-45 bg-white'
                            : 'top-[21px] rotate-0 bg-black'}`}>
                    </span>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 z-20 flex-col items-center w-full h-screen px-6 pt-32 tracking-widest text-white uppercase bg-very-dark-blue opacity-95 transition-all duration-300
                        ${isHamburgerMenuOpen ? 'flex' : 'hidden'}`}>

                    <div className="w-full py-4 text-center border-t border-gray-500">
                        <a href="#features" onClick={() => setIsHamburgerMenuOpen(false)}
                           className="block hover:text-soft-red">Features</a>
                    </div>
                    <div className="w-full py-4 text-center border-t border-gray-500">
                        <a href="#download" onClick={() => setIsHamburgerMenuOpen(false)}
                           className="block hover:text-soft-red">Download</a>
                    </div>
                    <div className="w-full py-4 text-center border-t border-gray-500">
                        <a href="#faq" onClick={() => setIsHamburgerMenuOpen(false)}
                           className="block hover:text-soft-red">FAQ</a>
                    </div>
                    <div className="w-full py-4 text-center border-y border-gray-500">
                        <a href="#login" onClick={() => setIsHamburgerMenuOpen(false)}
                           className="block hover:text-soft-red">Login</a>
                    </div>
                </div>
            </nav>

            {/*Hero Section*/}
            <section id="hero">
                {/*Container For Image & Content*/}
                <div className="container flex flex-col-reverse mx-auto p-6 lg:flex-row lg:mb-0">
                    {/*Content*/}
                    <div className="flex flex-col gap-y-10 lg:mt-16 lg:w-1/2">
                        <h1 className="text-3xl font-semibold text-center lg:text-6xl lg:text-left">
                            A Simple Bookmark Manager
                        </h1>
                        <p className="max-w-md mx-auto text-lg text-center text-gray-400
                        lg:text-2xl lg:text-left lg:mt-0 lg:mx-0">
                            A clean and simple interface to organize your favourite websites.
                            Open a new browser tab and see your sites load instantly.
                            Try it for free.
                        </p>

                        {/*Buttons Container*/}
                        <div className="flex items-center justify-center w-full gap-x-4
                        lg:justify-start">
                            <a href="#" className="p-4 text-sm font-semibold text-white bg-soft-blue rounded
                            border-2 border-soft-blue md:text-base hover:bg-white hover:text-soft-blue">
                                Get It On Chrome
                            </a>
                            <a href="#" className="p-4 text-sm font-semibold text-black bg-gray-300 rounded
                            shadow-md border-2 border-gray-300 md:text-base hover:bg-white hover:text-gray-600">
                                Get It On Firefox
                            </a>
                        </div>
                    </div>
                    <div className="relative mx-auto w-full aspect-657/466 lg:mx-0 lg:mb-0 lg:w-1/2">
                        <div className="hidden lg:block bg-hero-shape"></div>
                        <Image src="/bookmark/illustration-hero.svg" alt="img"
                               fill
                               className="relative object-contain z-10 lg:top-24 xl:top-0 overflow-x-visible"/>
                    </div>
                </div>
            </section>

            {/*Features Section*/}
            <section id="features">
                <div className="container mx-auto mt-16 px-6">
                    <h2 className="mb-6 text-4xl font-semibold text-center">
                        Features
                    </h2>
                    <p className="max-w-md mx-auto text-center text-grayish-blue">
                        Our aim is to make it quick and easy for you to access your favourite websites.
                        Your bookmarks sync between your devices so you can access them on the go.
                    </p>
                </div>
            </section>

            {/*Tabs Section*/}
            <section id="tabs">
                <div className="container relative mx-auto my-6 mb-32 mt-12 px-6">
                    <div className="hidden lg:block bg-tabs-shape"></div>
                    <div className="flex flex-col justify-center max-w-xl mx-auto mb-6 border-b
                    md:gap-x-10 md:flex-row">
                        <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b
                        md:border-b-0 hover:text-soft-red md:w-1/3">
                            <div className={`py-5 ${activePanel === 1 ? 'border-b-4 border-soft-red' : 'border-0'}`}
                                 onClick={(e) => handlePanelClick(e, 1)}>
                                Simple Bookmarking
                            </div>
                        </div>

                        <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b
                        md:border-b-0 hover:text-soft-red md:w-1/3">
                            <div className={`py-5 ${activePanel === 2 ? 'border-b-4 border-soft-red' : 'border-0'}`}
                                 onClick={(e) => handlePanelClick(e, 2)}>
                                Speedy Searching
                            </div>
                        </div>

                        <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b
                        md:border-b-0 hover:text-soft-red md:w-1/3">
                            <div className={`py-5  ${activePanel === 3 ? 'border-b-4 border-soft-red' : 'border-0'}`}
                                 onClick={(e) => handlePanelClick(e, 3)}>
                                Easy Sharing
                            </div>
                        </div>
                    </div>

                    <div className="container mx-auto">
                        <div
                            className={`${activePanel === 1 ? 'flex flex-col' : 'hidden'} py-5 md:flex-row md:gap-x-7 panel panel-1`}>
                            <div className="flex justify-center md:w-1/2">
                                <Image src="/bookmark/illustration-features-tab-1.svg" alt="img"
                                       height={346}
                                       width={536}
                                       className="relative z-10"/>
                            </div>
                            <div className="flex flex-col gap-y-8 md:w-1/2">
                                <h3 className="mt-32 text-3xl font-semibold text-center
                        md:mt-0 md:text-left">
                                    Bookmark in one click
                                </h3>
                                <p className="max-w-md text-center text-grayish-blue md:text-left">
                                    Organize your bookmarks however you like. Our simple drag-and-drop interface giver
                                    you
                                    complete control over how you manage your favourite sites.
                                </p>
                                <div className="mx-auto">
                                    <a href="#" className="px-6 py-3 mt-4 font-semibold text-white border-2 border-white rounded-lg
                            md:inline-flex bg-soft-blue hover:bg-white hover:text-soft-blue hover:border-soft-blue hover:border-2">
                                        More Info
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div
                            className={`${activePanel === 2 ? 'flex flex-col' : 'hidden'} py-5 md:flex-row md:gap-x-7 panel panel-1`}>
                            <div className="flex justify-center md:w-1/2">
                                <Image src="/bookmark/illustration-features-tab-2.svg" alt="img" width={478}
                                       height={416}
                                       className="relative z-10"/>
                            </div>
                            <div className="flex flex-col gap-y-8 md:w-1/2">
                                <h3 className="mt-14 text-3xl font-semibold text-center
                        md:mt-0 md:text-left">
                                    Intelligent search
                                </h3>
                                <p className="max-w-md text-center text-grayish-blue md:text-left">
                                    Our powerful search feature will help you find saved sites in no time at all.
                                    No need to trawl through all of your bookmarks.
                                </p>
                                <div className="mx-auto">
                                    <a href="#" className="px-6 py-3 mt-4 font-semibold text-white border-2 border-white rounded-lg
                            md:inline-flex bg-soft-blue hover:bg-white hover:text-soft-blue hover:border-soft-blue hover:border-2">
                                        More Info
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div
                            className={`${activePanel === 3 ? 'flex flex-col' : 'hidden'} py-5 md:flex-row md:gap-x-7 panel panel-1`}>
                            <div className="flex justify-center md:w-1/2">
                                <Image src="/bookmark/illustration-features-tab-3.svg" alt="img"
                                       width={440} height={380}
                                       className="relative z-10"/>
                            </div>
                            <div className="flex flex-col gap-y-8 md:w-1/2">
                                <h3 className="mt-14 text-3xl font-semibold text-center
                        md:mt-0 md:text-left">
                                    Share your bookmarks
                                </h3>
                                <p className="max-w-md text-center text-grayish-blue md:text-left">
                                    Easily share your bookmarks and collections with others.
                                    Create a shareable a link that you can sent at the click of a button.
                                </p>
                                <div className="mx-auto">
                                    <a href="#" className="px-6 py-3 mt-4 font-semibold text-white border-2 border-white rounded-lg
                            md:inline-flex bg-soft-blue hover:bg-white hover:text-soft-blue hover:border-soft-blue hover:border-2">
                                        More Info
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*Download Section*/}
            <section id="download">
                <div className="container mx-auto px-6">
                    <h2 className="mb-6 text-3xl font-semibold text-center md:text-4xl">
                        Download the extension
                    </h2>
                    <p className="max-w-lg mx-auto text-center text-grayish-blue">
                        We've got more browsers in the pipeline. Please do let us know if
                        you've got a favourite you'd like us to prioritize.
                    </p>
                </div>
            </section>

            {/*Download Boxes*/}
            <section id="download-boxes" className="py-32">
                {/*Boxes container*/}
                <div
                    className="relative flex flex-col items-center max-w-5xl mx-auto v-y-10 px-10 md:px-6 md:space-y-0 md:gap-x-7 md:flex-row">

                    {/*box 1*/}
                    <div className="flex flex-col w-full py-6 bd-y-4 text-center rounded-lg shadow-lg md:w-1/3">
                        <div className="flex justify-center">
                            <Image src="/bookmark/logo-chrome.svg" alt="img" width={102} height={100}/>
                        </div>
                        <h5 className="pt-6 text-xl font-bold">Add to Chrome</h5>
                        <p className="text-gray-400">Minimum Version 62</p>

                        <div className="bg-[url('/bookmark/bg-dots.svg')] bg-repeat-x px-6 pt-6 capitalize">
                            <a href="#"
                               className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-soft-blue
                               hover:text-soft-blue hover:bg-white border-soft-blue">Add Install Extension</a>
                        </div>
                    </div>

                    {/*box 2*/}
                    <div className="flex flex-col w-full py-6 bd-y-4 text-center rounded-lg shadow-lg md:w-1/3 md:mt-8">
                        <div className="flex justify-center">
                            <Image src="/bookmark/logo-firefox.svg" alt="img" width={105} height={100}/>
                        </div>
                        <h5 className="pt-6 text-xl font-bold">Add to Firefox</h5>
                        <p className="text-gray-400">Minimum Version 55</p>

                        <div className="bg-[url('/bookmark/bg-dots.svg')] bg-repeat-x px-6 pt-6 capitalize">
                            <a href="#"
                               className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-soft-blue
                               hover:text-soft-blue hover:bg-white border-soft-blue">Add Install Extension</a>
                        </div>
                    </div>

                    {/*box 3*/}
                    <div
                        className="flex flex-col w-full py-6 bd-y-4 text-center rounded-lg shadow-lg  md:w-1/3 md:mt-16">
                        <div className="flex justify-center">
                            <Image src="/bookmark/logo-opera.svg" alt="img" width={96} height={100}/>
                        </div>
                        <h5 className="pt-6 text-xl font-bold">Add to Opera</h5>
                        <p className="text-gray-400">Minimum Version 46</p>

                        <div className="bg-[url('/bookmark/bg-dots.svg')] bg-repeat-x px-6 pt-6 capitalize">
                            <a href="#"
                               className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-soft-blue
                               hover:text-soft-blue hover:bg-white border-soft-blue">Add Install Extension</a>
                        </div>
                    </div>
                </div>
            </section>

            {/*FAQ Section*/}
            <section id="faq">
                <div className="container mx-auto">
                    <h2 className="mb-6 text-3xl font-semibold text-center md:text-4xl">
                        Frequently Asked QUestions
                    </h2>
                    <p className="max-w-lg px-6 mx-auto text-center text-grayish-blue">
                        Here are some of our FAQs. If you have any other questions
                        you'd like answered please feel free to email us.
                    </p>
                </div>
            </section>

            {/*FAQ Accordion Section*/}
            <section id="faq-accordion">
                <div className="container mx-auto px-6 mb32">
                    <div className="max-w-2lx m-8 mx-auto overflow-hidden">
                        <div className="py-1 border-b outline-none group" tabIndex={1}>
                            <div className="flex items-center justify-between py-3 text-gray-500
                            transition duration-500 cursor-pointer group ease">
                                <div className="transition duration-500 ease group-hover:text-red-500">
                                    What is Bookmark?
                                </div>
                                <div
                                    className="transition duration-500 ease group-focus:-rotate-180 group-focus:text-red-500 ">
                                    <Image src="/bookmark/icon-arrow.svg" alt="img" width={18} height={12}/>
                                </div>
                            </div>
                            <div
                                className="overflow-hidden transition duration-500 group-focus:max-h-screen max-h-0 ease">
                                <p className="py-2 text-justify text-gray-400">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium adipisci
                                    beatae consectetur consequatur deserunt dicta distinctio dolor doloremque earum
                                    esse, expedita facere illo incidunt ipsa ipsum itaque iusto natus non placeat quae
                                    quibusdam quis repellendus tempore voluptate voluptatem? Doloremque, sunt.
                                </p>
                            </div>
                        </div>

                        <div className="py-1 border-b outline-none group" tabIndex={2}>
                            <div className="flex items-center justify-between py-3 text-gray-500
                            transition duration-500 cursor-pointer group ease">
                                <div className="transition duration-500 ease group-hover:text-red-500">
                                    How can I request a new browser?
                                </div>
                                <div
                                    className="transition duration-500 ease group-focus:-rotate-180 group-focus:text-red-500 ">
                                    <Image src="/bookmark/icon-arrow.svg" alt="img" width={18} height={12}/>
                                </div>
                            </div>
                            <div
                                className="overflow-hidden transition duration-500 group-focus:max-h-screen max-h-0 ease">
                                <p className="py-2 text-justify text-gray-400">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. A adipisci alias,
                                    blanditiis deleniti dicta dignissimos eligendi excepturi fugiat in laudantium magni
                                    mollitia possimus, quae quam quia, saepe sed unde voluptates.
                                </p>
                            </div>
                        </div>

                        <div className="py-1 border-b outline-none group" tabIndex={3}>
                            <div className="flex items-center justify-between py-3 text-gray-500
                            transition duration-500 cursor-pointer group ease">
                                <div className="transition duration-500 ease group-hover:text-red-500">
                                    Is ther a mobile app?
                                </div>
                                <div
                                    className="transition duration-500 ease group-focus:-rotate-180 group-focus:text-red-500 ">
                                    <Image src="/bookmark/icon-arrow.svg" alt="img" width={18} height={12}/>
                                </div>
                            </div>
                            <div
                                className="overflow-hidden transition duration-500 group-focus:max-h-screen max-h-0 ease">
                                <p className="py-2 text-justify text-gray-400">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. A consequuntur cum
                                    distinctio, eaque eos eum exercitationem facere fugiat illum, incidunt iure mollitia
                                    perspiciatis placeat quae recusandae sit ut voluptas voluptatem? Ad esse, molestiae.
                                </p>
                            </div>
                        </div>

                        <div className="py-1 border-b outline-none group" tabIndex={4}>
                            <div className="flex items-center justify-between py-3 text-gray-500
                            transition duration-500 cursor-pointer group ease">
                                <div className="transition duration-500 ease group-hover:text-red-500">
                                    What about other Chromium browsers?
                                </div>
                                <div
                                    className="transition duration-500 ease group-focus:-rotate-180 group-focus:text-red-500 ">
                                    <Image src="/bookmark/icon-arrow.svg" alt="img" width={18} height={12}/>
                                </div>
                            </div>
                            <div
                                className="overflow-hidden transition duration-500 group-focus:max-h-screen max-h-0 ease">
                                <p className="py-2 text-justify text-gray-400">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequatur culpa delectus
                                    mollitia quae quaerat soluta sunt veniam voluptate. Amet animi dolores, eos fugit
                                    illo in repudiandae sequi similique suscipit ut. Accusantium animi autem dolor,
                                    laboriosam nihil pariatur!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*Newsletter section*/}
            <section id="newsletter" className="bg-soft-blue">
                <div className="max-w-lg mx-auto py-24">
                    <p className="mb-6 text-lg tracking-widest text-center text-white uppercase">
                        35,000+ ALready Joined
                    </p>
                    <h2 className="px-3 mb-6 text-3xl font-semibold text-center text-white md:text-4xl">
                        Stay up-to-date with what we're doing
                    </h2>
                    <form action="" className="flex flex-col items-start justify-center max-w-2xl mx-auto
                    gap-y-6 text-base px-6 md:flex-row md:gap-y-0 md:gap-x-4 md:px-0">
                        <div className="flex flex-col justify-between items-center mx-auto
                         md:flex-row md:mx-0">
                            <input type="text"
                                   className="flex-1 px-6 pt-3 pb-2 mb-4 rounded-lg bg-white
                                   focus:outline-none md:mr-3 md:mb-0"
                                   placeholder="Enter your email address"/>
                            <input type="submit"
                                   className="inline-flex px-6 py-3 font-semibold text-center text-white
                                   duration-200 transform rounded-lg cursor-pointer focus:outline-none
                                   bg-soft-red hover:opacity-90"
                                   value="Contact Us"/>
                        </div>
                    </form>
                </div>
            </section>

            <footer className="py-16 bg-very-dark-blue">
                <div className="container flex flex-col items-center justify-between mx-auto
                gap-y-16 px-6 md:flex-row md:gap-y-0">
                    <div className="flex flex-col items-center justify-between gap-y-8 text-lg font-light
                    md:flex-row md:gap-y-0 md:gap-x-14 text-grayish-blue">
                        <Image src="/bookmark/logo-bookmark-footer.svg" alt="img" width={148} height={25}/>
                        <a href="#features" className="uppercase hover:text-soft-red">Features</a>
                        <a href="#download" className="uppercase hover:text-soft-red">Download</a>
                        <a href="#faq" className="uppercase hover:text-soft-red">FAQ</a>
                    </div>
                    <div className="flex gap-x-10">
                        <a href="#" className="group">
                            <Image
                                src="/bookmark/icon-facebook.svg"
                                alt="img"
                                width={24}
                                height={24}
                                className="h-6 transition-all duration-300
                                group-hover:invert-[53%] group-hover:sepia-[38%] group-hover:saturate-[3303%]
                                group-hover:hue-rotate-[326deg] group-hover:brightness-[101%] group-hover:contrast-[96%]"
                            />
                        </a>
                        <a href="#" className="group">
                            <Image
                                src="/bookmark/icon-twitter.svg"
                                alt="img"
                                width={24}
                                height={20}
                                className="h-6 transition-all duration-300
                                group-hover:invert-[53%] group-hover:sepia-[38%] group-hover:saturate-[3303%]
                                group-hover:hue-rotate-[326deg] group-hover:brightness-[101%] group-hover:contrast-[96%]"
                            />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}