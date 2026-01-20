import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, MapPin, Phone, Instagram, Facebook, 
  Clock, Music, Utensils, Wine, Star, ChevronRight,
  Calendar, Mail, ChefHat, ArrowRight, Cigarette, 
  GlassWater, Info, Play, Pause, Volume2, VolumeX,
  ChevronLeft, Disc, Heart, Users, Sparkles, Camera,
  Zap, Ticket, ShieldCheck, Globe, Coffee
} from 'lucide-react';

/* SOHO ACCRA - FULL CULINARY ARCHIVE 
   Integrated all menu categories with 4K visual treatment
*/

const useScrollReveal = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold });
    
    const currentElement = domRef.current;
    if (currentElement) observer.observe(currentElement);
    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, [threshold]);

  return [domRef, isVisible];
};

const Reveal = ({ children, className = "", delay = 0 }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setIsHovering(
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('.cursor-hover')
      );
    };
    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return (
    <div 
      className="fixed pointer-events-none z-[200] hidden md:block mix-blend-difference"
      style={{ 
        left: position.x, 
        top: position.y,
        transform: 'translate(-50%, -50%)' 
      }}
    >
      <div className={`rounded-full border border-white transition-all duration-500 ease-out ${isHovering ? 'w-24 h-24 bg-white opacity-10 scale-150' : 'w-8 h-8 bg-transparent opacity-100 scale-100'}`}></div>
    </div>
  );
};

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('robata');
  const [isAnimatingMenu, setIsAnimatingMenu] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  
  // Video will show for 30 seconds, images for 6 seconds each
  const VIDEO_DURATION = 30000; // 30 seconds for video
  const IMAGE_DURATION = 6000;  // 6 seconds for images


  const slides = [
  {
    type: 'youtube',
    videoId: 'vpXVE32ox84', // Just the video ID
    title: 'ELECTRIC VIBES',
    subtitle: 'Airport City Elite',
    cta: 'Experience Pulse',
    link: 'lifestyle'
  },
  {
    type: 'image',
    url: 'https://sohoghana.com/wp-content/uploads/2024/09/JAVI0053-copy-scaled.webp',
    title: 'CULINARY ARTISTRY',
    subtitle: 'Japanese Fusion Masterclass',
    cta: 'The Menu',
    link: 'menu'
  },
  {
    type: 'image',
    url: 'https://sohoghana.com/wp-content/uploads/2024/09/JAVI0042-scaled.webp',
    title: 'EXCLUSIVE LOUNGE',
    subtitle: 'Luxury Shisha & Terrace',
    cta: 'Explore Space',
    link: 'terrace'
  }
];

  const residencies = [
    { day: "WED", title: "SUSHI & SOUL", desc: "Live Jazz & Unlimited Platters", time: "7 PM" },
    { day: "FRI", title: "PULSE FRIDAYS", desc: "The Definition of Accra Nightlife", time: "11 PM" },
    { day: "SAT", title: "SOHO CHIC", desc: "Elite Dress Code & Premium Vibes", time: "10 PM" },
    { day: "SUN", title: "SUNDAY SERVICE", desc: "Terrace Chill & Afrobeats", time: "4 PM" }
  ];

  const menuItems = {
    starters: {
      image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-23.webp",
      items: [
        { name: "Edamame", price: "GH₵ 65", desc: "Steamed soya beans with sea salt or spicy chili garlic", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-23.webp" },
        { name: "Rock Shrimp Tempura", price: "GH₵ 185", desc: "Crispy shrimp tossed in a spicy creamy mayo", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-25.webp" },
        { name: "Crispy Rice with Tuna", price: "GH₵ 145", desc: "Pan-fried sushi rice topped with spicy tuna tartare", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-22.webp" },
      ]
    },
    robata: {
      image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-27.webp",
      items: [
        { name: "Miso Lamb Chops", price: "GH₵ 420", desc: "Marinated 24h, grilled over Japanese white charcoal", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-28.webp" },
        { name: "Asparagus Beef Rolls", price: "GH₵ 145", desc: "Thinly sliced prime beef wrapped around tender asparagus", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-25.webp" },
        { name: "Grilled Octopus", price: "GH₵ 210", desc: "Smoked paprika, baby potatoes, and yuzu foam", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-27.webp" },
      ]
    },
    sushi: {
      image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-29.webp",
      items: [
        { name: "Dragon Roll", price: "GH₵ 185", desc: "Eel, cucumber, avocado, topped with tempura crunch", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-22.webp" },
        { name: "Volcano Maki", price: "GH₵ 165", desc: "Baked scallops over spicy crab meat roll", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-24.webp" },
        { name: "Soho Signature Platter", price: "GH₵ 950", desc: "Chef's selection of 24 premium nigiri and maki pieces", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-29.webp" },
      ]
    },
    mains: {
      image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-21.webp",
      items: [
        { name: "Black Cod Miso", price: "GH₵ 550", desc: "The Soho Legend. Sweet miso glaze, pickled ginger", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-30.webp" },
        { name: "Wagyu Ribeye", price: "GH₵ 890", desc: "Grade A5, served with wasabi mash and garlic chips", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-20.webp" },
        { name: "Honey Glazed Salmon", price: "GH₵ 380", desc: "Served with bok choy and ginger-soy reducción", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-21.webp" },
      ]
    },
    dessert: {
      image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-31.webp",
      items: [
        { name: "Mochi Ice Cream", price: "GH₵ 95", desc: "Assorted Japanese rice cake ice cream", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-31.webp" },
        { name: "Chocolate Fondant", price: "GH₵ 110", desc: "Warm heart, served with vanilla bean gelato", image: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-26.webp" },
      ]
    }
  };

  const kineticImages = [
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-3.webp", size: "h-[600px] mt-0", z: "z-10", label: "Midnight Pulse" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-4.webp", size: "h-[400px] mt-20", z: "z-20", label: "Golden Hour" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-6.webp", size: "h-[500px] -mt-10", z: "z-10", label: "Electric Glow" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-7.webp", size: "h-[300px] mt-40", z: "z-30", label: "Vibe Theory" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-12.webp", size: "h-[700px] -mt-20", z: "z-10", label: "Neon Soul" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-14.webp", size: "h-[450px] mt-10", z: "z-20", label: "Champagne Sky" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-15.webp", size: "h-[350px] mt-32", z: "z-30", label: "After Dark" },
    { src: "https://sohoghana.com/wp-content/uploads/2024/09/Soho-26.webp", size: "h-[600px] mt-0", z: "z-10", label: "The Sanctuary" },
  ];

  useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handleScroll);
  
  let timeoutId;
  
  const advanceSlide = () => {
    if (!bookingOpen) {
      setCurrentSlide(curr => (curr + 1) % slides.length);
    }
  };
  
  // Set timeout based on current slide type
  const currentDuration = currentSlide === 0 ? 30000 : 6000; // 30s for video, 6s for images
  timeoutId = setTimeout(advanceSlide, currentDuration);
  
  return () => {
    window.removeEventListener('scroll', handleScroll);
    clearTimeout(timeoutId);
  };
}, [currentSlide, bookingOpen, slides.length]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const changeMenuCategory = (cat) => {
    setIsAnimatingMenu(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setIsAnimatingMenu(false);
    }, 300);
  };

  return (
    <div className="bg-[#020202] text-white font-sans cursor-none selection:bg-yellow-500/30 overflow-x-hidden">
      <CustomCursor />
      
      <style>{`
        .grain {
          position: fixed; top: 0; left: 0; height: 100%; width: 100%;
          z-index: 150; pointer-events: none; opacity: 0.04;
          background-image: url("https://grainy-gradients.vercel.app/noise.svg");
        }
        .text-stroke { -webkit-text-stroke: 1.5px rgba(255,255,255,0.3); color: transparent; }
        .mask-gradient { mask-image: linear-gradient(to bottom, black 80%, transparent 100%); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 30s linear infinite; }
        @keyframes marquee-mobile {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee-mobile { animation: marquee-mobile 20s linear infinite; }
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in { animation: slide-in 0.8s ease-out forwards; }
      `}</style>
      <div className="grain"></div>

      {/* RESERVATION MODAL */}
      {bookingOpen && (
  <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-6 backdrop-blur-3xl">
    <div className="absolute inset-0 bg-black/80" onClick={() => setBookingOpen(false)}></div>
    <div className="relative bg-white text-black w-full max-w-4xl rounded-2xl md:rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-scale-in">
      <div className="md:w-1/3 bg-black p-6 md:p-12 text-white flex flex-col justify-between">
        <div>
          <h3 className="text-yellow-500 font-black text-[10px] tracking-widest uppercase mb-4">Secure Space</h3>
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter leading-none mb-4 md:mb-6">RESERVE YOUR TABLE</h2>
          <p className="text-neutral-500 text-sm font-light">Join the elite. Experience Airport City's premier destination.</p>
        </div>
        <div className="space-y-4 mt-6 md:mt-0">
          <div className="flex gap-3 md:gap-4 items-center text-xs text-neutral-400">
            <ShieldCheck size={14} md:size={16} className="text-yellow-500" /> Instant WhatsApp Confirmation
          </div>
          <div className="flex gap-3 md:gap-4 items-center text-xs text-neutral-400">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              </svg>
            </div>
            WhatsApp: +233 50 982 3414
          </div>
        </div>
      </div>
      <div className="md:w-2/3 p-6 md:p-12 lg:p-20 space-y-6 md:space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Date *</label>
            <input 
              id="bookingDate"
              type="date" 
              className="w-full border-b-2 border-neutral-100 py-3 focus:border-black outline-none transition-colors bg-transparent" 
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Guests *</label>
            <select 
              id="bookingGuests"
              className="w-full border-b-2 border-neutral-100 py-3 focus:border-black outline-none bg-transparent"
              required
            >
              <option value="">Select Guests</option>
              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>)}
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Contact Number *</label>
          <input 
            id="bookingPhone"
            type="tel" 
            placeholder="+233 XX XXX XXXX" 
            className="w-full border-b-2 border-neutral-100 py-3 focus:border-black outline-none transition-colors" 
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Special Requests (Optional)</label>
          <textarea 
            id="bookingRequests"
            placeholder="Birthday, anniversary, dietary restrictions, etc."
            className="w-full border-b-2 border-neutral-100 py-3 focus:border-black outline-none transition-colors resize-none min-h-[60px]"
            rows={2}
          />
        </div>
        <button 
          onClick={() => {
            const date = document.getElementById('bookingDate').value;
            const guests = document.getElementById('bookingGuests').value;
            const phone = document.getElementById('bookingPhone').value;
            const requests = document.getElementById('bookingRequests').value;
            
            if (!date || !guests || !phone) {
              alert('Please fill in all required fields: Date, Guests, and Phone Number');
              return;
            }
            
            // Format the date nicely
            const formattedDate = new Date(date).toLocaleDateString('en-GB', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });
            
            // Create WhatsApp message
            const message = `📅 *NEW SOHO TABLE BOOKING* 📅%0A%0A` +
                           `📅 *Date:* ${formattedDate}%0A` +
                           `👥 *Guests:* ${guests} ${guests === '1' ? 'Person' : 'People'}%0A` +
                           `📱 *Contact:* ${phone}%0A` +
                           (requests ? `💬 *Requests:* ${requests}%0A%0A` : '%0A') +
                           `📍 *Location:* Soho Accra, Marina Mall%0A` +
                           `🕒 *Sent:* ${new Date().toLocaleString()}`;
            
            // Open WhatsApp with pre-filled message
            const whatsappNumber = '233509823414'; // Remove the + and spaces
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
            
            // Close modal
            setBookingOpen(false);
            
            // Clear form (optional)
            document.getElementById('bookingDate').value = '';
            document.getElementById('bookingGuests').value = '';
            document.getElementById('bookingPhone').value = '';
            document.getElementById('bookingRequests').value = '';
          }}
          className="w-full bg-black text-white py-4 md:py-6 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-yellow-500 hover:text-white transition-all cursor-hover flex items-center justify-center gap-3"
        >
          <span>Send via WhatsApp</span>
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            </svg>
          </div>
        </button>
        <button 
          onClick={() => setBookingOpen(false)} 
          className="w-full text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-black text-center"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

      {/* MOBILE NAV OVERLAY */}
      <div className={`fixed inset-0 z-[250] bg-black transition-all duration-700 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-10 flex justify-between items-center">
          <div className="text-2xl font-black">SOHO<span className="text-yellow-500">.</span></div>
          <button onClick={() => setMobileMenuOpen(false)} className="p-4 bg-white/5 rounded-full"><X /></button>
        </div>
        <div className="p-10 space-y-8">
           {['Pulse', 'Menu','Bar', 'Lifestyle', 'Residencies', 'Contact'].map((item, i) => (
             <button key={i} onClick={() => scrollToSection(item.toLowerCase())} className="block text-5xl font-black tracking-tighter hover:text-yellow-500 transition-colors uppercase">
               {item}
             </button>
           ))}
           <button onClick={() => {setMobileMenuOpen(false); setBookingOpen(true);}} className="w-full bg-yellow-500 text-black py-6 rounded-full font-black uppercase tracking-widest text-sm mt-12">Reservations</button>
        </div>
      </div>

      {/* DESKTOP NAV */}
<nav className={`fixed w-full z-[100] transition-all duration-700 ${isScrolled ? 'bg-black/95 py-4 border-b border-white/5 shadow-2xl backdrop-blur-xl' : 'bg-transparent py-10'}`}>
  <div className="container mx-auto px-10 flex justify-between items-center">
    <div onClick={() => scrollToSection('home')} className="text-3xl font-black tracking-tighter cursor-hover group">
      SOHO<span className="text-yellow-500 group-hover:rotate-12 inline-block transition-transform">.</span>
    </div>
    <div className="hidden lg:flex items-center space-x-12">
      {['Pulse', 'Menu','Bar', 'Lifestyle', 'Residencies', 'Contact'].map(item => (
        <button 
          key={item} 
          onClick={() => scrollToSection(item.toLowerCase())} 
          className="text-[11px] font-black uppercase tracking-[0.3em] text-white hover:text-yellow-500 transition-all cursor-hover relative group"
        >
          {item}
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-500 transition-all group-hover:w-full"></span>
        </button>
      ))}
      <button 
        onClick={() => setBookingOpen(true)} 
        className="bg-white text-black px-10 py-3.5 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-yellow-500 hover:text-white transition-all cursor-hover shadow-xl"
      >
        Book A Table
      </button>
    </div>
    <div className="lg:hidden" onClick={() => setMobileMenuOpen(true)}>
      <Menu size={30} />
    </div>
  </div>
</nav>

      {/* HERO SLIDER */}
<section id="home" className="relative h-screen w-full overflow-hidden mask-gradient">
  {slides.map((slide, idx) => (
    <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === idx ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-110'}`}>
      
      {/* YouTube Video with 1080p - 16:9 Aspect Ratio Container */}
      {slide.type === 'youtube' && (
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          {/* 16:9 Aspect Ratio Container */}
          <div className="absolute top-1/2 left-1/2 w-[177.78vh] h-[100vh] min-w-[100vw] min-h-[56.25vw] -translate-x-1/2 -translate-y-1/2">
            <iframe
              src={`https://www.youtube.com/embed/${slide.videoId}?autoplay=1&mute=1&loop=1&playlist=${slide.videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&background=1&playsinline=1&vq=hd1080&quality=hd1080&iv_load_policy=3&fs=0`}
              className="absolute top-0 left-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="YouTube video"
            />
          </div>
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
      )}
      
      {/* Image */}
      {slide.type === 'image' && (
        <img 
          src={slide.url} 
          className="w-full h-full object-cover brightness-[0.4]" 
          alt="" 
        />
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121211] via-transparent to-transparent"></div>
      
      {/* Content */}
      <div className="absolute inset-0 flex items-center px-10 md:px-32">
        <div className="max-w-6xl">
          {currentSlide === idx && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 animate-slide-in">
                <div className="w-12 h-[1px] bg-yellow-500"></div>
                <p className="text-yellow-500 font-black tracking-[0.8em] text-[10px] uppercase">
                  {slide.subtitle}
                </p>
              </div>
              
              <h1 className="text-6xl md:text-[10rem] font-black leading-[0.85] tracking-tighter text-white uppercase animate-slide-in" 
                  style={{ animationDelay: '200ms' }}>
                {slide.title.split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? 'text-stroke block' : 'block'}>
                    {word}
                  </span>
                ))}
              </h1>
              
              <button 
                onClick={() => scrollToSection(slide.link)}
                className="group flex items-center justify-center gap-8 bg-white text-black w-fit px-14 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.3em] hover:bg-yellow-500 hover:text-white transition-all cursor-hover shadow-2xl animate-slide-in" 
                style={{ animationDelay: '400ms' }}
              >
                Experience 
                <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  ))}
</section>

      {/* MARQUEE - NOW MOBILE RESPONSIVE */}
      <section id="residencies" className="py-6 md:py-10 lg:py-20 bg-yellow-500 text-black overflow-hidden relative z-20">
        <div className="hidden md:flex animate-marquee whitespace-nowrap">
           {[...Array(8)].map((_, i) => (
             <div key={i} className="flex items-center gap-8 lg:gap-20 mx-6 lg:mx-10">
               <span className="text-3xl lg:text-5xl xl:text-6xl font-black tracking-tighter">SUSHI & SOUL WEDNESDAYS</span>
               <Disc size={24} lg:size={32} xl:size={40} className="animate-spin-slow" />
               <span className="text-3xl lg:text-5xl xl:text-6xl font-black tracking-tighter">PULSE FRIDAYS</span>
               <Sparkles size={24} lg:size={32} xl:size={40} />
             </div>
           ))}
        </div>
        
        {/* MOBILE VERSION - SIMPLER TEXT */}
        <div className="md:hidden flex animate-marquee-mobile whitespace-nowrap">
           {[...Array(12)].map((_, i) => (
             <div key={i} className="flex items-center gap-4 mx-4">
               <span className="text-xl font-black tracking-tight">SUSHI WED</span>
               <Disc size={16} className="animate-spin-slow" />
               <span className="text-xl font-black tracking-tight">PULSE FRI</span>
               <Sparkles size={16} />
               <span className="text-xl font-black tracking-tight">CHIC SAT</span>
               <Disc size={16} className="animate-spin-slow" />
               <span className="text-xl font-black tracking-tight">SUN SERVICE</span>
             </div>
           ))}
        </div>
      </section>

      {/* RESIDENCY GRID */}
      <section className="py-40 container mx-auto px-10">
         <div className="grid md:grid-cols-4 gap-8">
            {residencies.map((r, i) => (
              <Reveal key={i} delay={i * 100} className="p-12 border border-white/5 rounded-[2.5rem] bg-white/[0.02] hover:bg-white/5 transition-all cursor-hover group">
                 <div className="text-yellow-500 font-black text-sm mb-12 flex justify-between items-center">
                    {r.day}
                    <div className="w-2 h-2 rounded-full bg-yellow-500 group-hover:animate-ping"></div>
                 </div>
                 <h4 className="text-3xl font-black tracking-tighter mb-4">{r.title}</h4>
                 <p className="text-neutral-500 text-sm font-light mb-8">{r.desc}</p>
                 <div className="flex items-center gap-3 text-[10px] font-black tracking-widest text-neutral-400">
                    <Clock size={14} /> FROM {r.time}
                 </div>
              </Reveal>
            ))}
         </div>
      </section>

      {/* LIFESTYLE */}
      <section id="lifestyle" className="py-40 bg-[#020202] overflow-hidden">
        <div className="container mx-auto px-10 relative">
          <Reveal className="mb-32 flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-3xl">
              <h3 className="text-yellow-500 font-black text-[11px] tracking-[0.6em] uppercase mb-8">The Social Standard</h3>
              <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-10">LIFESTYLE <br/><span className="text-stroke">4K VISUALS</span></h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start">
            {kineticImages.map((img, i) => (
              <Reveal key={i} delay={i * 150} className={`relative group ${img.size} ${img.z} overflow-hidden rounded-[2rem] cursor-hover shadow-2xl`}>
                <img src={img.src} className="w-full h-full object-cover saturate-[1.4] contrast-[1.1] transition-all duration-1000 group-hover:scale-110" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                   <span className="text-white text-xs font-black uppercase tracking-widest">{img.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FULL MENU INTEGRATION */}
      <section id="menu" className="py-40 bg-[#050505] relative overflow-hidden">
        <div className="container mx-auto px-10">
          <Reveal>
             <h2 className="text-7xl md:text-[10rem] font-black tracking-tighter mb-20 leading-none">THE <br/><span className="text-stroke">CULINARY</span> <br/>ARCHIVE</h2>
          </Reveal>

          <div className="flex flex-col lg:flex-row gap-20">
            {/* Sidebar Navigation */}
            <div className="lg:w-1/4 space-y-4">
              {Object.keys(menuItems).map((cat) => (
                <button 
                  key={cat} 
                  onClick={() => changeMenuCategory(cat)}
                  className={`w-full text-left p-8 rounded-2xl transition-all flex items-center justify-between group cursor-hover ${activeCategory === cat ? 'bg-yellow-500 text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
                >
                  <span className="text-sm font-black uppercase tracking-widest">{cat}</span>
                  <ArrowRight size={18} className={`${activeCategory === cat ? 'opacity-100' : 'opacity-0'} group-hover:opacity-100 transition-all`} />
                </button>
              ))}
              <div className="p-8 border border-white/5 rounded-2xl mt-10">
                 <ChefHat className="text-yellow-500 mb-4" />
                 <h4 className="text-xs font-black uppercase tracking-widest mb-2">Chef's Selection</h4>
                 <p className="text-neutral-500 text-[10px] leading-relaxed">Ask your server about our seasonal off-menu specialties.</p>
              </div>
            </div>

            {/* Menu Display */}
            <div className="lg:w-3/4">
               <div className={`transition-all duration-500 ${isAnimatingMenu ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'}`}>
                  <div className="relative h-[400px] rounded-[3rem] overflow-hidden mb-12 border border-white/5 group">
                     <img src={menuItems[activeCategory].image} className="w-full h-full object-cover saturate-[1.3] group-hover:scale-105 transition-transform duration-1000" alt="" />
                     <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
                     <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white drop-shadow-2xl">{activeCategory}</h3>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                     {menuItems[activeCategory].items.map((item, i) => (
                       <div key={i} className="group cursor-hover">
                          <div className="flex gap-6 items-start">
                             <div className="w-24 h-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                                <img src={item.image} className="w-full h-full object-cover saturate-[1.2] group-hover:scale-110 transition-transform duration-500" alt="" />
                             </div>
                             <div className="flex-grow pt-2">
                                <div className="flex justify-between items-center mb-2">
                                   <h4 className="text-xl font-bold uppercase tracking-tight group-hover:text-yellow-500 transition-colors">{item.name}</h4>
                                   <div className="w-10 h-[1px] bg-white/10"></div>
                                   <span className="text-yellow-500 font-black">{item.price}</span>
                                </div>
                                <p className="text-neutral-500 text-sm font-light leading-relaxed">{item.desc}</p>
                             </div>
                          </div>
                          <div className="mt-6 w-0 h-[1px] bg-yellow-500/30 group-hover:w-full transition-all duration-700"></div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

                 {/* BAR SECTION - MOBILE OPTIMIZED */}
      <section id="bar" className="py-20 md:py-40 relative overflow-hidden bg-black">
        <div className="container mx-auto px-6 md:px-10">
          <Reveal className="mb-16 md:mb-32">
            <div className="flex flex-col gap-8 md:gap-0 md:flex-row justify-between items-start md:items-end">
              <div className="max-w-3xl">
                <h3 className="text-yellow-500 font-black text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.6em] uppercase mb-4 md:mb-8">Elixir Gallery</h3>
                <h2 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.9] md:leading-none">SIGNATURE <br/><span className="text-stroke">MIXOLOGY</span></h2>
              </div>
              <p className="text-neutral-400 text-base md:text-lg font-light max-w-xl mt-6 md:mt-0">
                Our master mixologists craft liquid artistry with rare spirits, house-made infusions, and molecular techniques.
              </p>
            </div>
          </Reveal>

          {/* MOBILE-OPTIMIZED DRINKS SLIDER */}
          <div className="relative h-[400px] md:h-[600px] lg:h-[800px] overflow-hidden rounded-2xl md:rounded-[3rem] border border-white/5 mb-16 md:mb-20">
            {/* Main Bartender Image */}
            <div className="absolute inset-0 z-10">
              <div className="relative w-full h-full">
                <img 
                  src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=2070&q=80"
                  alt="Master Mixologist"
                  className="w-full h-full object-cover object-center md:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/50 md:from-black md:via-black/70 md:to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent md:from-black md:via-transparent md:to-transparent"></div>
              </div>
            </div>

            {/* Floating Drink Images - Mobile Responsive */}
            <div className="absolute z-20 w-full h-full">
              {/* Floating Glass 1 - Top Left for Mobile */}
              <div className="absolute top-[15%] left-[5%] md:top-1/4 md:left-[10%] animate-float-slow">
                <div className="relative group cursor-hover">
                  <img 
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
                    alt="Craft Cocktail"
                    className="w-24 h-24 md:w-48 md:h-48 lg:w-64 lg:h-64 object-cover rounded-full border-2 md:border-4 border-white/10 shadow-xl md:shadow-2xl rotate-12 group-hover:rotate-0 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-500/30 to-transparent group-hover:from-yellow-500/40 transition-all duration-500"></div>
                </div>
              </div>

              {/* Floating Glass 2 - Top Right for Mobile */}
              <div className="absolute top-[20%] right-[5%] md:top-1/3 md:right-[15%] animate-float-medium delay-1000">
                <div className="relative group cursor-hover">
                  <img 
                    src="https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80"
                    alt="Wine Glass"
                    className="w-20 h-20 md:w-40 md:h-40 lg:w-56 lg:h-56 object-cover rounded-full border-2 md:border-4 border-white/10 shadow-xl md:shadow-2xl -rotate-6 group-hover:rotate-0 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/30 to-transparent group-hover:from-red-500/40 transition-all duration-500"></div>
                </div>
              </div>

              {/* Floating Glass 3 - Bottom Center */}
              <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 animate-float-fast delay-2000">
                <div className="relative group cursor-hover">
                  <img 
                    src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
                    alt="Whiskey Glass"
                    className="w-16 h-16 md:w-36 md:h-36 lg:w-52 lg:h-52 object-cover rounded-full border-2 md:border-4 border-white/10 shadow-xl md:shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-500/30 to-transparent group-hover:from-amber-500/40 transition-all duration-500"></div>
                </div>
              </div>
            </div>

            {/* Content Overlay - Mobile Optimized */}
            <div className="relative z-30 h-full flex flex-col justify-end p-6 md:p-12 lg:p-20">
              <Reveal delay={400}>
                <div className="max-w-2xl">
                  <h3 className="text-white text-2xl md:text-4xl lg:text-6xl font-black mb-4 md:mb-6">ART IN EVERY POUR</h3>
                  <p className="text-neutral-300 text-sm md:text-lg mb-6 md:mb-10 leading-relaxed">
                    From classic cocktails reimagined to avant-garde creations, each drink tells a story of craftsmanship and innovation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                    <button className="bg-white text-black px-6 md:px-10 py-3 md:py-4 rounded-full text-xs font-black uppercase tracking-widest hover:bg-yellow-500 transition-all cursor-hover active:scale-95 transition-transform">
                      View Drink Menu
                    </button>
                    <button className="border border-white/30 text-white px-6 md:px-10 py-3 md:py-4 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all cursor-hover active:scale-95 transition-transform">
                      Whiskey Collection
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* MOBILE-OPTIMIZED DRINKS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16 md:mt-32">
            <Reveal delay={100} className="p-6 md:p-10 border border-white/5 rounded-2xl md:rounded-[2.5rem] bg-gradient-to-br from-white/[0.03] to-transparent hover:bg-white/10 transition-all group cursor-hover active:scale-[0.98] transition-transform">
              <GlassWater className="text-yellow-500 mb-4 md:mb-6 w-8 h-8 md:w-12 md:h-12 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl md:text-2xl font-black mb-2 md:mb-4">Craft Cocktails</h4>
              <p className="text-neutral-400 text-xs md:text-sm mb-4 md:mb-8 leading-relaxed">House-made syrups, fresh herbs, and artisanal spirits.</p>
              <div className="text-yellow-500 text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center gap-2">
                Explore <ArrowRight size={12} md:size={14} />
              </div>
            </Reveal>

            <Reveal delay={200} className="p-6 md:p-10 border border-white/5 rounded-2xl md:rounded-[2.5rem] bg-gradient-to-br from-white/[0.03] to-transparent hover:bg-white/10 transition-all group cursor-hover active:scale-[0.98] transition-transform">
              <Wine className="text-red-500 mb-4 md:mb-6 w-8 h-8 md:w-12 md:h-12 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl md:text-2xl font-black mb-2 md:mb-4">Curated Wine List</h4>
              <p className="text-neutral-400 text-xs md:text-sm mb-4 md:mb-8 leading-relaxed">International vineyards, rare vintages, and expert pairings.</p>
              <div className="text-red-500 text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center gap-2">
                Discover <ArrowRight size={12} md:size={14} />
              </div>
            </Reveal>

            <Reveal delay={300} className="p-6 md:p-10 border border-white/5 rounded-2xl md:rounded-[2.5rem] bg-gradient-to-br from-white/[0.03] to-transparent hover:bg-white/10 transition-all group cursor-hover active:scale-[0.98] transition-transform sm:col-span-2 lg:col-span-1">
              <Coffee className="text-amber-500 mb-4 md:mb-6 w-8 h-8 md:w-12 md:h-12 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl md:text-2xl font-black mb-2 md:mb-4">Premium Spirits</h4>
              <p className="text-neutral-400 text-xs md:text-sm mb-4 md:mb-8 leading-relaxed">Single malts, aged rums, and limited edition bottles.</p>
              <div className="text-amber-500 text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center gap-2">
                Explore <ArrowRight size={12} md:size={14} />
              </div>
            </Reveal>
          </div>

          {/* MOBILE DRINKS CAROUSEL */}
          <div className="mt-16 md:hidden">
            <h4 className="text-white text-2xl font-black mb-6 text-center">SIGNATURE CREATIONS</h4>
            <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 pb-4 -mx-6 px-6">
              {[
                { name: "Soho Sour", desc: "Japanese whiskey, yuzu, egg white", price: "GH₵ 95", color: "from-yellow-500/20 to-yellow-900/20" },
                { name: "Midnight Bloom", desc: "Hibiscus gin, elderflower, prosecco", price: "GH₵ 110", color: "from-red-500/20 to-red-900/20" },
                { name: "Smoke & Mirrors", desc: "Mezcal, chipotle, pineapple", price: "GH₵ 125", color: "from-amber-500/20 to-amber-900/20" },
                { name: "Ocean's Whisper", desc: "Vodka, blue curaçao, coconut", price: "GH₵ 105", color: "from-blue-500/20 to-blue-900/20" }
              ].map((drink, i) => (
                <div key={i} className="snap-center shrink-0 w-[280px] h-[350px] relative rounded-2xl overflow-hidden border border-white/5 group">
                  <img 
                    src={`https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=${i+80}`}
                    alt={drink.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${drink.color}`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="text-xl font-black">{drink.name}</h5>
                      <span className="text-yellow-500 font-black text-sm">{drink.price}</span>
                    </div>
                    <p className="text-neutral-300 text-sm">{drink.desc}</p>
                    <button className="mt-4 w-full bg-white/20 backdrop-blur-sm text-white py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                      Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ANIMATED COUNTERS - MOBILE FRIENDLY */}
          <Reveal className="mt-20 md:mt-32">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { label: "Cocktails", value: "150+", icon: GlassWater, color: "text-yellow-500" },
                { label: "Wine Labels", value: "200+", icon: Wine, color: "text-red-500" },
                { label: "Whiskeys", value: "80+", icon: Coffee, color: "text-amber-500" },
                { label: "Mixologists", value: "12", icon: Users, color: "text-white" }
              ].map((stat, i) => (
                <div key={i} className="text-center p-6 md:p-8 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] transition-all">
                  <stat.icon className={`w-8 h-8 md:w-12 md:h-12 mx-auto mb-4 ${stat.color}`} />
                  <div className="text-3xl md:text-5xl font-black mb-2">{stat.value}</div>
                  <div className="text-neutral-400 text-xs md:text-sm font-medium uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Mobile-Specific Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Smaller, more subtle particles for mobile */}
          {[...Array(window.innerWidth < 768 ? 15 : 20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-[1px] md:w-[2px] h-[1px] md:h-[2px] bg-yellow-500/20 md:bg-yellow-500/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex justify-center items-center mt-12 opacity-60 animate-bounce">
          <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium">
            <span>Swipe to explore</span>
            <ArrowRight size={12} />
            <ArrowRight size={12} />
            <ArrowRight size={12} />
          </div>
        </div>
      </section>

      {/* Add to your existing style tag: */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(10deg); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(-10deg); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(5deg); }
        }
        .animate-float-slow { 
          animation: float-slow 8s ease-in-out infinite; 
        }
        .animate-float-medium { 
          animation: float-medium 6s ease-in-out infinite; 
        }
        .animate-float-fast { 
          animation: float-fast 4s ease-in-out infinite; 
        }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
        @keyframes pulse { 
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.6; }
        }
        .animate-pulse { animation: pulse 2s ease-in-out infinite; }
        
        /* Mobile-specific animations */
        @media (max-width: 768px) {
          @keyframes float-slow {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(8deg); }
          }
          @keyframes float-medium {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(-8deg); }
          }
          @keyframes float-fast {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(4deg); }
          }
        }
        
        /* Scrollbar hide for mobile carousel */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Active state for mobile touch */
        .active\:scale-95:active {
          transform: scale(0.95);
        }
        .active\:scale-\[0\.98\]:active {
          transform: scale(0.98);
        }
        
        /* Snap scrolling for carousel */
        .snap-x {
          scroll-snap-type: x mandatory;
        }
        .snap-center {
          scroll-snap-align: center;
        }
        .snap-mandatory {
          scroll-snap-stop: always;
        }
      `}</style>

      {/* TERRACE */}
      <section id="terrace" className="py-40 relative overflow-hidden bg-[#020202]">
         <div className="container mx-auto px-10 flex flex-col lg:flex-row items-center gap-32">
            <Reveal className="lg:w-1/2">
               <div className="relative group">
                  <img src="https://sohoghana.com/wp-content/uploads/2024/09/JAVI0042-scaled.webp" className="rounded-[3rem] shadow-2xl saturate-[1.4]" alt="Terrace" />
                  <div className="absolute -top-10 -right-10 bg-white text-black p-12 rounded-full hidden md:block shadow-2xl">
                     <Cigarette size={32} />
                  </div>
               </div>
            </Reveal>
            <Reveal delay={200} className="lg:w-1/2 space-y-10">
               <h3 className="text-yellow-500 font-black text-[10px] tracking-[0.5em] uppercase">Open Air Luxury</h3>
               <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">THE <br/><span className="text-stroke">SHISHA</span> <br/>TERRACE</h2>
               <p className="text-neutral-400 text-xl font-light leading-relaxed">
                  Overlooking the Airport City skyline, our terrace offers a premium selection of exotic shisha blends and signature cocktails.
               </p>
               <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 border border-white/5 rounded-3xl">
                     <span className="text-white block font-black text-2xl mb-2">Exotic Blends</span>
                     <span className="text-neutral-500 text-xs uppercase tracking-widest">Handcrafted Mixes</span>
                  </div>
                  <div className="p-8 border border-white/5 rounded-3xl">
                     <span className="text-white block font-black text-2xl mb-2">Skyline View</span>
                     <span className="text-neutral-500 text-xs uppercase tracking-widest">Marina Mall Roof</span>
                  </div>
               </div>
            </Reveal>
         </div>
      </section>

            {/* FOOTER - MOBILE RESPONSIVE */}
      <footer id="contact" className="bg-[#020202] pt-20 md:pt-40 pb-10 md:pb-20 border-t border-white/5">
        <div className="container mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24 mb-16 md:mb-32">
            <div className="md:col-span-2 space-y-6 md:space-y-0">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter mb-4 md:mb-10 uppercase">SOHO<span className="text-yellow-500">.</span></h2>
              <div className="flex gap-4 md:gap-6">
                {[Instagram, Facebook, Mail].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center border border-white/10 rounded-full hover:bg-white hover:text-black transition-all cursor-hover">
                    <Icon size={18} sm:size={20} md:size={24} />
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 md:space-y-8">
              <h4 className="text-yellow-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] md:tracking-[0.5em]">Find Us</h4>
              <p className="text-neutral-500 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                Ground Floor, Marina Mall<br/>
                Accra, Ghana
              </p>
              <div className="flex items-center gap-3 md:gap-4 text-white font-black text-sm sm:text-base uppercase">
                <Phone size={14} sm:size={15} md:size={16} /> 
                <span>+233 50 982 3414</span>
              </div>
            </div>
            <div className="space-y-4 md:space-y-8">
              <h4 className="text-yellow-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] md:tracking-[0.5em]">Operations</h4>
              <div className="text-white text-sm sm:text-base md:text-lg font-black space-y-1 md:space-y-2 uppercase">
                <div>Monday - Saturday</div>
                <div className="text-yellow-500">7:00 PM - Late</div>
              </div>
            </div>
          </div>
          <div className="pt-10 md:pt-20 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
              <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/20 text-center md:text-left order-2 md:order-1">
                &copy; 2026 SOHO ACCRA. ACCRA'S ULTIMATE DESTINATION.
              </p>
              <div className="flex gap-8 md:gap-12 order-1 md:order-2">
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/20 hover:text-white transition-colors cursor-hover">
                  Privacy
                </span>
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/20 hover:text-white transition-colors cursor-hover">
                  Terms
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;