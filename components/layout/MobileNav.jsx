// components/MobileNav.jsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Folder, Book, Code, Mail, User, Shield, MenuIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function MobileNav({ navItems, setIsOpen, user }) {
  const pathname = usePathname();

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);
  // Contact lives in the sheet, so the Menu button carries its active state.
  const menuActive = isActive('/contact') || isActive('/admin');
  const iconMap = {
    Home: <Home className="h-5 w-5" />,
    Projects: <Folder className="h-5 w-5" />,
    Blog: <Book className="h-5 w-5" />,
    Snippets: <Code className="h-5 w-5" />,
    Contact: <Mail className="h-5 w-5" />,
  };

  // Animation variants for sheet items
  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.06)] dark:border-neutral-800 dark:bg-neutral-950 lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-center justify-around px-1 py-2">
        {/* Main Navigation Items */}
        {navItems.slice(0, 4).map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-[3.5rem] flex-col items-center rounded-xl px-2 py-1.5 transition-colors ${
                active
                  ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                  : 'text-stone-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              {iconMap[item.label]}
              <span className="mt-1 text-[11px] leading-none">{item.label}</span>
              <span
                aria-hidden="true"
                className={`mt-1 h-1 w-1 rounded-full ${
                  active ? 'bg-emerald-600' : 'bg-transparent'
                }`}
              />
            </Link>
          );
        })}

        {/* Conditional User/Admin Button */}
        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className={`flex min-w-[3.5rem] flex-col items-center rounded-xl px-2 py-1.5 transition-colors ${
                menuActive
                  ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                  : 'text-stone-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
              onClick={() => setIsOpen(true)}
            >
              {user && user.isAdmin ? (
                <Shield className="h-5 w-5" />
              ) : (
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.image || ''} alt={user?.name || 'User'} />
                  <AvatarFallback>
                    <MenuIcon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              <span className="mt-1 text-[11px] leading-none">{user && user.isAdmin ? 'Admin' : 'Menu'}</span>
              <span
                aria-hidden="true"
                className={`mt-1 h-1 w-1 rounded-full ${
                  menuActive ? 'bg-emerald-600' : 'bg-transparent'
                }`}
              />
            </button>
          </SheetTrigger>

          <SheetContent side="right" className="w-[300px] bg-white dark:bg-neutral-950 sm:w-[400px]">
            <div className="py-6 space-y-6">
              {/* User Info */}
              <div className="flex items-center gap-3 px-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user?.image || ''} alt={user?.name || 'User'} />
                  <AvatarFallback>
                    <User className="h-6 w-6" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {user?.name || 'Guest'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email || ''}</p>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <motion.div key={item.href} variants={itemVariants} initial="hidden" animate="visible">
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-md px-4 py-3 text-lg font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : 'text-neutral-700 hover:bg-stone-100 hover:text-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-white'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {iconMap[item.label]}
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Admin Button (if isAdmin) */}
                {user && user.isAdmin && (
                  <motion.div variants={itemVariants} initial="hidden" animate="visible">
                    <Link
                      href="/admin/dashboard"
                      className="flex items-center gap-3 rounded-md px-4 py-3 text-lg font-medium text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950"
                      onClick={() => setIsOpen(false)}
                    >
                      <Shield className="h-5 w-5" />
                      Admin Dashboard
                    </Link>
                  </motion.div>
                )}
              </div>

              {/* Contact Button */}
              <div className="pt-4 border-t">
                <Button
                  variant="outline"
                  className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-600 dark:text-emerald-400 dark:hover:bg-emerald-950"
                  asChild
                >
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}