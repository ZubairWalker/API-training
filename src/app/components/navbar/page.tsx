import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

function navbar() {
  return (
    <div className='px-20'> 
    <div className="px-20 py-5 bg-orange-500 rounded-xl mt-5">
    <nav className='navbar flex items-center justify-between mb-2'>
      <div className="logo">
        <Link href="/">
        <Image width={100} height={50} className=' cursor-pointer' src="/logo.png" alt="" />
        </Link>
      </div>
      <div className="flex gap-5"> 
      <Link className='text-lg text-white' href="/">Home</Link>
      <Link className='text-lg text-white' href="/components/about">About</Link>
      <Link className='text-lg text-white' href="/components//ninjas">Ninja Listing</Link>
      </div>
    </nav>
    <hr className='bg-white h-[5px]' />
    </div>
    </div>
  )
}

export default navbar
