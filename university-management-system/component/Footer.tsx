import Link from "next/link";

export default function Footer(){
    return(
        <>
            <footer className="bg-gray-50 sticky border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
      
      {/* <!-- Brand / Copyright --> */}
      <p className="text-sm text-gray-500">
        &copy; 2026 YourBrand. All rights reserved.
      </p>

      {/* <!-- Navigation Links --> */}
      <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-600">
        <Link href="/about" className="hover:text-gray-900 transition-colors">About</Link>
        <Link href="/docs" className="hover:text-gray-900 transition-colors">Docs</Link>
      </nav>

    </div>
  </div>
</footer>
        </>
    )
}