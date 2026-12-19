"use client"

import Link from "next/link"

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center bg-moon text-lightWhite">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-sun">
        {"// something went wrong"}
      </p>
      <h2 className="font-poppins text-4xl font-bold">Unexpected error</h2>
      <p className="max-w-md text-darkWhite">
        {error.message || "The page failed to render. You can try again or head back home."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="clip-btn bg-sun px-6 py-3 font-display font-bold uppercase tracking-widest text-moon hover:bg-lightWhite"
        >
          Try again
        </button>
        <Link
          href="/"
          className="clip-btn bg-lightBlue px-6 py-3 font-display font-bold uppercase tracking-widest text-lightWhite hover:bg-darkBlue"
        >
          Return home
        </Link>
      </div>
    </div>
  )
}

export default ErrorPage
