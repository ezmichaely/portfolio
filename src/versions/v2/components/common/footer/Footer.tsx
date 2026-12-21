import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='w-full bg-darkBlue py-4'>
      <div className="container mx-auto px-4 text-center">
        <p className='font-robotoSlab text-sm text-lightWhite sm:text-lg'>
          <span className='font-medium tracking-wide'>Created with <span aria-hidden="true">❤️</span> by:</span>
          <span className='font-semibold tracking-widest text-sun'>&nbsp;&nbsp;EZ MICHAEL YUCOR</span>
        </p>
        <Link href='/versions' className='mt-2 inline-block font-robotoSlab text-sm tracking-wide text-lightWhite underline underline-offset-4 hover:text-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun'>
          All versions
        </Link>
      </div>
    </footer>
  )
}

export default Footer
