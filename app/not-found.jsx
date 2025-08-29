import Link from 'next/link'

export default function NotFound() {
    return (
        <main className="grid min-h-full place-items-center bg-background px-6 py-24 sm:py-32 lg:px-8 h-[100vh]">
            <div className="text-center">
                <p className="text-base font-semibold text-primary-500">404</p>
                <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-7xl">
                    Page not found
                </h1>
                <p className="mt-6 text-lg font-medium text-pretty text-foreground/80 sm:text-xl/8">
                    Sorry, we couldn’t find the page you’re looking for.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link
                        href="/"
                        className="rounded-md bg-primary-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                    >
                        Go back home
                    </Link>
                </div>
            </div>
        </main>
    )
}