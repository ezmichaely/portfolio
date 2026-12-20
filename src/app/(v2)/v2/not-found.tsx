import Link from "next/link"

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-moon px-4 pb-16 pt-28 text-center text-lightWhite">
      <p className="font-robotoSlab text-sm uppercase tracking-[0.3em] text-sun">404</p>
      <h1 className="font-poppins text-4xl font-bold sm:text-5xl">Page not found</h1>
      <p className="max-w-md font-poppins text-lightWhite/80">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/v2"
        className="bg-sun px-6 py-3 font-robotoSlab text-sm font-bold uppercase tracking-widest text-moon transition-colors [clip-path:polygon(0_12px,12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)] hover:bg-sun/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon"
      >
        Return home
      </Link>
    </div>
  )
}

export default NotFoundPage
