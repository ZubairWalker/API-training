import Link from 'next/link'
import React from 'react'
import Navbar from '../navbar/page'

export const metadata = {
  title: "Ninja List |  About",
  description: "Learn more about the Ninja List project",
};

function page() {

  return (
    <div className='px-20 py-5'>
      <h1>about page</h1>
      <Link href="/">Home</Link>
    </div>
  )
}

export default page
