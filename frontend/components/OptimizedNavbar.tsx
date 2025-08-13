import React from "react"
import { useState, useEffect } from 'react'
import Link from "next/link"
import { useAuth } from '../contexts/AuthContext'
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Heart, TrendingUp, Music, Menu, X, User, LogOut, UserPlus, LogIn, Settings, Mail, Calendar } from "lucide-react"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Top Charts",
    href: "/charts",
    description: "Discover the most popular tracks worldwide",
  },
  {
    title: "New Releases",
    href: "/new-releases",
    description: "Fresh music from your favorite artists",
  },
  {
    title: "Genres",
    href: "/genres",
    description: "Explore music by genre and mood",
  },
  {
    title: "Artists",
    href: "/artists",
    description: "Find your favorite artists and discover new ones",
  },
]

export default function OptimizedNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled 
        ? "bg-background/95 backdrop-blur-md shadow-lg border-b" 
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-violet-600 shadow-lg">
                <Music className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-purple-600 to-violet-600 rounded-full opacity-30 animate-ping"></div>
            </div>
            
            <div className="brand-text">
              <Link href="/" className="flex flex-col">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 via-purple-600 to-violet-600 bg-clip-text text-transparent">
                  MusicMagic
                </h1>
                <div className="text-xs text-muted-foreground -mt-1 font-medium">
                  Discover • Play • Love
                </div>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Discover
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-purple-500/20 to-violet-600/20 p-6 no-underline outline-none focus:shadow-md"
                            href="/"
                          >
                            <Music className="h-6 w-6" />
                            <div className="mb-2 mt-4 text-lg font-medium">
                              Music Discovery
                            </div>
                            <p className="text-sm leading-tight text-muted-foreground">
                              Explore millions of tracks, discover new artists, and create your perfect playlist.
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      {components.map((component) => (
                        <ListItem
                          key={component.title}
                          title={component.title}
                          href={component.href}
                        >
                          {component.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link href="#search" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-accent/50")}>
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link href="#favorites" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-accent/50")}>
                      <Heart className="w-4 h-4 mr-2" />
                      Favorites
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Authentication Section */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  {/* Profile Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-700 hover:via-violet-700 hover:to-indigo-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 border border-purple-500/20">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white font-semibold text-sm shadow-inner">
                            {user?.username?.charAt(0).toUpperCase()}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                        </div>
                        <div className="hidden sm:flex flex-col items-start">
                          <span className="text-sm font-semibold text-white">{user?.username}</span>
                          <span className="text-xs text-purple-100 opacity-80">Online</span>
                        </div>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-72 p-4 bg-white/95 backdrop-blur-md border border-purple-200/50 shadow-xl rounded-xl" align="end">
                      <DropdownMenuLabel className="px-0 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                            {user?.username?.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg">{user?.username}</h3>
                            <p className="text-sm text-gray-600 flex items-center">
                              <Mail className="w-3 h-3 mr-1" />
                              {user?.email}
                            </p>
                            <p className="text-xs text-purple-600 flex items-center mt-1">
                              <Calendar className="w-3 h-3 mr-1" />
                              Member since {new Date(user?.createdAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                      </DropdownMenuLabel>
                      
                      <DropdownMenuSeparator className="my-2 bg-purple-200/50" />
                      
                      <div className="space-y-1">
                        <DropdownMenuItem className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-purple-50 cursor-pointer">
                          <User className="w-4 h-4 text-purple-600" />
                          <span className="text-gray-700">View Profile</span>
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-purple-50 cursor-pointer">
                          <Heart className="w-4 h-4 text-purple-600" />
                          <span className="text-gray-700">My Favorites</span>
                          <span className="ml-auto text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                            {user?.favorites?.length || 0}
                          </span>
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-purple-50 cursor-pointer">
                          <Settings className="w-4 h-4 text-purple-600" />
                          <span className="text-gray-700">Settings</span>
                        </DropdownMenuItem>
                      </div>
                      
                      <DropdownMenuSeparator className="my-2 bg-purple-200/50" />
                      
                      <DropdownMenuItem 
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 cursor-pointer text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link href="/login">
                    <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-purple-300 transition-colors border border-white/10 hover:border-purple-500/30">
                      <LogIn className="w-4 h-4" />
                      <span className="text-sm font-medium">Login</span>
                    </button>
                  </Link>
                  <Link href="/signup">
                    <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white transition-all transform hover:scale-105">
                      <UserPlus className="w-4 h-4" />
                      <span className="text-sm font-medium">Sign Up</span>
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-md border-t">
              <a
                href="#search"
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Search className="w-5 h-5 mr-3" />
                Search
              </a>
              <a
                href="#trending"
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <TrendingUp className="w-5 h-5 mr-3" />
                Trending
              </a>
              <a
                href="#favorites"
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Heart className="w-5 h-5 mr-3" />
                Favorites
              </a>
              
              {/* Mobile Authentication */}
              <div className="border-t border-white/10 pt-3 mt-3">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center px-3 py-3 bg-gradient-to-r from-purple-600/20 to-violet-600/20 rounded-lg border border-purple-500/30">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold mr-3">
                        {user?.username?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-white">{user?.username}</div>
                        <div className="text-xs text-purple-200 flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {user?.email}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <button
                        className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-white hover:bg-purple-500/20 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <User className="w-5 h-5 mr-3 text-purple-400" />
                        View Profile
                      </button>
                      
                      <button
                        className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-white hover:bg-purple-500/20 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Heart className="w-5 h-5 mr-3 text-purple-400" />
                        My Favorites
                        <span className="ml-auto text-xs bg-purple-500 text-white px-2 py-1 rounded-full">
                          {user?.favorites?.length || 0}
                        </span>
                      </button>
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-5 h-5 mr-3" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link href="/login">
                      <button
                        className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <LogIn className="w-5 h-5 mr-3" />
                        Login
                      </button>
                    </Link>
                    <Link href="/signup">
                      <button
                        className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-700 hover:to-violet-700 transition-all"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <UserPlus className="w-5 h-5 mr-3" />
                        Sign Up
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
