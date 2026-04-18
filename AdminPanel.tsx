// ╔══════════════════════════════════════════════════════════════╗
// ║  AdminPanel — Единый файл мультиязычной админ-панели        ║
// ║  Скопируйте ТОЛЬКО ЭТОТ ФАЙЛ в свой проект                 ║
// ║                                                              ║
// ║  Зависимости:                                                ║
// ║    npm i framer-motion lucide-react                          ║
// ║                                                              ║
// ║  Использование:                                              ║
// ║    import AdminPanel, { useAdminData } from './AdminPanel'   ║
// ║                                                              ║
// ║    // В компонентах сайта:                                   ║
// ║    const { getText, getImage } = useAdminData()              ║
// ║    <h1>{getText('hero','title','en')}</h1>                   ║
// ║    <img src={getImage('hero','background')} />               ║
// ║                                                              ║
// ║    // Кнопка входа в админку:                                ║
// ║    <AdminPanel onClose={() => setShow(false)} />             ║
// ╚══════════════════════════════════════════════════════════════╝

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layout, Users, Briefcase, Image, Mail, Save, RotateCcw,
  Download, Upload, LogOut, Eye, EyeOff, Check,
  ChevronRight, Type, ImageIcon, Settings, Shield,
  FileText, Sparkles, ArrowLeft, Plus, AlertCircle, Languages,
} from 'lucide-react'

// ─── Типы ────────────────────────────────────────────────────────

export interface LocaleConfig {
  code: string   // 'ru', 'en', 'es'
  label: string  // 'Русский', 'English'
  flag: string   // '🇷🇺', '🇬🇧'
}

export interface TextField {
  key: string
  label: string
  values: Record<string, string>  // { ru: 'Привет', en: 'Hello' }
  type: 'text' | 'textarea'
  placeholder?: string
}

export interface ImageField {
  key: string
  label: string
  value: string                    // URL — общий для всех языков
  altValues?: Record<string, string> // alt по языкам
}

export interface Section {
  id: string
  title: string
  icon: string
  textFields: TextField[]
  imageFields: ImageField[]
}

export interface AdminData {
  sections: Section[]
  locales: LocaleConfig[]
  defaultLocale: string
  lastUpdated: string
}

// ─── Настройки по умолчанию ──────────────────────────────────────

export const DEFAULT_LOCALES: LocaleConfig[] = [
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
]

export const DEFAULT_LOCALE = 'ru'

export const defaultSections: Section[] = [
  {
    id: 'hero', title: 'Главный экран', icon: 'Layout',
    textFields: [
      { key: 'title', label: 'Заголовок', type: 'text', placeholder: 'Введите заголовок...', values: {
        ru: 'Создаём цифровые решения', en: 'Creating Digital Solutions', es: 'Creando Soluciones Digitales' } },
      { key: 'subtitle', label: 'Подзаголовок', type: 'textarea', placeholder: 'Введите подзаголовок...', values: {
        ru: 'Мы помогаем бизнесу расти с помощью современных технологий и красивого дизайна',
        en: 'We help businesses grow with modern technology and beautiful design',
        es: 'Ayudamos a las empresas a crecer con tecnología moderna y diseño hermoso' } },
      { key: 'cta', label: 'Кнопка призыва', type: 'text', placeholder: 'Текст кнопки...', values: {
        ru: 'Начать проект', en: 'Start a Project', es: 'Iniciar un Proyecto' } },
    ],
    imageFields: [
      { key: 'background', label: 'Фоновое изображение', value: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
        altValues: { ru: 'Фон', en: 'Background', es: 'Fondo' } },
    ],
  },
  {
    id: 'about', title: 'О нас', icon: 'Users',
    textFields: [
      { key: 'title', label: 'Заголовок', type: 'text', values: {
        ru: 'О нашей команде', en: 'About Our Team', es: 'Sobre Nuestro Equipo' } },
      { key: 'description', label: 'Описание', type: 'textarea', values: {
        ru: 'Мы — команда профессионалов с 10-летним опытом в веб-разработке и дизайне.',
        en: 'We are a team of professionals with 10 years of experience in web development and design.',
        es: 'Somos un equipo de profesionales con 10 años de experiencia en desarrollo web y diseño.' } },
      { key: 'stat1_value', label: 'Статистика 1 — значение', type: 'text', values: { ru: '150+', en: '150+', es: '150+' } },
      { key: 'stat1_label', label: 'Статистика 1 — подпись', type: 'text', values: { ru: 'Проектов', en: 'Projects', es: 'Proyectos' } },
      { key: 'stat2_value', label: 'Статистика 2 — значение', type: 'text', values: { ru: '50+', en: '50+', es: '50+' } },
      { key: 'stat2_label', label: 'Статистика 2 — подпись', type: 'text', values: { ru: 'Клиентов', en: 'Clients', es: 'Clientes' } },
      { key: 'stat3_value', label: 'Статистика 3 — значение', type: 'text', values: { ru: '10', en: '10', es: '10' } },
      { key: 'stat3_label', label: 'Статистика 3 — подпись', type: 'text', values: { ru: 'Лет опыта', en: 'Years Experience', es: 'Años Experiencia' } },
    ],
    imageFields: [
      { key: 'team_photo', label: 'Фото команды', value: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
        altValues: { ru: 'Команда', en: 'Team', es: 'Equipo' } },
    ],
  },
  {
    id: 'services', title: 'Услуги', icon: 'Briefcase',
    textFields: [
      { key: 'title', label: 'Заголовок', type: 'text', values: { ru: 'Наши услуги', en: 'Our Services', es: 'Nuestros Servicios' } },
      { key: 'service1_title', label: 'Услуга 1 — название', type: 'text', values: { ru: 'Веб-разработка', en: 'Web Development', es: 'Desarrollo Web' } },
      { key: 'service1_desc', label: 'Услуга 1 — описание', type: 'textarea', values: {
        ru: 'Создаём быстрые и надёжные веб-приложения на современном стеке',
        en: 'Building fast and reliable web apps with modern tech stack',
        es: 'Construimos aplicaciones web rápidas con tecnología moderna' } },
      { key: 'service2_title', label: 'Услуга 2 — название', type: 'text', values: { ru: 'UI/UX Дизайн', en: 'UI/UX Design', es: 'Diseño UI/UX' } },
      { key: 'service2_desc', label: 'Услуга 2 — описание', type: 'textarea', values: {
        ru: 'Проектируем удобные интерфейсы, которые нравятся пользователям',
        en: 'Designing intuitive interfaces that users love',
        es: 'Diseñamos interfaces intuitivas que los usuarios aman' } },
      { key: 'service3_title', label: 'Услуга 3 — название', type: 'text', values: { ru: 'SEO оптимизация', en: 'SEO Optimization', es: 'Optimización SEO' } },
      { key: 'service3_desc', label: 'Услуга 3 — описание', type: 'textarea', values: {
        ru: 'Выводим сайты в топ поисковой выдачи',
        en: 'Ranking websites at the top of search results',
        es: 'Posicionamos sitios en los primeros resultados' } },
    ],
    imageFields: [],
  },
  {
    id: 'gallery', title: 'Галерея', icon: 'Image',
    textFields: [
      { key: 'title', label: 'Заголовок', type: 'text', values: { ru: 'Наши работы', en: 'Our Work', es: 'Nuestro Trabajo' } },
    ],
    imageFields: [
      { key: 'image1', label: 'Изображение 1', value: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80' },
      { key: 'image2', label: 'Изображение 2', value: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80' },
      { key: 'image3', label: 'Изображение 3', value: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
      { key: 'image4', label: 'Изображение 4', value: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80' },
    ],
  },
  {
    id: 'contact', title: 'Контакты', icon: 'Mail',
    textFields: [
      { key: 'title', label: 'Заголовок', type: 'text', values: { ru: 'Свяжитесь с нами', en: 'Get in Touch', es: 'Contáctenos' } },
      { key: 'email', label: 'Email', type: 'text', values: { ru: 'hello@example.com', en: 'hello@example.com', es: 'hola@example.com' } },
      { key: 'phone', label: 'Телефон', type: 'text', values: { ru: '+7 (999) 123-45-67', en: '+1 (555) 123-4567', es: '+34 912 345 678' } },
      { key: 'address', label: 'Адрес', type: 'text', values: { ru: 'Москва, ул. Примерная, 1', en: '123 Main St, New York', es: 'Calle Ejemplo 1, Madrid' } },
    ],
    imageFields: [],
  },
]

// ─── Хранилище (localStorage) ────────────────────────────────────

const STORAGE_KEY = 'admin_panel_data'

function loadData(): AdminData | null {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : null } catch { return null }
}

function saveData(d: AdminData) {
  d.lastUpdated = new Date().toISOString()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(d))
  window.dispatchEvent(new CustomEvent('admin-data-updated', { detail: d }))
}

function mergeTexts(defs: TextField[], saved?: TextField[]): TextField[] {
  if (!saved) return defs
  return defs.map(tf => {
    const s = saved.find(x => x.key === tf.key)
    if (!s) return tf
    const merged = { ...tf.values }
    if (s.values) Object.entries(s.values).forEach(([k, v]) => { merged[k] = v })
    // обратная совместимость со старым форматом { value: "..." }
    if ('value' in s && typeof (s as Record<string, unknown>).value === 'string') merged.ru = (s as Record<string, unknown>).value as string
    return { ...tf, values: merged }
  })
}

function mergeImages(defs: ImageField[], saved?: ImageField[]): ImageField[] {
  if (!saved) return defs
  return defs.map(imf => {
    const s = saved.find(x => x.key === imf.key)
    return s ? { ...imf, value: s.value, altValues: { ...imf.altValues, ...s.altValues } } : imf
  })
}

export function initData(
  sections: Section[] = defaultSections,
  locales: LocaleConfig[] = DEFAULT_LOCALES,
  defaultLocale: string = DEFAULT_LOCALE,
): AdminData {
  const saved = loadData()
  const locs = saved?.locales?.length ? saved.locales : locales
  const dl = saved?.defaultLocale || defaultLocale
  if (saved?.sections?.length) {
    const merged = sections.map(sec => {
      const ss = saved.sections.find(x => x.id === sec.id)
      return ss ? { ...sec, textFields: mergeTexts(sec.textFields, ss.textFields), imageFields: mergeImages(sec.imageFields, ss.imageFields) } : sec
    })
    return { sections: merged, locales: locs, defaultLocale: dl, lastUpdated: saved.lastUpdated }
  }
  return { sections, locales: locs, defaultLocale: dl, lastUpdated: new Date().toISOString() }
}

function updText(d: AdminData, sid: string, key: string, loc: string, val: string): AdminData {
  return { ...d, sections: d.sections.map(s => s.id === sid ? { ...s, textFields: s.textFields.map(tf => tf.key === key ? { ...tf, values: { ...tf.values, [loc]: val } } : tf) } : s) }
}

function updImg(d: AdminData, sid: string, key: string, url: string): AdminData {
  return { ...d, sections: d.sections.map(s => s.id === sid ? { ...s, imageFields: s.imageFields.map(imf => imf.key === key ? { ...imf, value: url } : imf) } : s) }
}

function updImgAlt(d: AdminData, sid: string, key: string, loc: string, alt: string): AdminData {
  return { ...d, sections: d.sections.map(s => s.id === sid ? { ...s, imageFields: s.imageFields.map(imf => imf.key === key ? { ...imf, altValues: { ...imf.altValues, [loc]: alt } } : imf) } : s) }
}

function addLoc(d: AdminData, loc: LocaleConfig): AdminData {
  return d.locales.find(l => l.code === loc.code) ? d : { ...d, locales: [...d.locales, loc] }
}

function rmLoc(d: AdminData, code: string): AdminData {
  return { ...d, locales: d.locales.filter(l => l.code !== code), defaultLocale: d.defaultLocale === code ? (d.locales[0]?.code || 'ru') : d.defaultLocale }
}

function resetData(sections: Section[], locales: LocaleConfig[], dl: string): AdminData {
  const d: AdminData = { sections, locales, defaultLocale: dl, lastUpdated: new Date().toISOString() }
  saveData(d); return d
}

function exportData(d: AdminData) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }))
  a.download = `admin-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
}

async function importData(file: File): Promise<AdminData> {
  return new Promise((ok, fail) => {
    const r = new FileReader()
    r.onload = e => { try { const d = JSON.parse(e.target!.result as string) as AdminData; if (!d.sections) throw 0; d.locales ||= DEFAULT_LOCALES; d.defaultLocale ||= DEFAULT_LOCALE; saveData(d); ok(d) } catch { fail(new Error('Bad format')) } }
    r.onerror = fail; r.readAsText(file)
  })
}

// ─── Хук useAdminData ────────────────────────────────────────────

export function useAdminData(
  sections: Section[] = defaultSections,
  locales: LocaleConfig[] = DEFAULT_LOCALES,
  defaultLocale: string = DEFAULT_LOCALE,
) {
  const [data, setData] = useState<AdminData>(() => initData(sections, locales, defaultLocale))

  useEffect(() => {
    const h = (e: Event) => { const d = (e as CustomEvent<AdminData>).detail; if (d) setData(d) }
    const s = () => { const d = loadData(); if (d) setData(d) }
    window.addEventListener('admin-data-updated', h)
    window.addEventListener('storage', s)
    return () => { window.removeEventListener('admin-data-updated', h); window.removeEventListener('storage', s) }
  }, [])

  const getText = useCallback((sid: string, key: string, locale?: string) => {
    const loc = locale ?? data.defaultLocale
    const sec = data.sections.find(s => s.id === sid)
    const tf = sec?.textFields.find(t => t.key === key)
    return tf ? (tf.values[loc] || tf.values[data.defaultLocale] || '') : ''
  }, [data])

  const getImage = useCallback((sid: string, key: string) => {
    const sec = data.sections.find(s => s.id === sid)
    return sec?.imageFields.find(i => i.key === key)?.value ?? ''
  }, [data])

  const getImageAlt = useCallback((sid: string, key: string, locale?: string) => {
    const loc = locale ?? data.defaultLocale
    const sec = data.sections.find(s => s.id === sid)
    const imf = sec?.imageFields.find(i => i.key === key)
    return imf?.altValues ? (imf.altValues[loc] || imf.altValues[data.defaultLocale] || '') : ''
  }, [data])

  return { data, getText, getImage, getImageAlt, locales: data.locales, defaultLocale: data.defaultLocale }
}

// ─── Хук авторизации ─────────────────────────────────────────────

function useAuth(pw: string) {
  const [ok, setOk] = useState(() => sessionStorage.getItem('admin_auth') === 'true')
  return {
    ok,
    login: (p: string) => { if (p === pw) { setOk(true); sessionStorage.setItem('admin_auth', 'true'); return true } return false },
    logout: () => { setOk(false); sessionStorage.removeItem('admin_auth') },
  }
}

// ─── Иконки ──────────────────────────────────────────────────────

const icons: Record<string, React.ElementType> = { Layout, Users, Briefcase, Image, Mail, FileText, Settings, Shield, Sparkles }

// ─── Компоненты UI ───────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: (p: string) => boolean }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(false)
  const [show, setShow] = useState(false)
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!onLogin(pw)) { setErr(true); setTimeout(() => setErr(false), 2000) } }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #1a1040 50%, #0d1b2a 100%)' }}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #d4a853, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)', filter: 'blur(80px)' }} />
      </div>
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="relative z-10 w-full max-w-md mx-4">
        <div className="rounded-2xl border border-white/10 p-8" style={{ background: 'rgba(15,20,40,0.8)', backdropFilter: 'blur(20px)' }}>
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4"
              style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)' }}>
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Админ-панель</h1>
            <p className="text-white/40 text-sm mt-1">Введите пароль для входа</p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div className="relative">
              <input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)}
                placeholder="Пароль" autoFocus
                className="w-full px-4 py-3 rounded-xl border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#d4a853]/50 focus:ring-1 focus:ring-[#d4a853]/30 transition-all"
                style={{ background: 'rgba(255,255,255,0.05)' }} />
              <button type="button" onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm tracking-wide"
              style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)', boxShadow: '0 4px 20px rgba(212,168,83,0.3)' }}>
              Войти
            </motion.button>
          </form>
          <AnimatePresence>{err && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 text-center text-red-400 text-sm">Неверный пароль</motion.div>}</AnimatePresence>
          <p className="mt-6 text-center text-white/20 text-xs">Пароль по умолчанию: admin</p>
        </div>
      </motion.div>
    </div>
  )
}

function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <AnimatePresence>{visible && (
      <motion.div initial={{ opacity: 0, y: 50, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 50, x: '-50%' }}
        className="fixed bottom-6 left-1/2 z-[100] px-6 py-3 rounded-xl border border-[#d4a853]/30 text-white text-sm font-medium shadow-2xl"
        style={{ background: 'linear-gradient(135deg, rgba(20,25,50,0.95), rgba(30,20,60,0.95))', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4a853]" />{message}</div>
      </motion.div>
    )}</AnimatePresence>
  )
}

function LocaleSwitcher({ locales, active, def, onChange, onAdd, onRm }: {
  locales: LocaleConfig[]; active: string; def: string;
  onChange: (c: string) => void; onAdd: (l: LocaleConfig) => void; onRm: (c: string) => void;
}) {
  const [showAdd, setShowAdd] = useState(false)
  const [nc, setNc] = useState(''); const [nl, setNl] = useState(''); const [nf, setNf] = useState('')
  const add = () => { if (!nc.trim() || !nl.trim()) return; onAdd({ code: nc.trim().toLowerCase(), label: nl.trim(), flag: nf.trim() || '🌐' }); setNc(''); setNl(''); setNf(''); setShowAdd(false) }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-white/40">
        <Languages className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Язык редактирования</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {locales.map(loc => {
          const on = active === loc.code; const isDef = def === loc.code
          return (
            <div key={loc.code} className="relative group">
              <button onClick={() => onChange(loc.code)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${on ? 'text-[#d4a853] border border-[#d4a853]/30' : 'text-white/40 border border-white/5 hover:text-white/70 hover:border-white/10'}`}
                style={on ? { background: 'rgba(212,168,83,0.1)' } : { background: 'rgba(255,255,255,0.02)' }}>
                <span className="text-base">{loc.flag}</span><span>{loc.label}</span>
                {isDef && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#d4a853]/15 text-[#d4a853]/70 font-semibold">DEF</span>}
              </button>
              {!isDef && locales.length > 1 && (
                <button onClick={e => { e.stopPropagation(); onRm(loc.code) }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[10px]">×</button>
              )}
            </div>
          )
        })}
        <button onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border border-dashed border-white/10 text-white/30 hover:text-[#d4a853]/70 hover:border-[#d4a853]/30 transition-all"
          style={{ background: 'rgba(255,255,255,0.01)' }}>
          <Plus className="w-3.5 h-3.5" />Добавить
        </button>
      </div>
      <AnimatePresence>{showAdd && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
          <div className="flex gap-2 p-3 rounded-lg border border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <input value={nf} onChange={e => setNf(e.target.value)} placeholder="🏳️" className="w-12 px-2 py-1.5 rounded-md border border-white/10 text-center text-sm" style={{ background: 'rgba(255,255,255,0.04)' }} />
            <input value={nc} onChange={e => setNc(e.target.value)} placeholder="Код (de)" className="w-20 px-2 py-1.5 rounded-md border border-white/10 text-white text-sm placeholder-white/20" style={{ background: 'rgba(255,255,255,0.04)' }} />
            <input value={nl} onChange={e => setNl(e.target.value)} placeholder="Название (Deutsch)" className="flex-1 px-2 py-1.5 rounded-md border border-white/10 text-white text-sm placeholder-white/20" style={{ background: 'rgba(255,255,255,0.04)' }} />
            <button onClick={add} className="px-3 py-1.5 rounded-md text-white text-sm font-medium" style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)' }}>OK</button>
          </div>
        </motion.div>
      )}</AnimatePresence>
    </div>
  )
}

function TextEditor({ field, loc, def, onChange }: {
  field: TextField; loc: string; def: string; onChange: (l: string, v: string) => void
}) {
  const Tag = field.type === 'textarea' ? 'textarea' : 'input'
  const cur = field.values[loc] ?? ''; const dv = field.values[def] ?? ''; const empty = !cur && !!dv
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">{field.label}</label>
        {empty && <span className="flex items-center gap-1 text-[10px] text-amber-400/60"><AlertCircle className="w-3 h-3" />Не переведено</span>}
      </div>
      <Tag value={cur} onChange={e => onChange(loc, e.target.value)} placeholder={dv || field.placeholder || ''}
        rows={field.type === 'textarea' ? 3 : undefined}
        className="w-full px-4 py-2.5 rounded-lg border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#d4a853]/40 focus:ring-1 focus:ring-[#d4a853]/20 transition-all resize-none"
        style={{ background: 'rgba(255,255,255,0.04)' }} />
      {loc !== def && dv && <p className="text-[11px] text-white/20 pl-1">{def.toUpperCase()}: {dv.length > 80 ? dv.slice(0, 80) + '…' : dv}</p>}
    </div>
  )
}

function ImageEditor({ field, loc, def, onUrl, onAlt }: {
  field: ImageField; loc: string; def: string; onUrl: (u: string) => void; onAlt: (l: string, a: string) => void
}) {
  const [mode, setMode] = useState<'url' | 'upload'>('url')
  const [showAlt, setShowAlt] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  const alt = field.altValues?.[loc] ?? ''
  const upload = (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = ev => onUrl(ev.target!.result as string); r.readAsDataURL(f) }

  return (
    <div className="space-y-3">
      <label className="text-xs font-medium text-white/50 uppercase tracking-wider">{field.label}</label>
      {field.value && (
        <div className="relative group rounded-lg overflow-hidden border border-white/10 aspect-video" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <img src={field.value} alt={alt || field.label} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button onClick={() => onUrl('')} className="px-3 py-1.5 rounded-lg bg-red-500/80 text-white text-xs font-medium hover:bg-red-500 transition-colors">Удалить</button>
          </div>
        </div>
      )}
      <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <button onClick={() => setMode('url')} className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${mode === 'url' ? 'bg-[#d4a853]/20 text-[#d4a853]' : 'text-white/40 hover:text-white/60'}`}>URL</button>
        <button onClick={() => setMode('upload')} className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${mode === 'upload' ? 'bg-[#d4a853]/20 text-[#d4a853]' : 'text-white/40 hover:text-white/60'}`}>Загрузить</button>
      </div>
      {mode === 'url' ? (
        <input value={field.value} onChange={e => onUrl(e.target.value)} placeholder="https://example.com/image.jpg"
          className="w-full px-4 py-2.5 rounded-lg border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#d4a853]/40 focus:ring-1 focus:ring-[#d4a853]/20 transition-all"
          style={{ background: 'rgba(255,255,255,0.04)' }} />
      ) : (
        <div>
          <input ref={ref} type="file" accept="image/*" onChange={upload} className="hidden" />
          <button onClick={() => ref.current?.click()}
            className="w-full px-4 py-2.5 rounded-lg border border-dashed border-white/20 text-white/40 text-sm hover:border-[#d4a853]/40 hover:text-[#d4a853]/70 transition-all"
            style={{ background: 'rgba(255,255,255,0.02)' }}>Нажмите чтобы выбрать файл</button>
        </div>
      )}
      <button onClick={() => setShowAlt(!showAlt)} className="flex items-center gap-1.5 text-[11px] text-white/25 hover:text-white/40 transition-colors">
        <Languages className="w-3 h-3" />{showAlt ? 'Скрыть alt-текст' : 'Alt-текст для языка'}
      </button>
      <AnimatePresence>{showAlt && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
          <input value={alt} onChange={e => onAlt(loc, e.target.value)} placeholder={`Alt-текст (${loc.toUpperCase()})`}
            className="w-full px-3 py-2 rounded-md border border-white/5 text-white text-xs placeholder-white/15 focus:outline-none focus:border-[#d4a853]/30 transition-all"
            style={{ background: 'rgba(255,255,255,0.03)' }} />
        </motion.div>
      )}</AnimatePresence>
    </div>
  )
}

function SectionEdit({ section, data, loc, def, onUpdate }: {
  section: Section; data: AdminData; loc: string; def: string; onUpdate: (d: AdminData) => void
}) {
  const Icon = icons[section.icon] || FileText
  const untranslated = section.textFields.filter(tf => !tf.values[loc] && tf.values[def]).length
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-white/5">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, rgba(212,168,83,0.2), rgba(184,134,11,0.1))' }}>
          <Icon className="w-5 h-5 text-[#d4a853]" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-white">{section.title}</h2>
          <div className="flex items-center gap-3 text-xs text-white/30">
            <span>{section.textFields.length} текстовых полей</span><span>·</span><span>{section.imageFields.length} изображений</span>
            {untranslated > 0 && loc !== def && <><span>·</span><span className="text-amber-400/60">{untranslated} не переведено</span></>}
          </div>
        </div>
      </div>
      {section.textFields.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/40"><Type className="w-4 h-4" /><span className="text-xs font-medium uppercase tracking-wider">Текстовые поля</span></div>
          <div className="space-y-4 pl-2">
            {section.textFields.map(tf => <TextEditor key={tf.key} field={tf} loc={loc} def={def} onChange={(l, v) => onUpdate(updText(data, section.id, tf.key, l, v))} />)}
          </div>
        </div>
      )}
      {section.imageFields.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/40"><ImageIcon className="w-4 h-4" /><span className="text-xs font-medium uppercase tracking-wider">Изображения</span></div>
          <div className="space-y-5 pl-2">
            {section.imageFields.map(imf => <ImageEditor key={imf.key} field={imf} loc={loc} def={def} onUrl={u => onUpdate(updImg(data, section.id, imf.key, u))} onAlt={(l, a) => onUpdate(updImgAlt(data, section.id, imf.key, l, a))} />)}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Главный компонент AdminPanel ────────────────────────────────

export default function AdminPanel({
  password = 'admin',
  sections = defaultSections,
  locales = DEFAULT_LOCALES,
  defaultLocale = DEFAULT_LOCALE,
  onClose,
}: {
  password?: string
  sections?: Section[]
  locales?: LocaleConfig[]
  defaultLocale?: string
  onClose?: () => void
}) {
  const { ok, login, logout } = useAuth(password)
  const [data, setData] = useState<AdminData>(() => initData(sections, locales, defaultLocale))
  const [activeSec, setActiveSec] = useState(sections[0]?.id ?? '')
  const [activeLoc, setActiveLoc] = useState(data.defaultLocale)
  const [toast, setToast] = useState({ message: '', visible: false })
  const [sidebar, setSidebar] = useState(true)
  const importRef = useRef<HTMLInputElement>(null)

  const flash = useCallback((m: string) => { setToast({ message: m, visible: true }); setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500) }, [])

  if (!ok) return <LoginScreen onLogin={login} />

  const cur = data.sections.find(s => s.id === activeSec)

  return (
    <div className="fixed inset-0 z-50 flex" style={{ background: '#0a0f1e' }}>
      {/* Sidebar */}
      <motion.aside animate={{ width: sidebar ? 260 : 72 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col border-r border-white/5 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(15,20,40,1), rgba(10,15,30,1))' }}>
        <div className="flex items-center gap-3 px-5 h-16 border-b border-white/5 shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)' }}>
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {sidebar && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white font-semibold text-sm tracking-wide whitespace-nowrap">Админ-панель</motion.span>}
        </div>
        <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
          {data.sections.map(s => {
            const Icon = icons[s.icon] || FileText; const on = activeSec === s.id
            return (
              <button key={s.id} onClick={() => setActiveSec(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${on ? 'text-[#d4a853]' : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
                style={on ? { background: 'rgba(212,168,83,0.1)' } : undefined}>
                <Icon className="w-4.5 h-4.5 shrink-0" />
                {sidebar && <span className="whitespace-nowrap truncate">{s.title}</span>}
                {on && sidebar && <ChevronRight className="w-3.5 h-3.5 ml-auto text-[#d4a853]/50" />}
              </button>
            )
          })}
        </nav>
        <div className="p-2 border-t border-white/5">
          <button onClick={() => setSidebar(!sidebar)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 text-sm transition-all">
            <Settings className="w-4 h-4 shrink-0" />{sidebar && <span>Свернуть</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 shrink-0"
          style={{ background: 'rgba(15,20,40,0.5)', backdropFilter: 'blur(10px)' }}>
          <div className="flex items-center gap-4">
            {onClose && <button onClick={onClose} className="text-white/30 hover:text-white/60 transition-colors"><ArrowLeft className="w-5 h-5" /></button>}
            <div>
              <h1 className="text-white font-semibold text-sm">{cur?.title ?? 'Секция'}</h1>
              <p className="text-white/30 text-xs">Редактирование контента</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input ref={importRef} type="file" accept=".json" onChange={async e => { const f = e.target.files?.[0]; if (!f) return; try { setData(await importData(f)); flash('Импортировано') } catch { flash('Ошибка импорта') } }} className="hidden" />
            <button onClick={() => importRef.current?.click()} className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-all" title="Импорт"><Upload className="w-4 h-4" /></button>
            <button onClick={() => { exportData(data); flash('Экспортировано') }} className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-all" title="Экспорт"><Download className="w-4 h-4" /></button>
            <button onClick={() => { setData(resetData(sections, locales, defaultLocale)); flash('Сброшено') }} className="p-2 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all" title="Сброс"><RotateCcw className="w-4 h-4" /></button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <motion.button onClick={() => { saveData(data); flash('Сохранено') }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium"
              style={{ background: 'linear-gradient(135deg, #d4a853, #b8860b)', boxShadow: '0 2px 12px rgba(212,168,83,0.25)' }}>
              <Save className="w-4 h-4" />Сохранить
            </motion.button>
            <button onClick={logout} className="p-2 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all" title="Выйти"><LogOut className="w-4 h-4" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto space-y-8">
            <LocaleSwitcher locales={data.locales} active={activeLoc} def={data.defaultLocale}
              onChange={setActiveLoc} onAdd={l => { setData(prev => addLoc(prev, l)); flash(`Язык «${l.label}» добавлен`) }}
              onRm={c => { setData(prev => rmLoc(prev, c)); if (activeLoc === c) setActiveLoc(data.defaultLocale); flash('Язык удалён') }} />
            <div className="border-t border-white/5" />
            <AnimatePresence mode="wait">
              {cur && (
                <motion.div key={cur.id + activeLoc} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                  <SectionEdit section={cur} data={data} loc={activeLoc} def={data.defaultLocale} onUpdate={setData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  )
}
