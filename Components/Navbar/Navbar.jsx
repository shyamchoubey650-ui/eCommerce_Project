import React, { useEffect, useState } from 'react'
import Logo from '../../assets/logo.png'
import { IoSearch } from "react-icons/io5";
import { GoHeartFill } from 'react-icons/go';
import { HiMiniShoppingBag } from "react-icons/hi2";

const Navbar = ({ handleScroll, setSearchTerm, isScrolled, handlePanel, totalItems, wishlist }) => {

    return (
        <header className={`bg-white fixed top-0 left-0 right-0 z-30 cursor-pointer ${isScrolled ? 'shadow-lg' : ''}`}>
            <nav className='max-w-[1300px] px-12 mx-auto h-[12vh] flex items-center justify-between'>

                {/* Logo */}
                <a href="#" className='flex w-14 h-14 bg-zinc-100 rounded-full p-1.5'>
                    <img src={Logo} className='w-full h-full object-contain' />
                </a>

                {/* Nav Actions  */}
                <div className='flex items-center gap-x-5'>

                    {/* Search Bar */}
                    <div className='flex p-1 rounded-full border-2 border-blue-600'>
                        <input type="text" name="search" id="search" placeholder="Search..." autoComplete="off"
                            className='h-[4vh] pl-4 flex-1 focus:outline-none' onFocus={handleScroll}
                            onChange={(e) => setSearchTerm(e.target.value)} />

                        <button className='flex justify-center items-center w-8 h-8 rounded-full bg-blue-600 text-white text-xl'>
                            <IoSearch />
                        </button>

                    </div>

                    {/* Icons */}
                    <button className='text-[1.5rem] text-zinc-800 relative cursor-pointer' onClick={() => handlePanel('wishlist')}>
                        <GoHeartFill />
                        {
                            wishlist.length > 0 &&
                            <span className='flex justify-center items-center bg-red-600 text-white w-4.5 h-4.5 rounded-full text-[14px] absolute top-3.5 right-2.5 border-2 border-white'>{wishlist.length}</span>
                        }
                    </button>

                    <button className='text-[1.5rem] text-zinc-800 relative cursor-pointer' onClick={() => handlePanel('cart')}>
                        <HiMiniShoppingBag />
                        {
                            totalItems > 0 && <span className='flex justify-center items-center bg-red-600 text-white w-4.5 h-4.5 rounded-full text-[14px] absolute top-3.5 right-2.5 border-2 border-white'>{totalItems}</span>
                        }
                    </button>

                </div>

            </nav>
        </header>
    )
}

export default Navbar
