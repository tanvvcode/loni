"use client";

import React, { useState } from "react";
import { Coffee, MapPin, Phone, Clock, Star, Circle as Instagram, MessageCircle, ArrowUpRight, Check, X, ChevronLeft, ChevronRight, ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";

const PHONE = "+7-776-944-13-23";
const PHONE_TEL = "tel:+77769441323";
const WA = "https://wa.me/77769441323?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%0A%0A%D0%9F%D0%B8%D1%88%D1%83%20%D0%B8%D0%B7%20%D0%BF%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F%202%D0%93%D0%98%D0%A1.%0A%0A";
const IG = "https://instagram.com/loni_cafe";
const MAP = "https://2gis.kz/astana/firm/70000001088083045?m=71.429018%2C51.168498%2F16";

const menu = [
  { name: "Кофе с собой", desc: "Свежая обжарка, стабильный эспрессо", icon: Coffee },
  { name: "Чай с собой", desc: "Листовой, согревающий, на выбор", icon: Coffee },
  { name: "Горячий шоколад", desc: "Плотный, бархатный, по-настоящему", icon: Coffee },
  { name: "Какао", desc: "Мягкое, тёплое, с собой", icon: Coffee },
];

const orderItems = [
  { id: "cappuccino", name: "Капучино", desc: "Классический, 300 мл", price: 900 },
  { id: "latte", name: "Латте", desc: "Мягкий, 350 мл", price: 1000 },
  { id: "hot-choc", name: "Горячий шоколад", desc: "Плотный, 300 мл", price: 1100 },
  { id: "donut", name: "Пончик", desc: "Свежий, с глазурью", price: 600 },
  { id: "croissant", name: "Круассан", desc: "Слоёный, с маслом", price: 700 },
  { id: "combo", name: "Кофе + десерт", desc: "Комбо-набор", price: 1000 },
];

const gallery = [
  { src: "/uploads/url-asset-ccf6f2d3ea92.jpg", alt: "Капучино с латте-артом и два десерта на деревянном столе" },
  { src: "/uploads/url-asset-38abc5afe9d1.jpg", alt: "Открытка «Ты прекрасна!» с иллюстрацией на фоне растений" },
  { src: "/uploads/url-asset-bad92761a919.jpg", alt: "Атмосфера кафе Loni" },
  { src: "/uploads/url-asset-76e5f4e2a224.jpg", alt: "Интерьер и детали кафе Loni" },
  { src: "/uploads/url-asset-555d1ec2d76c.jpg", alt: "Гостья кафе Loni" },
  { src: "/uploads/url-asset-c1b033827bc7.jpg", alt: "Момент в кафе Loni" },
];

const reviews = [
  { name: "Daki", text: "Очень вкусный кофе и уютная атмосфера. Пончики — отдельная любовь!", rating: 5 },
  { name: "Lotus", text: "Приятное место, вежливые бариста, всё быстро и вкусно.", rating: 5 },
  { name: "Daniel", text: "Зашёл за кофе — остался за десертом. Всё на высоте.", rating: 5 },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CafeOrCoffeeShop",
      "@id": "https://loni.cafe/#cafe",
      name: "Loni",
      description: "Точка кофе и кондитерская Loni в Астане. Свежий кофе, десерты и комбо «кофе + десерт» за 1000 ₸.",
      url: "https://loni.cafe/",
      telephone: PHONE,
      image: "/uploads/url-asset-ccf6f2d3ea92.jpg",
      priceRange: "₸₸",
      servesCuisine: ["Кофе", "Десерты", "Кондитерские изделия"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "проспект Абая, 30",
        addressLocality: "Астана",
        addressRegion: "Байконыр район",
        addressCountry: "KZ",
      },
      geo: { "@type": "GeoCoordinates", latitude: 51.168498, longitude: 71.429018 },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "12:00",
        closes: "20:00",
      },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "235", bestRating: "5" },
      sameAs: [IG, MAP],
      hasMenu: {
        "@type": "Menu",
        hasMenuSection: {
          "@type": "MenuSection",
          name: "Напитки и десерты",
          hasMenuItem: orderItems.map((i) => ({
            "@type": "MenuItem",
            name: i.name,
            description: i.desc,
            offers: { "@type": "Offer", price: i.price, priceCurrency: "KZT" },
          })),
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://loni.cafe/#website",
      url: "https://loni.cafe/",
      name: "Loni — точка кофе и кондитерская в Астане",
      inLanguage: "ru-RU",
      publisher: { "@id": "https://loni.cafe/#cafe" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://loni.cafe/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Где находится кафе Loni?",
          acceptedAnswer: { "@type": "Answer", text: "Loni находится в Астане, проспект Абая, 30, Байконыр район." },
        },
        {
          "@type": "Question",
          name: "Сколько стоит комбо кофе + десерт в Loni?",
          acceptedAnswer: { "@type": "Answer", text: "Комбо «кофе + десерт» в Loni стоит 1000 ₸." },
        },
        {
          "@type": "Question",
          name: "Какие часы работы у Loni?",
          acceptedAnswer: { "@type": "Answer", text: "Loni работает ежедневно с 12:00 до 20:00." },
        },
      ],
    },
  ],
};

type CartItem = { id: string; qty: number };

export default function LoniPage() {
  const [active, setActive] = useState<number | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  const close = () => setActive(null);
  const next = () => setActive((p) => (p === null ? 0 : (p + 1) % gallery.length));
  const prev = () => setActive((p) => (p === null ? 0 : (p - 1 + gallery.length) % gallery.length));

  const addToCart = (id: string) => {
    setCart((c) => {
      const found = c.find((i) => i.id === id);
      if (found) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { id, qty: 1 }];
    });
  };
  const changeQty = (id: string, delta: number) => {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0));
  };
  const removeItem = (id: string) => setCart((c) => c.filter((i) => i.id !== id));

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => {
    const item = orderItems.find((o) => o.id === i.id);
    return s + (item ? item.price * i.qty : 0);
  }, 0);

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || cart.length === 0) return;
    setSent(true);
  };

  const resetOrder = () => {
    setSent(false);
    setCart([]);
    setName("");
    setPhone("");
    setComment("");
    setCartOpen(false);
  };

  return (
    <div lang="ru-RU" className="w-full min-h-screen bg-[#f6efe6] text-[#2a1d14] font-[Onest,sans-serif]">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;700&family=Onest:wght@300;400;500;600&display=swap&subset=cyrillic" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* NAV */}
      <header className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2" aria-label="Loni — на главную">
          <span className="w-9 h-9 rounded-full bg-[#3b2416] text-[#f6efe6] grid place-items-center font-[Unbounded] font-bold">L</span>
          <span className="font-[Unbounded] text-xl tracking-tight">Loni</span>
        </a>
        <nav aria-label="Основная навигация" className="hidden md:flex items-center gap-7 text-sm text-[#5a4433]">
          <a href="#menu" className="hover:text-[#3b2416]">Меню</a>
          <a href="#order" className="hover:text-[#3b2416]">Заказ</a>
          <a href="#gallery" className="hover:text-[#3b2416]">Атмосфера</a>
          <a href="#reviews" className="hover:text-[#3b2416]">Отзывы</a>
          <a href="#contacts" className="hover:text-[#3b2416]">Контакты</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setCartOpen(true)} aria-label="Открыть корзину" className="relative inline-flex items-center gap-2 border border-[#3b2416]/30 px-4 py-2.5 rounded-full text-sm hover:bg-[#3b2416]/5">
            <ShoppingBag size={15} /> <span className="hidden sm:inline">Корзина</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#c98a3d] text-[#f6efe6] text-[11px] grid place-items-center font-semibold">{cartCount}</span>
            )}
          </button>
          <a href={PHONE_TEL} className="hidden sm:inline-flex items-center gap-2 bg-[#3b2416] text-[#f6efe6] px-4 py-2.5 rounded-full text-sm hover:bg-[#5a3a24]">
            <Phone size={15} /> <span className="hidden lg:inline">{PHONE}</span>
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" aria-labelledby="hero-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8a6a4f] mb-5">
              <Star size={14} className="fill-[#c98a3d] text-[#c98a3d]" /> 4.9 · 395 оценок · 235 отзывов
            </span>
            <h1 id="hero-title" className="font-[Unbounded] text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Больше вкуса.<br />Больше удовольствия.
            </h1>
            <p className="mt-5 text-lg text-[#5a4433] max-w-md">
              И всё это — всего за 1000 ₸. Точка кофе и кондитерская Loni в Астане.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#order" className="inline-flex items-center gap-2 bg-[#3b2416] text-[#f6efe6] px-6 py-3.5 rounded-full font-medium hover:bg-[#5a3a24]">
                <ShoppingBag size={17} /> Заказать онлайн
              </a>
              <a href={MAP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#3b2416]/30 px-6 py-3.5 rounded-full font-medium hover:bg-[#3b2416]/5">
                <MapPin size={17} /> Открыть на карте
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-[#5a4433]">
              <span className="inline-flex items-center gap-2"><Clock size={15} /> Пн–Вс 12:00–20:00</span>
              <span className="inline-flex items-center gap-2"><MapPin size={15} /> пр. Абая, 30</span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl">
              <img src="/uploads/url-asset-ccf6f2d3ea92.jpg" alt="Капучино с латте-артом и два десерта на деревянном столе" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f6efe6] border border-[#3b2416]/10 rounded-2xl px-5 py-4 shadow-lg hidden sm:block">
              <div className="font-[Unbounded] text-2xl">1000 ₸</div>
              <div className="text-xs text-[#8a6a4f]">кофе + десерт</div>
            </div>
          </div>
        </section>

        {/* MENU */}
        <section id="menu" aria-labelledby="menu-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-t border-[#3b2416]/10">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8a6a4f]">Меню</span>
              <h2 id="menu-title" className="font-[Unbounded] text-3xl sm:text-4xl mt-2">Что у нас есть</h2>
            </div>
            <p className="text-[#5a4433] max-w-sm text-sm">Точки кофе и кондитерские изделия — всё свежее, каждый день.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {menu.map((m) => (
              <article key={m.name} className="bg-[#efe4d5] rounded-2xl p-6 border border-[#3b2416]/5">
                <m.icon size={26} className="text-[#c98a3d]" aria-hidden="true" />
                <h3 className="font-[Unbounded] text-lg mt-4">{m.name}</h3>
                <p className="text-sm text-[#5a4433] mt-1.5">{m.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-[#5a4433]">
            {["Оплата картой", "Наличный расчёт", "Перевод с карты", "Оплата по QR-коду", "Кондитерская", "Подтверждённый рейтинг"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 bg-[#efe4d5] px-3 py-1.5 rounded-full"><Check size={12} aria-hidden="true" /> {t}</span>
            ))}
          </div>
        </section>

        {/* ONLINE ORDER */}
        <section id="order" aria-labelledby="order-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-t border-[#3b2416]/10">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8a6a4f]">Онлайн-заказ</span>
              <h2 id="order-title" className="font-[Unbounded] text-3xl sm:text-4xl mt-2">Соберите свой заказ</h2>
            </div>
            <p className="text-[#5a4433] max-w-sm text-sm">Выберите позиции, укажите имя и телефон — мы свяжемся для подтверждения.</p>
          </div>
          <div className="grid lg:grid-cols-[1fr_380px] gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {orderItems.map((item) => (
                <article key={item.id} className="bg-[#efe4d5] rounded-2xl p-5 border border-[#3b2416]/5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-[Unbounded] text-lg">{item.name}</h3>
                    <p className="text-sm text-[#5a4433] mt-1">{item.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-[Unbounded] text-xl">{item.price} ₸</span>
                    <button onClick={() => addToCart(item.id)} className="inline-flex items-center gap-1.5 bg-[#3b2416] text-[#f6efe6] px-4 py-2 rounded-full text-sm hover:bg-[#5a3a24]">
                      <Plus size={14} aria-hidden="true" /> В корзину
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside aria-label="Ваш заказ" className="bg-[#efe4d5] rounded-2xl p-6 border border-[#3b2416]/5 h-fit lg:sticky lg:top-6">
              <h3 className="font-[Unbounded] text-xl mb-4">Ваш заказ</h3>
              {cart.length === 0 ? (
                <p className="text-sm text-[#8a6a4f]">Корзина пуста. Добавьте позиции из меню.</p>
              ) : (
                <ul className="space-y-3 mb-4">
                  {cart.map((c) => {
                    const item = orderItems.find((o) => o.id === c.id);
                    if (!item) return null;
                    return (
                      <li key={c.id} className="flex items-center justify-between gap-2 text-sm">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{item.name}</div>
                          <div className="text-[#8a6a4f] text-xs">{item.price} ₸ × {c.qty}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={() => changeQty(c.id, -1)} className="w-7 h-7 rounded-full bg-[#f6efe6] grid place-items-center hover:bg-white" aria-label="Уменьшить"><Minus size={12} /></button>
                          <span className="w-6 text-center">{c.qty}</span>
                          <button onClick={() => changeQty(c.id, 1)} className="w-7 h-7 rounded-full bg-[#f6efe6] grid place-items-center hover:bg-white" aria-label="Увеличить"><Plus size={12} /></button>
                          <button onClick={() => removeItem(c.id)} className="w-7 h-7 rounded-full text-[#8a6a4f] grid place-items-center hover:text-[#3b2416]" aria-label="Удалить"><Trash2 size={13} /></button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="flex items-center justify-between pt-4 border-t border-[#3b2416]/10">
                <span className="text-sm text-[#5a4433]">Итого</span>
                <span className="font-[Unbounded] text-xl">{cartTotal} ₸</span>
              </div>
              <button
                onClick={() => setCartOpen(true)}
                disabled={cart.length === 0}
                className="mt-4 w-full bg-[#3b2416] text-[#f6efe6] py-3 rounded-full font-medium hover:bg-[#5a3a24] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Оформить заказ
              </button>
            </aside>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" aria-labelledby="gallery-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-t border-[#3b2416]/10">
          <div className="mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8a6a4f]">Атмосфера</span>
            <h2 id="gallery-title" className="font-[Unbounded] text-3xl sm:text-4xl mt-2">Загляните внутрь</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {gallery.map((g, i) => (
              <button key={g.src} onClick={() => setActive(i)} aria-label={`Открыть фото: ${g.alt}`} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
                <img src={g.src} alt={g.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </button>
            ))}
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" aria-labelledby="reviews-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-t border-[#3b2416]/10">
          <div className="flex items-center gap-3 mb-8">
            <Star size={22} className="fill-[#c98a3d] text-[#c98a3d]" aria-hidden="true" />
            <h2 id="reviews-title" className="font-[Unbounded] text-3xl sm:text-4xl">4.9 из 5</h2>
            <span className="text-[#8a6a4f] text-sm">· 235 отзывов</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {reviews.map((r) => (
              <article key={r.name} className="bg-[#efe4d5] rounded-2xl p-6 border border-[#3b2416]/5">
                <div className="flex gap-0.5 mb-3" aria-label={`Оценка ${r.rating} из 5`}>
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} className="fill-[#c98a3d] text-[#c98a3d]" aria-hidden="true" />)}
                </div>
                <p className="text-[#3b2416]">«{r.text}»</p>
                <p className="mt-4 text-sm text-[#8a6a4f]">— {r.name}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACTS */}
        <section id="contacts" aria-labelledby="contacts-title" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-t border-[#3b2416]/10">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8a6a4f]">Контакты</span>
              <h2 id="contacts-title" className="font-[Unbounded] text-3xl sm:text-4xl mt-2 mb-6">Как нас найти</h2>
              <ul className="space-y-4 text-[#3b2416]">
                <li className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 text-[#c98a3d]" aria-hidden="true" /> г. Астана, проспект Абая, 30, Байконыр район</li>
                <li className="flex items-start gap-3"><Clock size={18} className="mt-0.5 text-[#c98a3d]" aria-hidden="true" /> Пн–Вс: 12:00–20:00</li>
                <li className="flex items-start gap-3"><Phone size={18} className="mt-0.5 text-[#c98a3d]" aria-hidden="true" /> <a href={PHONE_TEL} className="hover:underline">{PHONE}</a></li>
                <li className="flex items-start gap-3"><Instagram size={18} className="mt-0.5 text-[#c98a3d]" aria-hidden="true" /> <a href={IG} target="_blank" rel="noreferrer" className="hover:underline">@loni_cafe</a></li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#3b2416] text-[#f6efe6] px-6 py-3.5 rounded-full font-medium hover:bg-[#5a3a24]">
                  <MapPin size={17} /> Построить маршрут
                </a>
                <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#3b2416]/30 px-6 py-3.5 rounded-full font-medium hover:bg-[#3b2416]/5">
                  <MessageCircle size={17} /> WhatsApp
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
              <img src="/uploads/url-asset-80dd3f547cc0.jpg" alt="Светлая вывеска кафе LONI с рисунком пончика на зелёном фасаде" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-10 border-t border-[#3b2416]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#8a6a4f]">
        <span className="font-[Unbounded] text-[#3b2416]">Loni · Точки кофе</span>
        <span>© {new Date().getFullYear()} Loni. Астана.</span>
        <a href={MAP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#3b2416]">2ГИС <ArrowUpRight size={14} /></a>
      </footer>

      {/* LIGHTBOX MODAL */}
      {active !== null && (
        <div className="fixed inset-0 z-50 bg-[#2a1d14]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8" onClick={close} role="dialog" aria-modal="true" aria-label="Просмотр фото">
          <button onClick={close} className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#f6efe6] text-[#3b2416] grid place-items-center hover:bg-white" aria-label="Закрыть">
            <X size={20} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 sm:left-8 w-11 h-11 rounded-full bg-[#f6efe6]/90 text-[#3b2416] grid place-items-center hover:bg-white" aria-label="Предыдущее фото">
            <ChevronLeft size={22} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 sm:right-8 w-11 h-11 rounded-full bg-[#f6efe6]/90 text-[#3b2416] grid place-items-center hover:bg-white" aria-label="Следующее фото">
            <ChevronRight size={22} />
          </button>
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={gallery[active].src} alt={gallery[active].alt} className="w-full max-h-[78vh] object-contain rounded-xl" />
            <figcaption className="mt-4 text-center text-[#f6efe6] text-sm">{gallery[active].alt}</figcaption>
          </figure>
        </div>
      )}

      {/* CART / CHECKOUT MODAL */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-[#2a1d14]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8" onClick={() => setCartOpen(false)} role="dialog" aria-modal="true" aria-label="Оформление заказа">
          <div className="bg-[#f6efe6] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-[Unbounded] text-2xl">{sent ? "Заказ принят" : "Оформление заказа"}</h3>
              <button onClick={() => setCartOpen(false)} className="w-9 h-9 rounded-full bg-[#efe4d5] grid place-items-center hover:bg-[#e5d7c4]" aria-label="Закрыть">
                <X size={18} />
              </button>
            </div>

            {sent ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-[#c98a3d] text-[#f6efe6] grid place-items-center mx-auto mb-4">
                  <Check size={26} />
                </div>
                <p className="text-[#3b2416] mb-2">Спасибо, {name}!</p>
                <p className="text-sm text-[#5a4433] mb-6">Мы свяжемся с вами по номеру {phone} для подтверждения заказа.</p>
                <button onClick={resetOrder} className="bg-[#3b2416] text-[#f6efe6] px-6 py-3 rounded-full font-medium hover:bg-[#5a3a24]">Новый заказ</button>
              </div>
            ) : (
              <form onSubmit={submitOrder} className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#5a4433] mb-2">Состав заказа</h4>
                  {cart.length === 0 ? (
                    <p className="text-sm text-[#8a6a4f]">Корзина пуста.</p>
                  ) : (
                    <ul className="space-y-2 bg-[#efe4d5] rounded-xl p-3">
                      {cart.map((c) => {
                        const item = orderItems.find((o) => o.id === c.id);
                        if (!item) return null;
                        return (
                          <li key={c.id} className="flex items-center justify-between text-sm">
                            <span>{item.name} × {c.qty}</span>
                            <span className="font-medium">{item.price * c.qty} ₸</span>
                          </li>
                        );
                      })}
                      <li className="flex items-center justify-between pt-2 border-t border-[#3b2416]/10 font-[Unbounded]">
                        <span>Итого</span>
                        <span>{cartTotal} ₸</span>
                      </li>
                    </ul>
                  )}
                </div>
                <div>
                  <label htmlFor="order-name" className="block text-sm font-medium text-[#5a4433] mb-1.5">Ваше имя</label>
                  <input
                    id="order-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Как к вам обращаться"
                    className="w-full px-4 py-3 rounded-xl bg-white text-[#2a1d14] border border-[#3b2416]/15 placeholder:text-[#8a6a4f]/70 focus:outline-none focus:ring-2 focus:ring-[#c98a3d] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="order-phone" className="block text-sm font-medium text-[#5a4433] mb-1.5">Телефон</label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="+7 ___ ___ __ __"
                    className="w-full px-4 py-3 rounded-xl bg-white text-[#2a1d14] border border-[#3b2416]/15 placeholder:text-[#8a6a4f]/70 focus:outline-none focus:ring-2 focus:ring-[#c98a3d] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="order-comment" className="block text-sm font-medium text-[#5a4433] mb-1.5">Комментарий (необязательно)</label>
                  <textarea
                    id="order-comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={2}
                    placeholder="Пожелания к заказу"
                    className="w-full px-4 py-3 rounded-xl bg-white text-[#2a1d14] border border-[#3b2416]/15 placeholder:text-[#8a6a4f]/70 focus:outline-none focus:ring-2 focus:ring-[#c98a3d] focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full bg-[#3b2416] text-[#f6efe6] py-3.5 rounded-full font-medium hover:bg-[#5a3a24] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Подтвердить заказ · {cartTotal} ₸
                </button>
                <p className="text-xs text-[#8a6a4f] text-center">Оплата при получении. Мы позвоним для подтверждения.</p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}