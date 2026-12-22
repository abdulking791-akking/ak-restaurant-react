import { useState } from 'react'

const items = [
  { name: 'Special Chicken Karahi', img: "https://www.pakistanrecipes.com/cdn\n/recipes/chicken_karahi_optimized.jpg", price: 1200, icon: '🍲' },
  { name: 'Beef Seekh Kabab', img: "./kabab.jpg", price: 860, icon: '🍢' },
  { name: 'Fajita Roll', img: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com\n/media/recipe_pics_v2/medium/applebees_chicken_fajita_rollup.jpg", price: 350, icon: '🌯' },
  { name: 'Chicken Tikka', img: "https://www.recipesworld.co.uk/images\n/167335672526979166.webp", price: 450, icon: '🍗' },
  { name: 'Fresh Naan', img: "https://snapcalorie-webflow-website.s3.us-east-2\n.amazonaws.com/media/food_pics_v2/medium/plain_naan.jpg", price: 60, icon: '🫓' },
  { name: 'Chicken Pasta', img: "https://www.laruota.ca/images/products\n/d02597d78c087fd5ba41665a4cd9174ad09bf304831b487bcfe84f6c_fc1028f51a74ef70.jpg", price: 450, icon: '🍝' },
]

function Card({ name, price, img }) {
  const [qty, setQty] = useState(1)
  const text = encodeURIComponent(`Assalamualaikum AK Restaurant, I want ${qty} x ${name} (PKR ${qty * price})`)
  return (
    <div className="bg-neutral-900 rounded-3xl p-6 text-center border border-white/10 shadow-xl hover:-translate-y-1 hover:border-orange-500 transition duration-300">
      <img src={img} alt={name} className="w-full h-48 object-cover rounded-2xl" />
      <h3 className="mt-3 font-serif text-xl">{name}</h3>
      <p className="text-orange-500">PKR {price}</p>
      <div className="my-4 flex justify-center items-center gap-5">
        <button className="w-10 h-10 rounded-full bg-neutral-700" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
        <span>{qty}</span>
        <button className="w-10 h-10 rounded-full bg-neutral-700" onClick={() => setQty(qty + 1)}>+</button>
      </div>
      <p className="mb-4">Total: PKR {qty * price}</p>
      <a href={`https://wa.me/923422678029?text=${text}`} className="block bg-orange-500 rounded-full py-3 font-semibold">Order Now 🍽️</a>
    </div>
  )
}

export default function Menu() {
  return (
    <section id="menu" className="bg-neutral-950 text-white px-5 py-20">
      <h2 className="font-serif text-4xl text-center mb-10">Our Menu</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {items.map(item => <Card key={item.name} {...item} />)}
      </div>
    </section>
  )
}
