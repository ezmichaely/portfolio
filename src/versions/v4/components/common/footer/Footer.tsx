import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='relative z-10 w-full border-t border-cyan/25 bg-void/80 py-5'>
      <div className="container mx-auto text-center">
        <p className='text-lightWhite/80 font-mono text-sm tracking-widest'>
          <span>{'// built by'}</span>
          <span className='font-bold text-sun'>&nbsp;EZ MICHAEL YUCOR</span>
          <span className='text-cyan'>&nbsp;::&nbsp;SYS.ONLINE</span>
        </p>
        <Link href='/versions' className='mt-2 inline-block font-mono text-sm tracking-widest text-cyan underline underline-offset-4 hover:text-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan'>
          All versions
        </Link>
      </div>
    </footer>
  )
}

export default Footer
