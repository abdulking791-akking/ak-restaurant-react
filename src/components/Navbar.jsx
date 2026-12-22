import { useState } from 'react'

const links = ['Home', 'Menu', 'About', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 inset-x-0 z-10 bg-black/60 backdrop-blur-md border-b border-white/10 text-white px-5 py-4">
      <div className="flex justify-between items-center">
        <span className="font-serif text-2xl text-orange-500">AK Restaurant</span>
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)}>☰</button>
        <div className="hidden md:flex gap-6">
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-3 pt-4 md:hidden">
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)}
        </div>
      )}
    </nav>
  )
}
