const bg = 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6 text-white bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.65), #0a0a0a), url(${bg})` }}>
      <p className="mb-3 text-xs tracking-[0.3em] uppercase text-orange-500">Baghderai, Swat</p>
      <h1 className="font-serif text-5xl md:text-7xl leading-tight">AK Restaurant</h1>
      <p className="mt-5 max-w-md font-light text-neutral-200">Delicious food, traditional flavors, warm hospitality and the taste of Swat.</p>
      <div className="mt-8 flex gap-4">
        <a href="#menu" className="bg-orange-500 px-5 py-3 rounded-full font-semibold hover:scale-105 transition">View Menu 🍽️</a>
        <a href="#contact" className="border border-white px-5 py-3 rounded-full">Contact Us</a>
      </div>
    </section>
  )
}
