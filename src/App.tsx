import { useEffect, useRef, useState } from 'react'
import { Brand, DietaryLabels, Heading, Icon, LinkButton, ProductCard, Seal, Spark } from './BakeryUI'
import { brand, categories, gallery, imagePath, links, products, reviews, type BakeryImage, type Category, type Product } from './bakery'

type Preview = { kind: 'product'; item: Product } | { kind: 'gallery'; item: BakeryImage }
const enquiryText = (item?: string) => `Hello Sweet Crumbs! I'd like to enquire about ${item ?? 'a bakery order'}.\n\nPickup date:\nQuantity:\nAny other details:`
const whatsappLink = (item?: string) => `https://wa.me/${brand.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(enquiryText(item))}`
const customCake = 'a custom celebration cake'

function Instagram() {
  const label = <><Icon name="instagram" size={16} /> Instagram{brand.instagram ? <Icon name="diagonal" size={13} /> : ' · link pending'}</>
  return brand.instagram ? <a className="social" href={brand.instagram} target="_blank" rel="noreferrer">{label}</a> : <span className="social">{label}</span>
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home')
  const [category, setCategory] = useState<Category>('All')
  const [scrolled, setScrolled] = useState(false)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [enquiry, setEnquiry] = useState<string>()
  const [review, setReview] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!navOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false)
        menuToggle.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [navOpen])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = dialog.current
    if (preview && element && !element.open) element.showModal()
  }, [preview])

  const quickView = (item: Product) => setPreview({ kind: 'product', item })
  const visibleProducts = category === 'All' ? products : products.filter((item) => item.category === category)
  const currentReview = reviews[review]

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div id="home" />
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <Brand />
        <nav className={`main-nav${navOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setNavOpen(false)}>{label}</a>)}
          <a className="mobile-order" href="#contact" onClick={() => setNavOpen(false)}>Order Now <Icon name="diagonal" size={16} /></a>
        </nav>
        <div className="header-order"><LinkButton href="#contact" icon="diagonal">Order Now</LinkButton></div>
        <button ref={menuToggle} className="nav-toggle round-button" type="button" aria-label={navOpen ? 'Close menu' : 'Open menu'} aria-expanded={navOpen} aria-controls="main-nav" onClick={() => setNavOpen(!navOpen)}><Icon name={navOpen ? 'close' : 'menu'} size={22} /></button>
      </div>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><Spark size={14} /> SMALL-BATCH BAKERY <span className="hero-divider" /> BENGALURU</p>
            <h1 id="hero-title">Good days begin<br className="desktop-break" /> with something<br className="desktop-break" /> <em>freshly baked.</em></h1>
            <p className="hero-description">Thoughtfully made cakes, pastries and little everyday indulgences, baked fresh with love.</p>
            <div className="hero-actions"><LinkButton href="#menu" variant="light">Explore the Menu</LinkButton><LinkButton href="#story" variant="outline">Discover Our Story</LinkButton></div>
          </div>
          <figure className="hero-figure">
            <div className="hero-image image-frame"><img src={imagePath('pistachio-hero')} alt="Pistachio rose layer cake and a slice in afternoon sunlight" width="1536" height="1024" fetchPriority="high" /></div>
            <Seal />
            <figcaption><span>01 / THE HOUSE SPECIAL</span><span>PISTACHIO ROSE CAKE</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="values">
        <div className="shell values-inner"><span>Baked fresh in small batches</span><Spark /> <span>Eggless options</span><Spark /> <span>Celebration cakes</span><Spark /> <span>Made for sharing</span></div>
      </div>

      <section className="shell section favorites" aria-label="Bestsellers" data-reveal>
        <div className="section-lead"><Heading label="01 / THE BAKE COUNTER">The usual <em>favourites.</em></Heading><p>From chai-time cookies to the last slice of cake. <span className="demo-kicker">Illustrative prices in INR</span></p></div>
        <div className="product-grid favorites-grid">{products.slice(0, 6).map((item) => <ProductCard key={item.name} product={item} onPreview={quickView} />)}</div>
        <div className="center-action"><LinkButton href="#menu" variant="outline">Explore the Full Menu</LinkButton></div>
      </section>

      <section id="story" className="story section" aria-label="Our story">
        <div className="shell story-grid" data-reveal>
          <figure className="story-figure"><div className="image-frame"><img src={imagePath('piping')} alt="A baker piping cream onto a layer cake by hand" loading="lazy" width="508" height="508" /></div><figcaption>02 / BETWEEN BATCHES</figcaption></figure>
          <div className="story-copy">
            <Heading label="02 / OUR STORY">Made slowly.<br /><em>Shared happily.</em></Heading>
            <p>Sweet Crumbs started in a Bengaluru kitchen with a borrowed mixer and the habit of sending friends home with something sweet.</p>
            <p>We bake in small batches, folding croissant dough by hand and making room for local, seasonal ingredients. When Alphonso mangoes arrive, they go straight onto the cheesecake.</p>
            <details><summary>Discover Our Story <Icon name="plus" size={16} /></summary><p>Before the shop opens, we shape the day’s bread and roll out our pastry dough by hand. The counter changes with the seasons, but there’s always a place for the bakes that started it all.</p></details>
          </div>
        </div>
      </section>

      <section className="shell section menu-section" id="menu" aria-label="The bakery menu" data-reveal>
        <Heading label="03 / THE MENU" description="Something for the table, the walk home, or just because.">Find your <em>little treat.</em></Heading>
        <div className="filters" role="group" aria-label="Filter menu by category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <p className="sr-only" aria-live="polite">Showing {visibleProducts.length} items{category === 'All' ? '' : ` in ${category}`}.</p>
        <div key={category} className="product-grid menu-grid">{visibleProducts.map((item) => <ProductCard key={item.name} product={item} onPreview={quickView} />)}</div>
        <p className="menu-note">Prices and dietary labels are illustrative. Confirm ingredients and cross-contact risks before ordering.</p>
      </section>

      <section className="celebration" aria-labelledby="celebration-heading">
        <div className="shell celebration-grid" data-reveal>
          <div className="celebration-copy"><p className="eyebrow"><Spark size={12} /> 04 / MADE TO ORDER</p><h2 id="celebration-heading">Make a little more room <em>for celebration.</em></h2><p>Birthday candles, anniversaries, or just getting everyone together. Tell us the date, how many you’re serving, and whether you’d prefer an eggless sponge.</p><a className="button button--solid" href="#contact" onClick={() => setEnquiry(customCake)}>Custom Cake Enquiry <Icon name="diagonal" size={16} /></a></div>
          <figure><div className="image-frame"><img src={imagePath('celebration')} alt="Hand-frosted celebration cake with a chocolate centre and deep pink petals" width="508" height="508" loading="lazy" /></div><figcaption>THE CELEBRATION CAKE <span>FROM ₹1,200 · DEMO PRICE</span></figcaption></figure>
        </div>
      </section>

      <section id="gallery" className="gallery-section section" aria-label="Gallery">
        <div className="shell" data-reveal>
          <Heading label="05 / THE CRUMB JOURNAL" description="The bakehouse, in five frames.">Behind <em>the bakes.</em></Heading>
          <div className="gallery-grid">{gallery.map((item) => <figure className="gallery-item" key={item.image}>
            <button className="image-frame gallery-button" type="button" aria-label={`Enlarge: ${item.alt}`} onClick={() => setPreview({ kind: 'gallery', item })}
              onPointerMove={(event) => { if (event.pointerType === 'mouse' && cursor.current) { cursor.current.style.left = `${event.clientX}px`; cursor.current.style.top = `${event.clientY}px`; cursor.current.dataset.visible = 'true' } }}
              onPointerLeave={() => { if (cursor.current) delete cursor.current.dataset.visible }}>
              <img src={imagePath(item.image)} alt={item.alt} loading="lazy" width="508" height="508" /><span className="gallery-icon"><Icon name="diagonal" size={16} /></span>
            </button><figcaption>{item.caption}</figcaption>
          </figure>)}</div>
          <span className="gallery-cursor" ref={cursor} aria-hidden="true">VIEW</span>
        </div>
      </section>

      <section className="testimonials section" aria-label="Fictional customer testimonials">
        <div className="shell testimonial-inner" data-reveal>
          <p className="eyebrow"><Spark size={13} /> 06 / KIND WORDS</p>
          <figure aria-live="polite" className="review" key={review}><blockquote>“{currentReview.quote}”</blockquote><figcaption><strong>{currentReview.name}</strong> <span>·</span> {currentReview.context}</figcaption></figure>
          <div className="review-controls"><button className="round-button" type="button" aria-label="Previous review" onClick={() => setReview((review + reviews.length - 1) % reviews.length)}><Icon name="left" /></button><span>{String(review + 1).padStart(2, '0')} / 0{reviews.length}</span><button className="round-button" type="button" aria-label="Next review" onClick={() => setReview((review + 1) % reviews.length)}><Icon name="arrow" /></button></div>
          <p className="demo-note">Fictional reviews for this bakery concept.</p>
        </div>
      </section>

      <section className="shell section visit" id="visit" aria-label="Visit us" data-reveal>
        <div>
          <Heading label="07 / VISIT THE BAKEHOUSE">See you <em>soon.</em></Heading>
          <div className="visit-details"><div><h3>Find us</h3><address>{brand.address}<br />{brand.city}</address><p>Phone: {brand.phone}<br />WhatsApp: {brand.whatsapp || '[Business WhatsApp number]'}</p><Instagram /></div><div><h3>Shop hours</h3><dl>{brand.hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl></div></div>
          <p className="demo-note">Sample location, hours, and contact details.</p>
        </div>
        <div className="map" role="img" aria-label="Illustrated demo map, not an actual bakery location">
          <svg aria-hidden="true" viewBox="0 0 550 350" preserveAspectRatio="xMidYMid slice"><rect width="550" height="350" fill="#e8e8d9"/><path d="M0 231l129 5 3 114H0ZM411 0h139v112l-100-18Z" fill="#cdd5ac"/><path d="M-10 50 562 177M-10 103l562 124M42-10l74 370M201-10l20 370M342-10l-39 370M462-10 390 360M-10 281l572-4M-10 216l572 10" stroke="#f8f3e9" strokeWidth="13" fill="none"/><path d="M-10 314 562 68M-10 80l562 117" stroke="#f8f3e9" strokeWidth="22" fill="none"/><path d="M-10 314 562 68" stroke="#d9c2a2" strokeWidth="1.6" strokeDasharray="5 4" fill="none"/></svg>
          <div className="map-label"><Icon name="pin" size={21} /> Sweet Crumbs</div><span className="map-note">ILLUSTRATED MAP / DEMO LOCATION</span>
        </div>
      </section>

      <section id="contact" className="contact" aria-label="Order enquiries"><div className="shell contact-inner"><div><Heading label="SOMETHING SWEET IN MIND?">Let’s bake <em>something.</em></Heading><p>{enquiry ? `Your WhatsApp draft is ready for ${enquiry}.` : 'A birthday cake, a pastry box, or a little something for the office? Tell us what you have in mind.'}</p></div><div><LinkButton href={whatsappLink(enquiry)} variant="light" icon="diagonal">Draft a WhatsApp Enquiry</LinkButton><p className="contact-note">{brand.whatsapp ? 'Opens WhatsApp to send your draft.' : 'Demo only · No bakery number connected'}</p></div></div></section>
    </main>

    <footer className="footer"><div className="shell"><div className="footer-main"><div><Brand /><p>{brand.tagline}</p></div><nav aria-label="Footer navigation">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="footer-contact"><span>{brand.city} · {brand.phone}</span><Instagram /><a href={whatsappLink()}>WhatsApp enquiry <Icon name="diagonal" size={13} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {brand.name}</span><span>A fictional artisan bakery website template.</span><a href="#home">Back to top ↑</a></div></div></footer>

    <dialog className={`preview-dialog${preview?.kind === 'gallery' ? ' preview-dialog--gallery' : ''}`} ref={dialog} aria-label={preview?.kind === 'product' ? preview.item.name : 'Gallery preview'} onClose={() => setPreview(null)} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      {preview && <div className="preview-content"><button className="round-button dialog-close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><Icon name="close" /></button><img src={imagePath(preview.item.image)} alt={preview.item.alt} />
        {preview.kind === 'product' ? <div className="preview-copy"><p className="eyebrow"><Spark size={12} />{preview.item.category}</p><h2>{preview.item.name}</h2><p>{preview.item.note}</p><DietaryLabels product={preview.item} /><p className="preview-price">{preview.item.price} <span>· sample price</span></p><a className="button button--solid" href="#contact" onClick={() => { setEnquiry(preview.item.name); dialog.current?.close() }}>Enquire about this bake <Icon name="arrow" size={16} /></a></div> : <p className="preview-caption">{preview.item.caption}</p>}
      </div>}
    </dialog>
  </>
}
