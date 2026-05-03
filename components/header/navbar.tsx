import React from 'react'

type Props = {}

const Navbar = (props: Props) => {
  return (
    <header>
        <div className='flex items-center space-x-2 md:space-x-10'>
            <Link href={"/"} className="text-white text-lg font-bold">
            
    
            </Link>
        </div>
    </header>
  )
}

export default Navbar