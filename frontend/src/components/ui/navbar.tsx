"use client";
import React, { useState } from 'react'
import Link from 'next/link';
import { X, Menu } from 'lucide-react';
import { Button } from './button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className='bg-white shadow-md p-4 z-50'>
        <div className='container mx-auto flex justify-between items-center'>
            <Link href={"/"} className='text-xl font-bold text-gray-900'>
                The Reading Retreat
            </Link>

            <div className='md:hidden'>
                <Button variant={'ghost'} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className='w-6 h-6'/> : <Menu className="w-6 h-6"/>}
                </Button>
            </div>
            <ul className='hidden md:flex justify-center items-center space-x-6 text-gray-700'>
                <li>
                    <Link href={"/"} className='hover:text-blue-500'>
                        Home
                    </Link>
                    <Link href={"/blog/saved"} className='hover:text-blue-500'>
                        Saved Blogs
                    </Link>
                    <Link href={"/login"} className='hover:text-blue-500'>
                        Login
                    </Link>
                </li>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
