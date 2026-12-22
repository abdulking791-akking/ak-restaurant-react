import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const send = () => {
    const text = encodeURIComponent(`Assalamualaikum AK Restaurant. My name is ${name}. ${message}`)
    window.open(`https://wa.me/923422678029?text=${text}`, '_blank')
  }
  const field = 'w-full bg-neutral-800 rounded-xl p-3'
  return (
    <section id="contact" className="bg-neutral-950 text-white px-5 py-20">
      <h2 className="font-serif text-3xl text-center text-orange-500">Contact Us</h2>
      <div className="max-w-md mx-auto mt-8 space-y-3">
        <p>📍 Baghderai, Swat, Khyber Pakhtunkhwa</p>
        <p>📞 +92 342 2678029</p>
        <p>🕒 11:00 AM – 11:00 PM</p>
        <input className={field} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        <textarea className={field} rows="4" placeholder="Your message" value={message} onChange={e => setMessage(e.target.value)} />
        <button onClick={send} className="w-full bg-green-600 rounded-full py-3 font-semibold">Send on WhatsApp</button>
      </div>
    </section>
  )
}
