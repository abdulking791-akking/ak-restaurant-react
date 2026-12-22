const img = 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80'
const features = [
  ['🥗 Fresh Food', 'Quality ingredients.'],
  ['👨‍👩‍👧 Family Friendly', 'Comfortable atmosphere.'],
  ['🌶️ Local Taste', 'Traditional flavors.'],
  ['📱 Easy Ordering', 'Order through WhatsApp.'],
]

export default function About() {
  return (
    <section id="about" className="bg-black text-white px-5 py-20">
      <div className="max-w-3xl mx-auto text-center">
        <img src={img} alt="Restaurant interior" className="rounded-2xl w-full" />
        <h2 className="mt-8 font-serif text-3xl text-orange-500">About AK Restaurant</h2>
        <p className="mt-4 text-neutral-300">AK Restaurant is a local restaurant based in Baghderai, Swat, focused on serving flavorful food and giving our customers a comfortable dining experience.</p>
        <p className="mt-3 text-neutral-300">From traditional Pakistani dishes to popular favorites, our goal is simple: good food, good service and happy customers.</p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {features.map(([title, text]) => (
            <div key={title} className="bg-neutral-900 rounded-2xl p-4">
              <h3 className="font-bold">{title}</h3>
              <p className="text-sm text-neutral-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
