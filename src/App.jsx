import { useEffect, useMemo, useState } from 'react';

const drinks = [
  { id: 'matka', name: 'Matka Special Kulhad Chiya', nepali: 'मटका स्पेशल कुल्हड चिया', text: 'Brewed with Gudly Tea Masala and served in a traditional clay cup.', price: 45, badge: 'The Gudly special', icon: '♨' },
  { id: 'masala', name: 'Fresh Masala Chiya', nepali: 'फ्रेस मसला चिया', text: 'Freshly simmered, rich with milk, and full of warming tea spices.', price: 30, badge: 'A daily favourite', icon: '☕' },
  { id: 'cardamom', name: 'Cardamom Masala Chiya', nepali: 'इलाइची मसला चिया', text: 'Aromatic CTC tea with crushed cardamom and Gudly Chiya Masala.', price: 50, badge: 'Fragrant & warming', icon: '✳' },
  { id: 'jaggery', name: 'Gudly Special Chiya', nepali: 'गुडली स्पेशल चिया', text: 'Hot, comforting chiya with natural jaggery, milk, and house masala.', price: 30, badge: 'Goodness daily', icon: '☼' },
];

const orderUrl = 'https://www.gudly.com.np/tea-order/';
const branchUrl = 'https://www.gudly.com.np/branches/';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Gudly+Chiya+Adarshnagar+10+Birgunj';

function Logo({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Gudly Chiya home"><span className="brand-symbol"><span className="steam">♨</span><b>G</b></span><span className="brand-word"><b>Gudly<span> Chiya</span></b><small>GOODNESS DAILY.</small></span></a>;
}

function Header({ bagCount, onOpenBag }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['Our Chiya', '#menu'], ['Our story', '#story'], ['Birgunj branch', '#visit']];
  return <header className="site-header"><div className="top-strip"><span>✳</span> FRESHLY BREWED GOODNESS IN BIRGUNJ <i>·</i> HOTLINE HOURS 6 AM – 8 PM <span>✳</span></div><div className="nav-wrap"><Logo /><button className="mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button><nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<button className="nav-order" onClick={() => { onOpenBag(); setMenuOpen(false); }}>Order Chiya <span>↗</span><b>{bagCount}</b></button></nav></div></header>;
}

function Hero({ onOrder }) {
  return <section className="hero" id="home"><div className="hero-heading"><span className="eyebrow"><i /> AUTHENTIC NEPALI CHIYA · MADE WITH GUDLY MASALA</span><h1>A little warmth.<br /><em>A lot of goodness.</em></h1><p>Freshly brewed Gudly Chiya, served hot in Birgunj. Take a moment, pour a cup, and make it a good one.</p><div className="hero-actions"><button className="button button-gold" onClick={onOrder}>Order hot Chiya <span>↗</span></button><a className="hero-link" href="#menu">Find your favourite <span>↓</span></a></div></div><figure className="brand-banner"><img src="/assets/gudly-chiya-banner.png" alt="Gudly Goodness Daily — steaming tea poured into an earthen cup" fetchPriority="high" /><figcaption><span>GUDLY CHIYA</span><i>GOODNESS DAILY.</i><span>BIRGUNJ · NEPAL</span></figcaption></figure><div className="hero-signoff"><span>01</span><i /> YOUR EVERYDAY CUP, MADE A LITTLE MORE SPECIAL</div></section>;
}

function ValueStrip() {
  const items = [['☼', 'Freshly brewed', 'Hot, comforting Chiya'], ['✳', 'Gudly Tea Masala', 'Our signature blend'], ['◉', 'Birgunj branch', 'Adarshnagar-10']];
  return <section className="value-strip">{items.map(([icon, title, detail]) => <div className="value-item" key={title}><span className="value-icon">{icon}</span><span><b>{title}</b><small>{detail}</small></span></div>)}</section>;
}

function DrinkCard({ drink, onAdd }) {
  return <article className="drink-card"><div className={`drink-art art-${drink.id}`}><span className="art-steam">♨</span><span className="art-cup">{drink.icon}</span><span className="drink-badge">{drink.badge}</span></div><div className="drink-copy"><div className="drink-heading"><div><h3>{drink.name}</h3><p className="drink-nepali">{drink.nepali}</p></div><span className="drink-price">Rs. {drink.price}</span></div><p className="drink-description">{drink.text}</p><button className="add-button" onClick={() => onAdd(drink)}>Add to your order <span>＋</span></button></div></article>;
}

function MenuSection({ onAdd }) {
  return <section className="menu-section section-wrap" id="menu"><div className="section-heading"><div><span className="eyebrow eyebrow-gold"><i /> THE GUDLY CUPBOARD</span><h2>Find your kind<br />of <em>Chiya.</em></h2></div><div className="section-intro"><p>From a classic Masala Chiya to our signature Matka Special, there’s a little goodness for every kind of day.</p><span className="menu-source">Fresh tea · prices shown per cup</span></div></div><div className="drink-grid">{drinks.map(drink => <DrinkCard key={drink.id} drink={drink} onAdd={onAdd} />)}</div><a className="menu-foot-link" href={orderUrl} target="_blank" rel="noreferrer">See Gudly’s ready tea service <span>↗</span></a></section>;
}

function StorySection() {
  return <section className="story-section" id="story"><div className="story-ornament" aria-hidden="true">G</div><div className="story-copy"><span className="eyebrow"><i /> THE GUDLY WAY</span><h2>Not just tea.<br /><em>A little daily ritual.</em></h2><p>We bring together fresh milk, tea leaves, natural jaggery, and Gudly’s signature Himalayan Chiya Masala to make a cup that feels like a pause in your day.</p><p className="story-nepali">एक कप चिया, हरेक दिन मिठो।</p><a href="https://www.gudly.com.np/about/" target="_blank" rel="noreferrer" className="story-link">Discover Gudly <span>↗</span></a></div><div className="story-note"><span>FRESH & WARM</span><b>Goodness<br />in every<br /><em>pour.</em></b><i>✳</i></div></section>;
}

function BranchSection() {
  return <section className="branch-section section-wrap" id="visit"><div className="branch-copy"><span className="eyebrow eyebrow-gold"><i /> YOUR GUDLY, RIGHT HERE</span><h2>Birgunj,<br /><em>let’s have Chiya.</em></h2><p>Find our Birgunj Commercial Branch in Adarshnagar-10. Stop by, or order fresh hot Chiya to your home, shop, or office.</p><a className="button button-gold" href={mapUrl} target="_blank" rel="noreferrer">Get directions <span>↗</span></a></div><div className="branch-card"><div className="branch-map"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><span className="map-pin"><span>G</span></span><span className="map-label">GUDLY CHIYA<br /><small>ADARSHNAGAR · BIRGUNJ</small></span><span className="map-landmark">MAIN ROAD</span></div><div className="branch-details"><div><span className="branch-detail-icon">⌖</span><span><b>Birgunj Commercial Branch</b><small>Adarshnagar-10, Main Road, Birgunj, Parsa</small></span></div><div><span className="branch-detail-icon">◷</span><span><b>Order hotline hours</b><small>Every day · 6:00 AM – 8:00 PM</small></span></div></div><a className="branch-link" href={branchUrl} target="_blank" rel="noreferrer">More Gudly branches <span>↗</span></a></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-top"><Logo light /><p>Make it a good day.<br /><em>Make it a Gudly day.</em></p><a className="footer-up" href="#home">Back to the top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Gudly Chiya · Birgunj, Nepal</span><a href="https://www.gudly.com.np/" target="_blank" rel="noreferrer">Gudly Holding Pvt. Ltd. ↗</a><span>Goodness daily. <i>✳</i></span></div></footer>;
}

function OrderDrawer({ items, onClose, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <div className="drawer-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><aside className="order-drawer" aria-label="Your Chiya order"><div className="drawer-heading"><div><span className="eyebrow eyebrow-brown"><i /> READY WHEN YOU ARE</span><h2>Your Chiya order</h2></div><button onClick={onClose} className="drawer-close" aria-label="Close order">×</button></div>{items.length ? <><div className="cart-list">{items.map((item, index) => <div className="cart-item" key={`${item.id}-${index}`}><span className={`cart-cup art-${item.id}`}>☕</span><span><b>{item.name}</b><small>1 cup · Rs. {item.price}</small></span><button onClick={() => onRemove(index)} aria-label={`Remove ${item.name}`}>×</button></div>)}</div><div className="cart-total"><span>Subtotal</span><b>Rs. {total}</b></div><p className="cart-hint">Place your order through Gudly’s ready tea service. Branch options are available there.</p><a className="button button-brown drawer-cta" href={orderUrl} target="_blank" rel="noreferrer">Continue to Gudly ordering <span>↗</span></a></> : <div className="empty-cart"><span>☕</span><b>Your cup is still empty.</b><p>Pick a Chiya and we’ll add it to your order.</p><button className="button button-brown" onClick={onClose}>Browse the Chiya menu <span>↓</span></button></div>}</aside></div>;
}

export default function App() {
  const [bag, setBag] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');
  const total = useMemo(() => bag.reduce((sum, drink) => sum + drink.price, 0), [bag]);
  useEffect(() => { if (!toast) return undefined; const timeout = window.setTimeout(() => setToast(''), 2300); return () => window.clearTimeout(timeout); }, [toast]);
  function addDrink(drink) { setBag(items => [...items, drink]); setToast(`${drink.name} added · Rs. ${drink.price}`); }
  function removeDrink(index) { setBag(items => items.filter((_, itemIndex) => itemIndex !== index)); }

  return <div className="tea-site"><Header bagCount={bag.length} onOpenBag={() => setDrawerOpen(true)} /><main><Hero onOrder={() => setDrawerOpen(true)} /><ValueStrip /><MenuSection onAdd={addDrink} /><StorySection /><BranchSection /></main><Footer />{drawerOpen && <OrderDrawer items={bag} onClose={() => setDrawerOpen(false)} onRemove={removeDrink} />}{toast && <div className="toast show" role="status">{toast}</div>}<button className="floating-order" onClick={() => setDrawerOpen(true)} aria-label={`Open your Chiya order, ${bag.length} items`}>☕<span>Rs. {total}</span><b>{bag.length}</b></button></div>;
}
