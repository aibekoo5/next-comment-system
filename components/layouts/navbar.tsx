"use client"

import { Link, useLocation } from "react-router-dom"
import { Home, Compass, Bell, Mail, Bookmark, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { path: "/home", label: "Home", icon: Home },
  { path: "/explore", label: "Explore", icon: Compass },
  { path: "/notifications", label: "Notifications", icon: Bell },
  { path: "/messages", label: "Messages", icon: Mail },
  { path: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { path: "/profile", label: "Profile", icon: User },
  { path: "/settings", label: "Settings", icon: Settings },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="bg-card border-b">
      <div className="container mx-auto px-4">
        <ul className="flex overflow-x-auto hide-scrollbar">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-primary hover:text-primary transition-colors",
                  location.pathname === item.path && "border-primary text-primary",
                )}
              >
                <item.icon className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
