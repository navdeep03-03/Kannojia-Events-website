import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Play,
  Pause,
  Heart,
  Sparkles,
  Flower2,
  MapPin,
  Check,
  Instagram,
  Download,
  Leaf,
} from 'lucide-react';

const img = (id) => '/images/' + id + '.jpg';
const links = [
  ['Home', 'home'],
  ['About Us', 'about'],
  ['Our Services', 'services'],
  ['Gallery', 'gallery'],
  ['Our Stories', 'stories'],
  ['Contact', 'contact'],
];
const services = [
  {
    title: 'Wedding Planning & Management',
    short: 'Thoughtfully planned. Beautifully lived.',
    image: 36836726,
    desc: 'From the first moodboard to the final farewell, every moment thoughtfully orchestrated around you.',
  },
  {
    title: 'Destination Weddings',
    short: 'Extraordinary places. Unforgettable promises.',
    image: 33417236,
    desc: 'Palace courtyards, sunlit shores, and destinations that feel like they were made for your story.',
  },
  {
    title: 'Royal & Luxury Weddings',
    short: 'A celebration worthy of your forever.',
    image: 29350113,
    desc: 'Heritage settings and exquisite experiences, brought together with a truly personal touch.',
  },
  {
    title: 'Wedding Decor & Styling',
    short: 'Your imagination, beautifully in bloom.',
    image: 39797465,
    desc: 'Artful florals, considered textures, and immersive spaces that make your celebration unmistakably yours.',
  },
  {
    title: 'Photography & Cinematography',
    short: 'For the moments you will live again.',
    image: 17680902,
    desc: 'A carefully curated creative team to capture the fleeting glances and the biggest feelings.',
  },
  {
    title: 'Pre-Wedding Celebrations',
    short: 'Let the joy begin.',
    image: 35457633,
    desc: 'From a playful haldi to a vibrant mehendi, celebrations as full of life as your love story.',
  },
  {
    title: 'Entertainment & Artist Management',
    short: 'A little spectacle. A lot of soul.',
    image: 20610635,
    desc: 'Thoughtful artist curation and seamless production for evenings that keep everyone on their feet.',
  },
  {
    title: 'Guest Hospitality & Logistics',
    short: 'Every guest, wonderfully cared for.',
    image: 36248940,
    desc: 'Warm welcomes, effortless arrivals, and attentive hospitality for everyone you hold close.',
  },
];
const gallery = [
  {
    id: 33417236,
    title: 'A royal kind of romance',
    category: 'Royal Rajasthani Weddings',
    filter: 'Royal weddings',
    sub: 'HERITAGE • TIMELESS • REGAL',
  },
  {
    id: 36248940,
    title: 'Promises, wrapped in tradition',
    category: 'Traditional Indian Weddings',
    filter: 'Traditional weddings',
    sub: 'CULTURE • CONNECTION • CELEBRATION',
  },
  {
    id: 39797465,
    title: 'Under a canopy of dreams',
    category: 'Wedding Mandap Decorations',
    filter: 'Details & décor',
    sub: 'FLORALS • TEXTURE • BEAUTY',
  },
  {
    id: 29350113,
    title: 'Somewhere unforgettable',
    category: 'Destination Weddings',
    filter: 'Destination weddings',
    sub: 'PALACES • PLACES • POSSIBILITIES',
  },
  {
    id: 36836726,
    title: 'A moment, a million feelings',
    category: 'Modern Luxury Weddings',
    filter: 'Traditional weddings',
    sub: 'INTIMATE • PERSONAL • BEAUTIFUL',
  },
  {
    id: 35457633,
    title: 'The joy before the vows',
    category: 'Haldi & Mehendi',
    filter: 'Celebrations',
    sub: 'COLOUR • LAUGHTER • TOGETHERNESS',
  },
  {
    id: 20610635,
    title: 'An evening to remember',
    category: 'Sangeet & Reception',
    filter: 'Celebrations',
    sub: 'LIGHT • LOVE • CELEBRATION',
  },
  {
    id: 32235790,
    title: 'The beauty of being you',
    category: 'Bridal Portraits',
    filter: 'Details & décor',
    sub: 'GRACE • TRADITION • YOU',
  },
];
const stories = [
  {
    quote:
      'We wanted a wedding that felt like us. Every little detail, every beautiful moment — it was more than we could have imagined.',
    names: 'Ananya & Rohan',
    place: 'A palace celebration in Rajasthan',
    image: 36248940,
  },
  {
    quote:
      'From our first conversation to the final goodbye, we felt so cared for. All we had to do was be present and enjoy our favourite people.',
    names: 'Meher & Kabir',
    place: 'An intimate destination celebration',
    image: 20610635,
  },
  {
    quote:
      'They understood the traditions that mattered to our families, and found the most beautiful way to make them feel entirely our own.',
    names: 'Ishita & Arjun',
    place: 'A celebration of love and tradition',
    image: 36836726,
  },
];
function Brand({ light = false }) {
  return (
    <a
      className={'brand ' + (light ? 'brand-light' : '')}
      href="#home"
      aria-label="Kannojia Events home"
    >
      <span className="brand-mark">
        <Leaf strokeWidth={1} />
        <span>K</span>
      </span>
      <span className="brand-type">
        KANNOJIA <small>EVENTS</small>
      </span>
    </a>
  );
}
function PopText({ children }) {
  const reduced = useReducedMotion();
  const words = (nodes) =>
    Children.map(nodes, (node) => {
      if (typeof node === 'string')
        return node.split(/(\s+)/).map((word, i) =>
          /\s/.test(word) ? (
            word
          ) : (
            <motion.span
              key={i}
              className="pop-word"
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.88 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: 'spring', stiffness: 190, damping: 19 },
                },
              }}
            >
              {word}
            </motion.span>
          ),
        );
      if (isValidElement(node) && node.props.children)
        return cloneElement(node, {}, words(node.props.children));
      return node;
    });
  return (
    <motion.span
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        visible: {
          transition: { staggerChildren: 0.055, delayChildren: 0.08 },
        },
      }}
    >
      {words(children)}
    </motion.span>
  );
}
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
      <span />
    </div>
  );
}
function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Button({
  children,
  href = '#contact',
  outline = false,
  className = '',
  ...props
}) {
  return (
    <a
      href={href}
      className={'button ' + (outline ? 'button-outline ' : '') + className}
      {...props}
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
function Modal({ children, onClose, label }) {
  const dialog = useRef(null);
  useEffect(() => {
    const active = document.activeElement;
    const el = dialog.current;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      if (active instanceof HTMLElement) active.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-label={label}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button
          className="modal-close icon-button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
function Stat({ number, suffix, label }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      setCount(number);
      return;
    }
    let start;
    let frame;
    const run = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / 1300, 1);
      setCount(Math.round(number * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [visible, number, reduced]);
  return (
    <div ref={ref} className="stat">
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}
function Contact() {
  const [brief, setBrief] = useState(null);
  const [draft, setDraft] = useState({});
  const [error, setError] = useState('');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate =
    tomorrow.getFullYear() +
    '-' +
    String(tomorrow.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(tomorrow.getDate()).padStart(2, '0');
  const submit = (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (!values.name.trim() || !values.location.trim()) {
      setError('Please add your name and preferred wedding location.');
      return;
    }
    if (!/^[+()\d\s-]{7,22}$/.test(values.phone)) {
      setError(
        'Please enter a valid phone number, including your country code.',
      );
      return;
    }
    setError('');
    setDraft(values);
    setBrief(values);
  };
  function download() {
    const text =
      'YOUR KANNOJIA EVENTS WEDDING BRIEF\n\n' +
      Object.entries(brief)
        .map(([k, v]) => k.charAt(0).toUpperCase() + k.slice(1) + ': ' + v)
        .join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-wedding-brief.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section id="contact" className="contact section-pad">
      <div className="container contact-grid">
        <Reveal className="contact-intro">
          <Eyebrow>YOUR FOREVER STARTS HERE</Eyebrow>
          <h2>
            <PopText>
              Tell us your dream.
              <br />
              Let’s make it <em>beautiful.</em>
            </PopText>
          </h2>
          <p>
            A little about you. A little about your vision.
            <br />
            And the beginning of something extraordinary.
          </p>
          <div className="contact-image">
            <img
              src={img(39797465)}
              alt="Delicate floral strings beneath a heritage wedding mandap"
              loading="lazy"
            />
            <span>
              Made of little moments.
              <br />
              <em>Remembered for a lifetime.</em>
            </span>
          </div>
        </Reveal>
        <Reveal className="form-wrap" delay={0.1}>
          {brief ? (
            <div className="form-success" role="status">
              <span className="success-icon">
                <Check />
              </span>
              <span className="eyebrow">THE FIRST CHAPTER</span>
              <h3>Your dream, put into words.</h3>
              <p>
                Thank you, {brief.name.split(' ')[0]}. Your wedding brief is
                ready to save.
              </p>
              <div className="brief-summary">
                <span>{brief.type}</span>
                <strong>{brief.location}</strong>
                <span>
                  {brief.date} · {brief.budget}
                </span>
              </div>
              <p className="form-note">
                This preview does not send enquiries. Download your brief to
                keep it and share it with your planner.
              </p>
              <button className="button" onClick={download}>
                Download your wedding brief <Download size={17} />
              </button>
              <button className="text-button" onClick={() => setBrief(null)}>
                Edit your details <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-grid">
                <label>
                  Full name <span>*</span>
                  <input
                    name="name"
                    defaultValue={draft.name || ''}
                    autoComplete="name"
                    placeholder="Your full name"
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email address <span>*</span>
                  <input
                    name="email"
                    defaultValue={draft.email || ''}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label>
                  Phone number <span>*</span>
                  <input
                    name="phone"
                    defaultValue={draft.phone || ''}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91"
                    maxLength={22}
                    required
                  />
                </label>
                <label>
                  Wedding date <span>*</span>
                  <input
                    name="date"
                    defaultValue={draft.date || ''}
                    type="date"
                    min={minDate}
                    required
                  />
                </label>
                <label>
                  Wedding location <span>*</span>
                  <input
                    name="location"
                    defaultValue={draft.location || ''}
                    placeholder="A city, a venue, a dream…"
                    maxLength={150}
                    required
                  />
                </label>
                <label>
                  Estimated budget <span>*</span>
                  <select
                    name="budget"
                    required
                    defaultValue={draft.budget || ''}
                  >
                    <option value="" disabled>
                      Select your range
                    </option>
                    <option>₹15–30 lakh</option>
                    <option>₹30–60 lakh</option>
                    <option>₹60 lakh–1 crore</option>
                    <option>₹1 crore and above</option>
                    <option>Let’s explore together</option>
                  </select>
                </label>
                <label className="full-width">
                  Type of wedding <span>*</span>
                  <select name="type" required defaultValue={draft.type || ''}>
                    <option value="" disabled>
                      What are you dreaming of?
                    </option>
                    <option>Intimate wedding</option>
                    <option>Traditional Indian wedding</option>
                    <option>Royal & luxury wedding</option>
                    <option>Destination wedding</option>
                    <option>Still dreaming — help me decide</option>
                  </select>
                </label>
                <label className="full-width">
                  Your message
                  <textarea
                    name="message"
                    defaultValue={draft.message || ''}
                    rows={3}
                    maxLength={3000}
                    placeholder="Tell us about the celebration you have in mind…"
                  />
                </label>
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="button submit-button">
                Let’s Create Your Dream Wedding <ArrowUpRight size={17} />
              </button>
              <p className="form-note">
                A beautiful beginning, with no commitments. In this preview,
                your details stay in this page and can be downloaded as a brief.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [allServices, setAllServices] = useState(false);
  const [filter, setFilter] = useState('All weddings');
  const [lightbox, setLightbox] = useState(null);
  const [film, setFilm] = useState(false);
  const [story, setStory] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const video = useRef(null);
  const hero = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ['start start', 'end start'],
  });
  const parallax = useTransform(scrollYProgress, [0, 1], [0, 70]);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 45);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  useEffect(() => {
    if (reduced) {
      video.current?.pause();
      setPaused(true);
    }
  }, [reduced]);
  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);
  const filtered = gallery.filter(
    (g) => filter === 'All weddings' || g.filter === filter,
  );
  function toggleVideo() {
    if (video.current.paused)
      video.current
        .play()
        .then(() => setPaused(false))
        .catch(() => setVideoError(true));
    else {
      video.current.pause();
      setPaused(true);
    }
  }
  function nextImage(direction) {
    const current = gallery.findIndex((g) => g.id === lightbox.id);
    setLightbox(
      gallery[(current + direction + gallery.length) % gallery.length],
    );
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={'header ' + (scrolled || menu ? 'header-solid' : '')}>
        <div className="nav-container">
          <Brand />
          <nav
            aria-label="Main navigation"
            className={menu ? 'navigation is-open' : 'navigation'}
          >
            {links.map(([label, id]) => (
              <a key={id} href={'#' + id} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </nav>
          <Button className="nav-cta">Let’s Plan Your Wedding</Button>
          <button
            className="menu-toggle icon-button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <section ref={hero} id="home" className="hero">
          <motion.div
            className="hero-media"
            style={{ y: reduced ? 0 : parallax }}
          >
            <img
              className="hero-poster"
              src={img(33417236)}
              alt="Rose-covered mandap in a sunlit Indian palace courtyard"
              fetchPriority="high"
            />
            <video
              ref={video}
              className={
                videoReady && !videoError ? 'hero-video ready' : 'hero-video'
              }
              autoPlay={!reduced}
              muted
              loop
              playsInline
              preload="metadata"
              poster={img(33417236)}
              onPlaying={() => setVideoReady(true)}
              onError={() => setVideoError(true)}
              aria-label="Silent cinematic footage of an Indian wedding ceremony"
            >
              <source src="/video/ceremony.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <div className="hero-shade" />
          <div className="hero-content container">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15 }}
            >
              <div className="hero-eyebrow">
                <span />
                LOVE, BEAUTIFULLY CELEBRATED
              </div>
              <h1>
                <PopText>
                  Creating Timeless
                  <br />
                  Weddings,
                  <br />
                  <em>Crafted With Love.</em>
                </PopText>
              </h1>
              <p>
                From intimate celebrations to grand royal affairs,
                <br className="desktop-break" /> we turn your wedding dreams
                into unforgettable experiences.
              </p>
              <div className="hero-buttons">
                <Button href="#gallery">Explore Our Weddings</Button>
                <Button outline>Plan Your Wedding</Button>
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom container">
            <a href="#about" className="scroll-cue">
              <span>
                <ArrowDown size={15} />
              </span>
              SCROLL TO DISCOVER
            </a>
            <div className="hero-caption">
              Rooted in tradition. <em>Imagined for you.</em>
            </div>
            <button
              className="video-control"
              onClick={toggleVideo}
              disabled={videoError}
              aria-label={
                paused ? 'Play background video' : 'Pause background video'
              }
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
              <span>
                {videoError
                  ? 'STILL MOMENTS'
                  : paused
                    ? 'PLAY FILM'
                    : 'PAUSE FILM'}
              </span>
            </button>
          </div>
        </section>
        <div className="promise-strip">
          <span>THOUGHTFULLY PLANNED</span>
          <Flower2 />
          <span>PERSONALLY CRAFTED</span>
          <Flower2 />
          <span>FOREVER CHERISHED</span>
        </div>
        <section id="about" className="about section-pad">
          <div className="container about-grid">
            <Reveal className="about-photos">
              <div className="arch-photo">
                <img
                  src={img(17680902)}
                  alt="Indian couple in traditional attire at a pink heritage palace"
                  loading="lazy"
                />
              </div>
              <div className="about-small-photo">
                <img
                  src={img(39797465)}
                  alt="Hanging floral details in a traditional mandap"
                  loading="lazy"
                />
              </div>
              <div className="round-seal">
                <span>MADE WITH LOVE</span>
                <Flower2 size={32} strokeWidth={1} />
                <span>REMEMBERED ALWAYS</span>
              </div>
              <div className="photo-caption">
                a little magic. a lifetime of memories.
              </div>
            </Reveal>
            <Reveal className="about-copy" delay={0.15}>
              <Eyebrow>THE HEART OF KANNOJIA EVENTS</Eyebrow>
              <h2>
                <PopText>
                  Every love story deserves
                  <br />a <em>beautiful celebration.</em>
                </PopText>
              </h2>
              <p>
                Some days stay with you forever. The first look. The happy
                tears. The moment the whole world feels like it’s celebrating
                with you.
              </p>
              <p>
                At Kannojia Events, we bring those moments to life. Blending the
                richness of Indian traditions with a fresh, thoughtful
                perspective, we create weddings that feel deeply personal and
                effortlessly extraordinary.
              </p>
              <p className="handwritten">
                Your story. Our heart. One unforgettable celebration.
              </p>
              <a href="#why-us" className="text-button">
                A little more about us <ArrowRight size={18} />
              </a>
            </Reveal>
          </div>
        </section>
        <section id="services" className="services section-pad">
          <div className="container">
            <Reveal className="section-heading">
              <div>
                <Eyebrow>THOUGHTFUL DETAILS. EXTRAORDINARY DAYS.</Eyebrow>
                <h2>
                  <PopText>
                    Everything for your <em>forever.</em>
                  </PopText>
                </h2>
              </div>
              <p>
                From the big picture to the smallest detail,
                <br />
                we make room for you to simply be in love.
              </p>
            </Reveal>
            <div className="services-grid">
              {services.slice(0, allServices ? 8 : 4).map((service, i) => (
                <Reveal key={service.title} delay={(i % 4) * 0.06}>
                  <a href="#contact" className="service-card">
                    <div className="service-image">
                      <img
                        src={img(service.image)}
                        alt={service.short}
                        loading="lazy"
                      />
                      <span className="service-number">0{i + 1}</span>
                      <span className="service-arrow">
                        <ArrowUpRight size={21} />
                      </span>
                    </div>
                    <div className="service-copy">
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                      <span className="service-link">
                        LET’S IMAGINE IT <ArrowRight size={14} />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
            <div className="section-action">
              <button
                className="text-button"
                onClick={() => setAllServices(!allServices)}
                aria-expanded={allServices}
              >
                {allServices
                  ? 'Show our signature services'
                  : 'Discover all our services'}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
        <section id="gallery" className="gallery section-pad">
          <div className="container">
            <Reveal className="center-heading">
              <Eyebrow>THE ART OF CELEBRATING</Eyebrow>
              <h2>
                <PopText>
                  Beautiful beginnings.
                  <br />
                  <em>Unforgettable stories.</em>
                </PopText>
              </h2>
              <p>A little glimpse into the worlds we love to create.</p>
            </Reveal>
            <div
              className="gallery-filters"
              aria-label="Filter wedding gallery"
            >
              {[
                'All weddings',
                'Royal weddings',
                'Traditional weddings',
                'Destination weddings',
                'Celebrations',
                'Details & décor',
              ].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={filter === f ? 'active' : ''}
                  aria-pressed={filter === f}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="gallery-grid" aria-live="polite">
              {filtered.map((item, i) => (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={'gallery-card gallery-card-' + i}
                  key={item.id}
                  onClick={() => setLightbox(item)}
                  aria-label={'View ' + item.category}
                >
                  <img
                    src={img(item.id)}
                    alt={item.title + ' — ' + item.category}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <ArrowUpRight size={23} />
                  </div>
                </motion.button>
              ))}
            </div>
            <p className="gallery-note">
              An inspiration collection celebrating the beauty of Indian
              weddings.
            </p>
          </div>
        </section>
        <section className="film-section">
          <img
            src={img(36836726)}
            alt="A joyful moment between an Indian bride and groom"
            loading="lazy"
          />
          <div className="film-overlay" />
          <Reveal className="film-copy">
            <Eyebrow>MORE THAN A DAY. A FEELING.</Eyebrow>
            <h2>
              <PopText>
                Some moments
                <br />
                are meant to be <em>relived.</em>
              </PopText>
            </h2>
            <button
              className="film-play"
              onClick={() => setFilm(true)}
              aria-label="Play Indian wedding film"
            >
              <Play size={23} fill="currentColor" strokeWidth={1} />
            </button>
            <span className="film-label">STEP INSIDE THE CELEBRATION</span>
            <span className="film-meta">A WEDDING MOMENT · 00:14</span>
          </Reveal>
        </section>
        <section id="why-us" className="why-us section-pad">
          <div className="container">
            <Reveal className="center-heading">
              <Eyebrow>BECAUSE THE LITTLE THINGS ARE THE BIG THINGS</Eyebrow>
              <h2>
                <PopText>
                  A celebration that feels <em>like you.</em>
                </PopText>
              </h2>
            </Reveal>
            <div className="values-grid">
              {[
                [
                  Heart,
                  'Personal, from the start',
                  'Your traditions, your quirks, your kind of beautiful. We begin by listening.',
                ],
                [
                  Flower2,
                  'A creative eye, a caring heart',
                  'Considered design and expressive details, woven together with intention.',
                ],
                [
                  Sparkles,
                  'Beautifully seamless',
                  'Behind every effortless moment is a team quietly taking care of everything.',
                ],
                [
                  Leaf,
                  'Every detail, considered',
                  'From the welcome note to the last farewell, nothing is too small to matter.',
                ],
              ].map(([Icon, title, desc], i) => (
                <Reveal className="value" key={title} delay={i * 0.08}>
                  <Icon size={30} strokeWidth={1} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="stats">
              <Stat number={8} suffix="" label="Thoughtful planning services" />
              <Stat number={1} suffix="" label="Beautifully personal vision" />
              <Stat number={100} suffix="%" label="Attention to your story" />
            </Reveal>
          </div>
        </section>
        <section id="stories" className="stories section-pad">
          <div className="container stories-grid">
            <Reveal className="stories-intro">
              <Eyebrow>LOVE, IN THEIR WORDS</Eyebrow>
              <h2>
                <PopText>
                  The days pass.
                  <br />
                  The <em>feeling stays.</em>
                </PopText>
              </h2>
              <p>
                The sweetest part of a celebration?
                <br />
                The memories you carry home.
              </p>
              <div className="story-controls">
                <button
                  className="circle-button"
                  onClick={() => setStory((story + 2) % 3)}
                  aria-label="Previous couple story"
                >
                  <ChevronLeft size={18} />
                </button>
                <span>
                  0{story + 1} <i>/ 03</i>
                </span>
                <button
                  className="circle-button"
                  onClick={() => setStory((story + 1) % 3)}
                  aria-label="Next couple story"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </Reveal>
            <div className="story-panel" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={story}
                  className="story-inner"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="quote-content">
                    <span className="quote-mark">“</span>
                    <blockquote>{stories[story].quote}</blockquote>
                    <div className="couple-name">{stories[story].names}</div>
                    <span className="couple-place">{stories[story].place}</span>
                    <span className="sample-label">
                      ILLUSTRATIVE COUPLE STORY
                    </span>
                  </div>
                  <img
                    src={img(stories[story].image)}
                    alt="Indian wedding portrait accompanying an illustrative couple story"
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
        <Contact />
        <section className="closing">
          <Flower2 strokeWidth={0.7} />
          <span>Here’s to the beginning of your</span>
          <h2>
            <PopText>
              happily <em>ever after.</em>
            </PopText>
          </h2>
          <a href="#contact" className="text-button">
            Let’s make it yours <ArrowUpRight size={18} />
          </a>
          <Flower2 className="closing-flower" strokeWidth={0.7} />
        </section>
      </main>
      <footer>
        <div className="container footer-top">
          <div className="footer-brand">
            <Brand light />
            <p>
              Beautifully imagined.
              <br />
              Thoughtfully celebrated. Forever yours.
            </p>
            <div className="social-links">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Explore wedding inspiration on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.pinterest.com/search/pins/?q=indian%20wedding%20inspiration"
                target="_blank"
                rel="noreferrer"
                aria-label="Explore Indian wedding inspiration on Pinterest"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M12 2a10 10 0 0 0-3.65 19.31c-.05-.78-.01-1.71.19-2.55l1.28-5.41s-.32-.64-.32-1.58c0-1.48.86-2.58 1.94-2.58.91 0 1.35.69 1.35 1.51 0 .92-.59 2.28-.89 3.54-.25 1.06.53 1.93 1.57 1.93 1.88 0 3.32-1.98 3.32-4.84 0-2.53-1.82-4.29-4.42-4.29-3.01 0-4.78 2.26-4.78 4.6 0 .91.35 1.89.79 2.42.09.1.1.19.07.3l-.3 1.22c-.05.2-.16.24-.37.14-1.38-.64-2.24-2.66-2.24-4.29 0-3.49 2.54-6.7 7.32-6.7 3.84 0 6.83 2.73 6.83 6.39 0 3.81-2.4 6.88-5.73 6.88-1.12 0-2.18-.58-2.54-1.27l-.69 2.62c-.25.96-.93 2.17-1.39 2.91A10 10 0 1 0 12 2z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>EXPLORE</h3>
            {links.slice(1).map(([name, id]) => (
              <a href={'#' + id} key={id}>
                {name}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <h3>OUR WORLD</h3>
            <a href="#gallery" onClick={() => setFilter('Royal weddings')}>
              Royal celebrations
            </a>
            <a
              href="#gallery"
              onClick={() => setFilter('Destination weddings')}
            >
              Destination weddings
            </a>
            <a href="#services">Thoughtful details</a>
            <button onClick={() => setFilm(true)}>Wedding films</button>
          </div>
          <div className="footer-contact">
            <h3>LET’S BEGIN SOMETHING BEAUTIFUL</h3>
            <p>
              Wherever your story takes you,
              <br />
              we’d love to be a part of it.
            </p>
            <a href="#contact" className="footer-cta">
              Tell us your story <ArrowUpRight size={18} />
            </a>
            <span>
              <MapPin size={14} /> India & wherever love takes us
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Kannojia Events. Made with love.
          </span>
          <span>
            A wedding planning concept · Photography by Pexels creators
          </span>
          <a href="#home">
            BACK TO TOP <ArrowUpRight size={12} />
          </a>
        </div>
      </footer>
      {lightbox && (
        <Modal label={lightbox.category} onClose={() => setLightbox(null)}>
          <img
            className="lightbox-image"
            src={img(lightbox.id)}
            alt={lightbox.title}
          />
          <div className="lightbox-caption">
            <button
              className="circle-button"
              onClick={() => nextImage(-1)}
              aria-label="Previous gallery image"
            >
              <ChevronLeft />
            </button>
            <div>
              <span>{lightbox.category}</span>
              <h3>{lightbox.title}</h3>
            </div>
            <button
              className="circle-button"
              onClick={() => nextImage(1)}
              aria-label="Next gallery image"
            >
              <ChevronRight />
            </button>
          </div>
        </Modal>
      )}
      {film && (
        <Modal
          label="A moment of forever — wedding film"
          onClose={() => setFilm(false)}
        >
          <div className="film-modal-heading">
            <Eyebrow>A MOMENT OF FOREVER</Eyebrow>
            <h3>The beginning of a beautiful story.</h3>
          </div>
          <video
            className="showcase-video"
            src="/video/ceremony.mp4"
            poster={img(33417236)}
            controls
            autoPlay
            muted
            playsInline
            preload="none"
            aria-label="Silent Indian wedding ceremony film"
          />
          <p className="film-credit">
            An Indian wedding moment, captured by Suresh Photography.
          </p>
        </Modal>
      )}
    </>
  );
}
