import Link from "next/link"

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center bg-background text-foreground">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-lightBlue">
        {"// 404"}
      </p>
      <h2 className="font-poppins text-4xl font-bold text-darkBlue">Page not found</h2>
      <p className="max-w-md text-moon/70">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="clip-btn bg-sun px-6 py-3 font-display font-bold uppercase tracking-widest text-moon hover:bg-moon hover:text-sun"
      >
        Return home
      </Link>
    </div>
  )
}

export default NotFoundPage
