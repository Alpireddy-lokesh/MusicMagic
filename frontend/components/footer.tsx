import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { ChevronsUpDown, Music, Heart, Search, TrendingUp, Globe, Shield, LucideIcon } from 'lucide-react'
import Link from 'next/link'

// Type definitions for footer items
interface FooterItem {
    title: string;
    href: string;
    icon?: LucideIcon;
}

interface FooterGroup {
    group: string;
    items: FooterItem[];
}

const links: FooterGroup[] = [
    {
        group: 'Explore Music',
        items: [
            {
                title: 'Trending Songs',
                href: '#trending',
                icon: TrendingUp,
            },
            {
                title: 'Search Music',
                href: '#search',
                icon: Search,
            },
            {
                title: 'My Favorites',
                href: '#favorites',
                icon: Heart,
            },
            {
                title: 'Bollywood Hits',
                href: '#indian',
                icon: Music,
            },
            {
                title: 'New Releases',
                href: '#new',
                icon: Music,
            },
            {
                title: 'Top Charts',
                href: '#charts',
                icon: TrendingUp,
            },
        ],
    },
    {
        group: 'Genres',
        items: [
            {
                title: 'Pop Music',
                href: '#genre/pop',
            },
            {
                title: 'Rock & Metal',
                href: '#genre/rock',
            },
            {
                title: 'Hip Hop',
                href: '#genre/hiphop',
            },
            {
                title: 'Electronic',
                href: '#genre/electronic',
            },
            {
                title: 'Classical',
                href: '#genre/classical',
            },
            {
                title: 'Jazz & Blues',
                href: '#genre/jazz',
            },
            {
                title: 'Country',
                href: '#genre/country',
            },
        ],
    },
    {
        group: 'Regional Music',
        items: [
            {
                title: 'Hindi Songs',
                href: '#language/hindi',
            },
            {
                title: 'Tamil Music',
                href: '#language/tamil',
            },
            {
                title: 'Telugu Hits',
                href: '#language/telugu',
            },
            {
                title: 'Punjabi Songs',
                href: '#language/punjabi',
            },
            {
                title: 'English Hits',
                href: '#language/english',
            },
            {
                title: 'Regional Mix',
                href: '#language/mix',
            },
        ],
    },
    {
        group: 'Support',
        items: [
            {
                title: 'Help Center',
                href: '#help',
            },
            {
                title: 'Privacy Policy',
                href: '#privacy',
            },
            {
                title: 'Terms of Service',
                href: '#terms',
            },
            {
                title: 'About Us',
                href: '#about',
            },
        ],
    },
]

export default function FooterSection() {
    return (
        <footer className="border-t bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-20 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
            <div className="mb-8 border-b border-slate-200 dark:border-slate-700 md:mb-12">
                <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6 px-6 pb-6">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                            <Music className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Music Search Engine
                            </h3>
                            <p className="text-sm text-muted-foreground">Discover millions of songs</p>
                        </div>
                    </div>
                    
                    {/* Social Media Links */}
                    <div className="flex flex-wrap justify-center gap-4 text-sm">
                        <Link
                            href="https://open.spotify.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Spotify"
                            className="text-muted-foreground hover:text-green-600 transition-colors block p-2 rounded-full hover:bg-green-50">
                            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
                            </svg>
                        </Link>
                        <Link
                            href="https://music.apple.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Apple Music"
                            className="text-muted-foreground hover:text-black transition-colors block p-2 rounded-full hover:bg-gray-50">
                            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.997 6.124c0-.738-.065-1.47-.24-2.19-.317-1.31-1.062-2.31-2.18-3.043C21.003.517 20.373.285 19.7.164c-.517-.093-1.038-.135-1.564-.15-.04-.001-.08-.004-.12-.004H5.986c-.04 0-.08.003-.12.004-.525.015-1.047.057-1.563.15-.674.121-1.304.353-1.878.727-1.118.733-1.863 1.734-2.18 3.043-.175.72-.24 1.452-.24 2.19v11.991c0 .738.065 1.47.24 2.189.317 1.31 1.062 2.31 2.18 3.043.574.374 1.204.606 1.878.727.516.093 1.038.135 1.563.15.04.001.08.004.12.004h12.028c.04 0 .08-.003.12-.004.526-.015 1.047-.057 1.564-.15.673-.121 1.303-.353 1.877-.727 1.118-.734 1.863-1.734 2.18-3.043.175-.719.24-1.451.24-2.189V6.124zM18.731 16.748c-.129.702-.41 1.334-.826 1.846-.298.367-.633.677-1.006.939-.319.224-.652.401-.998.535-.377.146-.764.232-1.158.265-.317.027-.636.038-.955.038H9.212c-.319 0-.638-.011-.955-.038-.394-.033-.781-.119-1.158-.265-.346-.134-.679-.311-.998-.535-.373-.262-.708-.572-1.006-.939-.416-.512-.697-1.144-.826-1.846-.075-.409-.094-.822-.094-1.237V8.49c0-.415.019-.828.094-1.237.129-.702.41-1.334.826-1.846.298-.367.633-.677 1.006-.939.319-.224.652-.401.998-.535.377-.146.764-.232 1.158-.265.317-.027.636-.038.955-.038h5.576c.319 0 .638.011.955.038.394.033.781.119 1.158.265.346.134.679.311.998.535.373.262.708.572 1.006.939.416.512.697 1.144.826 1.846.075.409.094.822.094 1.237v7.021c0 .415-.019.828-.094 1.237z"/>
                                <path d="M15.667 9.167c-1.157 0-2.1.943-2.1 2.1v5.6c0 .644.523 1.167 1.167 1.167s1.167-.523 1.167-1.167V12.6h1.866c.644 0 1.167-.523 1.167-1.167s-.523-1.167-1.167-1.167h-2.1z"/>
                            </svg>
                        </Link>
                        <Link
                            href="https://music.youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube Music"
                            className="text-muted-foreground hover:text-red-600 transition-colors block p-2 rounded-full hover:bg-red-50">
                            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                        </Link>
                        <Link
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="SoundCloud"
                            className="text-muted-foreground hover:text-orange-600 transition-colors block p-2 rounded-full hover:bg-orange-50">
                            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.255-2.154c-.009-.054-.049-.1-.099-.1zm1.299.058c-.088 0-.158.075-.169.171l-.145 2.096.145 2.133c.011.097.081.171.169.171.086 0 .156-.074.168-.171l.176-2.133-.176-2.096c-.012-.096-.082-.171-.168-.171zm1.356-.115c-.124 0-.224.104-.235.234l-.123 2.018.123 2.063c.011.13.111.234.235.234.123 0 .223-.104.234-.234l.145-2.063-.145-2.018c-.011-.13-.111-.234-.234-.234zm1.356.115c-.16 0-.289.134-.302.302l-.101 1.803.101 2.008c.013.169.142.302.302.302.159 0 .288-.133.301-.302l.117-2.008-.117-1.803c-.013-.168-.142-.302-.301-.302zm1.356-.23c-.195 0-.353.163-.366.367l-.078 1.636.078 1.98c.013.204.171.367.366.367.194 0 .352-.163.365-.367l.09-1.98-.09-1.636c-.013-.204-.171-.367-.365-.367zm1.356.058c-.23 0-.417.193-.431.431l-.055 1.578.055 1.962c.014.238.201.431.431.431.229 0 .416-.193.43-.431l.066-1.962-.066-1.578c-.014-.238-.201-.431-.43-.431zm1.356.172c-.265 0-.48.222-.494.494l-.033 1.406.033 1.944c.014.272.229.494.494.494.264 0 .479-.222.493-.494l.039-1.944-.039-1.406c-.014-.272-.229-.494-.493-.494zm1.356-.057c-.3 0-.544.251-.558.559l-.011 1.463.011 1.925c.014.308.258.559.558.559.299 0 .543-.251.557-.559l.013-1.925-.013-1.463c-.014-.308-.258-.559-.557-.559zm1.356.115c-.334 0-.605.279-.619.622v1.348l.009 1.906c.014.343.285.622.61.622.334 0 .605-.279.619-.622l.011-1.906-.02-1.348c-.014-.343-.285-.622-.61-.622zm1.356-.172c-.369 0-.668.308-.682.686v1.52l.002 1.887c.014.378.313.686.68.686.368 0 .667-.308.681-.686l.004-1.887-.004-1.52c-.014-.378-.313-.686-.681-.686zm1.356.229c-.403 0-.731.336-.745.75v1.291l-.001 1.868c.014.414.342.75.746.75.403 0 .731-.336.745-.75l.001-1.868-.001-1.291c-.014-.414-.342-.75-.745-.75zm1.356-.344c-.438 0-.794.365-.808.813v1.635c.014.448.37.813.808.813.437 0 .793-.365.807-.813v-1.635c-.014-.448-.37-.813-.807-.813zm1.356.459c-.472 0-.857.394-.871.881v.976c.014.487.399.881.871.881.471 0 .856-.394.87-.881v-.976c-.014-.487-.399-.881-.87-.881z"/>
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-5xl px-6">
                <div className="grid gap-12 md:grid-cols-5 md:gap-0 lg:grid-cols-4">
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-5 md:row-start-1 lg:col-span-3">
                        {links.map((link, index) => (
                            <div
                                key={index}
                                className="space-y-4 text-sm">
                                <span className="block font-semibold text-slate-900 dark:text-slate-100">{link.group}</span>
                                {link.items.map((item, index) => (
                                    <Link
                                        key={index}
                                        href={item.href}
                                        className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 block duration-150 transition-colors">
                                        <span className="flex items-center space-x-2">
                                            {item.icon && <item.icon className="w-3 h-3" />}
                                            <span>{item.title}</span>
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                    <form className="row-start-1 border-b pb-8 text-sm md:col-span-2 md:border-none lg:col-span-1">
                        <div className="space-y-4">
                            <Label
                                htmlFor="mail"
                                className="block font-semibold text-slate-900 dark:text-slate-100">
                                🎵 Music Newsletter
                            </Label>
                            <div className="flex gap-2">
                                <Input
                                    type="email"
                                    id="mail"
                                    name="mail"
                                    placeholder="Your email"
                                    className="h-9 text-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                                    Subscribe
                                </Button>
                            </div>
                            <span className="text-muted-foreground block text-sm">Get the latest music updates & releases!</span>
                        </div>
                    </form>
                </div>
                <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-slate-200 dark:border-slate-700 py-6">
                    <small className="text-muted-foreground order-last block text-center text-sm md:order-first">
                        © {new Date().getFullYear()} Music Search Engine. All rights reserved. Powered by Deezer API.
                    </small>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Shield className="w-4 h-4" />
                            <span>Secure & Private</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Globe className="w-4 h-4" />
                            <span>Global Music Access</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
