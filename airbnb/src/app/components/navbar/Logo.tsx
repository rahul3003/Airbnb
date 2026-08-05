'use client'

import Image from 'next/image'

const Logo =()=>{
    return(
        <Image 
        alt='Logo' 
        className='hidden md:block cursor-pointer h-[40px]'
        height='40'
        width='100'
        src='/image/logo.png'
        />
    )
}

export default Logo;