// Add the client directive to the Footer component
"use client"

import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-card border-t py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground">Created by Aibek in 2025</p>
          </div>
          <div className="flex space-x-4">
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground">
              mail: aibek.kemel@narxoz.kz
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground">
              Aibek's personal site: aibek.com
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground">
              Other services
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
