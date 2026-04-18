// ============================================
// DemoSite — пример мультиязычного сайта
// ============================================

import { useState } from 'react'
import AdminPanel, { useAdminData, defaultSections } from '../admin/AdminPanel'
import type { LocaleConfig } from '../admin/AdminPanel'
import {
  ArrowRight, Code2, Zap, TrendingUp,
  Star, Phone, MapPin, Mail as MailIcon,
  Globe, Settings, ChevronDown
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const svcIcons = [Code2, Zap, TrendingUp]

function LangPicker({ locales, cur, pick }: { locales: LocaleConfig[]; cur: string; pick: (c: string) => void }) {
  const [open, setOpen] = useState(false)
  const active = locales.find(l => l.code === cur) || locales[0]
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/60 text-sm hover:border-white/20 hover:text-white/80 transition-all"
        style={{ background: 'rgba(255,255,255,0.03)' }}>
        <Globe className="w-4 h-4" /><span className="text-base">{active.flag}</span><span>{active.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>{open && (
        <><div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
          className="absolute right-0 top-full mt-2 z-50 min-w-[180px] rounded-xl border border-white/10 overflow-hidden shadow-2xl"
          style={{ background: 'rgba(15,20,40,0.95)', backdropFilter: 'blur(20px)' }}>
          {locales.map(l => (
            <button key={l.code} onClick={() => { pick(l.code); setOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all ${cur === l.code ? 'text-[#d4a853] bg-[#d4a853]/5' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
              <span className="text-lg">{l.flag}</span><span>{l.label}</span>
              {cur === l.code && <span className="ml-auto text-[10px] text-[#d4a853]/50">●</span>}
            </button>
          ))}
        </motion.div></>
      )}</AnimatePresence>
    </div>
  )
}

export default function DemoSite({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const { getText, getImage, locales, defaultLocale } = useAdminData(defaultSections)
  const [loc, setLoc] = useState(defaultLocale)
  const t = (s: string, k: string) => getText(s, k, loc)

  return (
    <div className="min-h-screen" style={{ background: '#0a0f1e', color: '#fff' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/5" style={{ background: 'rgba(10,15,30,0.8)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)' }}>
              <Star className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold text-sm">DemoSite</span>
          </div>
          <div className="flex items-center gap-3">
            <LangPicker locales={locales} cur={loc} pick={setLoc} />
            <button onClick={onOpenAdmin}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/50 text-sm hover:border-[#d4a853]/30 hover:text-[#d4a853] transition-all"
              style={{ background: 'rgba(255,255,255,0.03)' }}>
              <Settings className="w-4 h-4" /><span className="hidden sm:inline">Админ</span>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={getImage('hero', 'background')} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,15,30,0.9) 0%, rgba(10,15,30,0.6) 50%, rgba(10,15,30,0.9) 100%)' }} />
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #d4a853, transparent 70%)', filter: 'blur(100px)' }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <motion.div key={loc} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4a853]/20 text-[#d4a853] text-xs font-medium mb-8" style={{ background: 'rgba(212,168,83,0.08)' }}>
              <Star className="w-3.5 h-3.5" />{loc === 'ru' ? 'Цифровое агентство' : loc === 'en' ? 'Digital Agency' : 'Agencia Digital'}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">{t('hero', 'title')}</h1>
            <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg">{t('hero', 'subtitle')}</p>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold text-sm"
              style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)', boxShadow: '0 4px 24px rgba(212,168,83,0.3)' }}>
              {t('hero', 'cta')}<ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div key={`a-${loc}`} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-4xl font-bold mb-6 tracking-tight">{t('about', 'title')}</h2>
            <p className="text-white/50 leading-relaxed text-lg mb-10">{t('about', 'description')}</p>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-[#d4a853] mb-1">{t('about', `stat${i}_value`)}</div>
                  <div className="text-xs text-white/30 uppercase tracking-wider">{t('about', `stat${i}_label`)}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="rounded-2xl overflow-hidden border border-white/10" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
              <img src={getImage('about', 'team_photo')} alt="" className="w-full h-80 object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.01)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div key={`s-${loc}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">{t('services', 'title')}</h2>
            <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a853, #b8860b)' }} />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => {
              const Icon = svcIcons[i - 1]
              return (
                <motion.div key={`s${i}-${loc}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-2xl border border-white/5 hover:border-[#d4a853]/20 transition-all duration-300" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                    style={{ background: 'linear-gradient(135deg, rgba(212,168,83,0.15), rgba(184,134,11,0.05))' }}>
                    <Icon className="w-6 h-6 text-[#d4a853]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{t('services', `service${i}_title`)}</h3>
                  <p className="text-white/40 leading-relaxed text-sm">{t('services', `service${i}_desc`)}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 key={`g-${loc}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight mb-12 text-center">{t('gallery', 'title')}</motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group relative aspect-square rounded-xl overflow-hidden border border-white/5">
                <img src={getImage('gallery', `image${i}`)} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.01)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div key={`c-${loc}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight mb-4">{t('contact', 'title')}</h2>
            <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a853, #b8860b)' }} />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: MailIcon, val: t('contact', 'email') },
              { icon: Phone, val: t('contact', 'phone') },
              { icon: MapPin, val: t('contact', 'address') },
            ].map((item, i) => (
              <motion.div key={`c${i}-${loc}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/5 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <item.icon className="w-6 h-6 text-[#d4a853] mx-auto mb-3" />
                <div className="text-white/80 text-sm">{item.val}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/5 text-center">
        <p className="text-white/20 text-sm">© {new Date().getFullYear()} · Content managed via admin panel</p>
      </footer>
    </div>
  )
}
