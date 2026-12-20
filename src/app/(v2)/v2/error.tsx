"use client"

import Link from "next/link"

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

const clip =
  "[clip-path:polygon(0_12px,12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)]"

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-moon px-4 pb-16 pt-28 text-center text-lightWhite">
      <p className="font-robotoSlab text-sm uppercase tracking-[0.3em] text-sun">
        Something went wrong
      </p>
      <h1 className="font-poppins text-4xl font-bold sm:text-5xl">Unexpected error</h1>
      <p className="max-w-md font-poppins text-lightWhite/80">
        {error.message || "The page failed to render. You can try again or head back home."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className={`bg-sun px-6 py-3 font-robotoSlab text-sm font-bold uppercase tracking-widest text-moon transition-colors hover:bg-sun/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon ${clip}`}
        >
          Try again
        </button>
        <Link
          href="/v2"
          className={`bg-darkBlue px-6 py-3 font-robotoSlab text-sm font-bold uppercase tracking-widest text-lightWhite transition-colors hover:bg-lightBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon ${clip}`}
        >
          Return home
        </Link>
      </div>
    </div>
  )
}

export default ErrorPage
