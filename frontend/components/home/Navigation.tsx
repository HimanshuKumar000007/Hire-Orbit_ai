"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Orbit, ChevronRight, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getSupabaseClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { resetMixpanel } from '@/lib/mixpanel';

const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'Govt Jobs', href: '/gov' },
  { label: 'Blog', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navigation({ variant = 'dark' }: { variant?: 'dark' | 'light' } = {}) {
  const isLight = variant === 'light';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [hasResume, setHasResume] = useState(false);
  const router = useRouter();
  const supabase = getSupabaseClient();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      if (session) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', session.user.id)
          .single();
        
        const uploaded = profileData?.resume_url || (profileData?.skills && profileData?.skills.length > 0) || (profileData?.role && profileData?.role !== "Unknown");
        setHasResume(uploaded);
      }
    };
    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        setHasResume(false);
      } else {
        checkAuth();
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    resetMixpanel();
    setSession(null);
    setHasResume(false);
    router.push('/');
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLight
            ? isScrolled
              ? 'bg-white/95 backdrop-blur-xl border-b border-zinc-200 shadow-sm'
              : 'bg-white border-b border-zinc-200/80'
            : isScrolled
              ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-white/5'
              : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-glow-sm">
                  <Orbit className="w-5 h-5 text-white" />
                </div>
                <div className="absolute inset-0 rounded-lg bg-emerald-500/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className={`text-lg font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                HireOrbit<span className={isLight ? 'text-emerald-600' : 'text-emerald-400'}>AI</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm transition-colors relative group py-1 ${
                    isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {session ? (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button
                      variant="ghost"
                      onClick={handleSignOut}
                      className={
                        isLight
                          ? 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button asChild className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all">
                      <Link href={hasResume ? "/dashboard" : "/onboarding"}>
                        {hasResume ? "Dashboard" : "Upload Resume"}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button
                      asChild
                      variant="ghost"
                      className={
                        isLight
                          ? 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }
                    >
                      <Link href="/login">Sign In</Link>
                    </Button>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button asChild className="bg-emerald-500 hover:bg-emerald-400 text-white shadow-glow-sm hover:shadow-glow transition-all">
                      <Link href="/signup">
                        Get Started
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 ${
                isLight ? 'text-zinc-700 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 lg:hidden"
          >
            <div
              className={`backdrop-blur-xl border-b p-4 ${
                isLight
                  ? 'bg-white/95 border-zinc-200 shadow-lg'
                  : 'bg-zinc-950/95 border-white/5'
              }`}
            >
              <nav className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                      isLight
                        ? 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div
                className={`mt-4 pt-4 border-t space-y-2 ${
                  isLight ? 'border-zinc-200' : 'border-white/5'
                }`}
              >
                {session ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleSignOut();
                        setIsMobileMenuOpen(false);
                      }}
                      className={
                        isLight
                          ? 'w-full bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-50'
                          : 'w-full bg-white/5 border-white/10 text-zinc-300'
                      }
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                    <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-500 text-white">
                      <Link href={hasResume ? "/dashboard" : "/onboarding"} onClick={() => setIsMobileMenuOpen(false)}>
                        {hasResume ? "Dashboard" : "Upload Resume"}
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      asChild
                      variant="outline"
                      className={
                        isLight
                          ? 'w-full bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-50'
                          : 'w-full bg-white/5 border-white/10 text-zinc-300'
                      }
                    >
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
                    </Button>
                    <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-500 text-white">
                      <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>Get Started Free</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
