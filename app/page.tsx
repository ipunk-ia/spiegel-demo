'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Page() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDown(true);
    if (scrollContainerRef.current) {
      startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
      scrollLeft.current = scrollContainerRef.current.scrollLeft;
    }
  };

  const onMouseLeave = () => setIsDown(false);
  const onMouseUp = () => setIsDown(false);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDown) return;
    e.preventDefault();
    if (scrollContainerRef.current) {
      const x = e.pageX - scrollContainerRef.current.offsetLeft;
      const walk = (x - startX.current) * 2;
      scrollContainerRef.current.scrollLeft = scrollLeft.current - walk;
    }
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSuccess(true);
    setTimeout(() => setReservationSuccess(false), 5000); // Reset after 5s
  };

  return (
    <div className="min-h-screen font-sans selection:bg-primary-container selection:text-on-primary-container relative">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-16 h-20 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl md:text-3xl tracking-widest text-on-surface flex items-baseline gap-2">
            SPIEGEL <span className="text-xs font-serif italic text-primary">Est. 1885</span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Menu', 'Bar', 'Events', 'Reserve', 'Visit'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="font-sans text-xs uppercase tracking-[0.15em] font-bold text-on-surface-variant hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
              >
                {item}
              </a>
            ))}
          </div>

          <a 
            href="#reserve"
            className="hidden md:inline-flex bg-primary-container text-on-primary font-sans text-xs uppercase tracking-[0.15em] px-6 py-3 font-semibold hover:bg-inverse-primary border border-transparent hover:border-outline transition-all"
          >
            Reserve a Table
          </a>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-on-surface"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-surface border-b border-outline-variant/30"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {['Menu', 'Bar', 'Events', 'Reserve', 'Visit'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
              <a 
                href="#reserve"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-on-primary text-center font-sans text-sm uppercase tracking-widest px-6 py-4 font-bold"
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Section 2: Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
          <div className="absolute inset-0 z-0">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC90LxfGXz7VP2O9ibcUFnu9oFHaGbx0Xb4L5hSpZ0PSO-4w7DN9VHEapU_l8keqtF5I1C8VriRewe13NBwyyXMD_JMSsddc7K1qkbCTm6eiy7dS8E35OUrYroiMSz-1VjYxchCZzPAunxYPr8Z4hnr3AsZrCe3jOaWxaebZY5RzmmjacmSQGY4ArkJuriIu5cW4E7HUJb5tLo00ADSYL-jLH6P9E3OSOR8Ie-nLAskW7A2jeE3Dguf2IjgMEV8vWACG7PjFRjWEb3C" 
              alt="Cinematic bar environment"
              fill
              className="object-cover opacity-40 mix-blend-luminosity"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background"></div>
            {/* Soft amber glow on top */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-primary-container/10"></div>
          </div>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            className="relative z-10 text-center px-6 md:px-16 max-w-5xl mx-auto mt-12"
          >
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-bold text-primary mb-6">
              Est. 1885 · Kota Lama, Semarang
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] leading-tight text-on-surface mb-10 tracking-tight text-shadow-xl">
              All-Day Bar &amp; Dining
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-4">
              <a 
                href="#reserve"
                className="bg-primary text-on-primary font-sans text-xs uppercase tracking-widest px-8 py-4 font-bold hover:bg-white hover:text-black transition-all w-full sm:w-auto"
              >
                Reserve a Table
              </a>
              <a 
                href="#menu"
                className="border border-outline text-on-surface font-sans text-xs uppercase tracking-widest px-8 py-4 font-bold hover:border-primary hover:text-primary transition-all w-full sm:w-auto"
              >
                Explore the Menu
              </a>
            </div>
          </motion.div>
        </section>

        {/* Section 3: Heritage Story */}
        <section className="py-24 md:py-32 px-6 md:px-16 bg-background relative overflow-hidden" id="about">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center relative z-10"
          >
            <motion.h2 variants={fadeUpVariant} className="font-serif text-4xl md:text-5xl text-on-surface mb-8">
              A building with soul.
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="font-sans text-lg md:text-xl leading-relaxed text-on-surface-variant max-w-2xl mx-auto mb-16">
              Established in 1885, Spiegel stands as a testament to the enduring legacy of Kota Lama. We blend centuries-old colonial architecture with contemporary culinary craftsmanship, creating an atmosphere where history is not just preserved, but lived and tasted.
            </motion.p>
            
            <motion.div variants={fadeUpVariant} className="flex justify-end w-full">
              <div className="text-right border-r-2 border-primary pr-6 py-2 max-w-lg">
                <p className="font-serif text-xl italic text-primary-container mb-2">
                  &quot;The most soulful place in Kota Lama — iconic colonial building, modern without erasing history.&quot;
                </p>
                <span className="font-sans text-xs uppercase tracking-widest text-outline">— Faisal Nafis</span>
              </div>
            </motion.div>
          </motion.div>
          {/* Abstract texture background */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-container/5 rounded-full blur-[100px] -z-0 translate-x-1/2 -translate-y-1/4 pointer-events-none"></div>
        </section>

        {/* Section 4: Menu Highlights */}
        <section className="py-24 md:py-32 px-6 md:px-16 bg-surface-container-low" id="menu">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="flex flex-col md:flex-row justify-between items-baseline mb-16 border-b border-outline-variant/30 pb-6"
            >
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface">Food &amp; Beverage</h2>
              <span className="font-sans text-xs text-primary uppercase tracking-widest mt-4 md:mt-0 font-bold">
                Rp 75.000 – 225.000
              </span>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Featured Card */}
              <motion.div variants={fadeUpVariant} className="md:col-span-1 md:row-span-2 relative group overflow-hidden bg-surface-container border border-outline-variant/30 card-arch min-h-[450px]">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZcLyn_xl1cWbzTCgoK4sFY8Qsh8R1yC3-O9tjCU8V-2bRcl7mNv1m07KnZ29fzzEej-CHC1nXr8GcGdz6gb7anQ2tDgXtF2VXLsvDYZ7WKbdISUjRRfx_pY17pP9p98aWakkF9LRGlahtueRJIiBhiEGi2l4Fh80OmsHYIzPdvuMnZGpmDKq6nsa2qYd77AStHc7jvPm9s0zdYzR1flG0fQqJ1xCY8NuFDf-uyHk_D2sN-c5wR_4m80Qa83U5wcHWqAafOIZgAWfk"
                  alt="The Lupa Cocktail"
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-primary mb-3 block font-bold">Signature</span>
                  <h3 className="font-serif text-3xl text-on-surface mb-2">The Lupa</h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">Our signature house blend cocktail, aged to perfection with a touch of citrus.</p>
                </div>
              </motion.div>

              {/* Grid Cards */}
              {[
                { title: 'Truffle Fries', desc: 'Parmesan, white truffle oil.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRlrDAq5CVXySXHvQZdELdiClxMwW6iHVxMkubqVxeyi815UQZBr1EsqzM9vcl6Eh46inDaykcaZw744hbC--GtijTlyAPj6MK7vhaNDua0SHJ3dIxawQYLOZUad9JHYhxh53qpLVGzkISPDB-h1ZiSGzc2ilWLoEa0WKHqzrmq3BZT51u9au1Ry_BRrAHpCtB3MzXjjvSCiC2r98SRNblPcr8-YRvQ6AUl-WyvHV4epIFYLiY9jqzkwEgSk2Tx91eu5jkMKjt_wjb' },
                { title: 'Flat White', desc: 'House-roasted espresso, microfoam.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCp31y9hgbqcL-7-xhahbdnu_yNM-bxvnSKWQ4lhgLUijilxCjiPMkIX5TNSxuioLVNWffCIPUT8wsCxNYg-a5-NsnEjMc7r0gmMqqFq2ea9mXy1HV3GmD-LIQRJfmPGXcD6OHwqJ_gNqTVBDcDy-Op38gptvHb0eqUkejDvbP5w89N5vx6MMMrBGyoXwr2wgdpnHceugiHLYTSJp5YJLEnaVSYmBbD8TO72BRvCZmshopJd-otGghU4A74O4haRXE-zBSjRF7ijurl' },
                { title: 'Fish & Chips', desc: 'Beer-battered dory, thick tartare.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD03JWuUO_d_yvB04nVFYVGDI2p-QU8InhB4hpaooDB-x6k1naaSUlbHiQU34-3urkRdOmL5xtxhKAhPb-m4xpgoaxyCXqBkDiraWhE0wIg-5Mw_IvCws2L5ecl6gIbZEvRLFp_Tk_E2Js3Kx3V3uzKmjtztc099gYKhan1Y1wpuT7GDHgOggpChKAzEzTyaXzWR1gKUWUwSIhrrgwuLW0K8wYEbKByiMrhwpXslG4YHqvfECNRcVwznotoAbKMPZpYx4hHUPm2t1Xo' },
                { title: 'Gelato', desc: 'Daily artisanal selections hand-spun.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj0a1mJauERdjeQLOyzJjlSKOPvLMFJ4rqTJPp_MMahOW95wdmAdFSShBSaUCmr5RE8zBfRqFb5gR3xZWXOv8uNTxjFje2cAR-ANhOVP1JHdcdaen4-uBbZLBmRi-hB1vujHHYi5iLBpwzhOJKQ4dmJ0L2esDTd9U8BI-Tm18iGl0QbEf-YMF2JDYQEL6nYPh5n1XHmrJPNZJEN4IlcRDTeeT1EKTWkVckvmmV_eAK8DjDQhs4zQam8cc6JZ6Mz5flrVDZuXIusuJ8' },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUpVariant} className="bg-surface border border-outline-variant/30 p-8 flex flex-col justify-end min-h-[220px] relative overflow-hidden group">
                  <Image 
                    src={item.img} 
                    alt={item.title}
                    fill
                    className="object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary-container/0 group-hover:bg-primary-container/20 transition-colors duration-500"></div>
                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl text-on-surface">{item.title}</h3>
                    <p className="font-sans text-sm text-on-surface-variant mt-2">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              className="mt-16 text-center"
            >
              <a href="#" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-on-surface hover:text-primary transition-colors border-b border-primary pb-1 font-bold">
                View Full Menu <span className="text-primary">→</span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Section 5: Bar & Enoteca */}
        <section className="py-0 flex flex-col lg:flex-row bg-background" id="bar">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative min-h-[500px]"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-[#5C1A1A] via-[#8B4A1C] to-[#0A0805] opacity-60 mix-blend-multiply"></div>
             <Image 
              src="https://picsum.photos/id/43/1200/900" 
              alt="Wine and Bar"
              fill
              className="object-cover mix-blend-luminosity opacity-40 grayscale"
              referrerPolicy="no-referrer"
             />
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="lg:w-1/2 p-12 md:p-24 flex flex-col justify-center border-l-0 lg:border-l border-outline-variant/30 relative"
          >
             {/* Abstract light reflection on right panel */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 rounded-full blur-[80px] pointer-events-none"></div>
             <h2 className="font-serif text-5xl text-on-surface mb-8">The Bar</h2>
             <p className="font-sans text-lg text-on-surface-variant leading-relaxed mb-12 max-w-lg">
               Our enoteca houses a curated, rotating selection of natural wines and grand cru classics. At the bar, handcrafted cocktails blend locally sourced botanicals with premium imported spirits. Open from midday until late in the deep night.
             </p>
             <div className="flex flex-wrap gap-4">
                {['Cocktails', 'Natural Wine', 'Enoteca', 'Events'].map(tag => (
                  <span key={tag} className="border border-outline/50 text-on-surface px-4 py-2 font-sans text-xs uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
             </div>
          </motion.div>
        </section>

        {/* Section 6: Booking Form */}
        <section className="py-24 md:py-32 bg-surface-container border-y border-outline-variant/20 relative" id="reserve">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-container/5 via-background to-background pointer-events-none"></div>
          <div className="max-w-4xl mx-auto px-6 md:px-16 relative z-10">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="text-center mb-16"
            >
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-4">Reserve Your Table</h2>
              <p className="font-sans text-on-surface-variant">Step out of the bustling Kota Lama and into a timeless evening.</p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="bg-background border border-outline-variant/30 p-8 md:p-12 shadow-2xl relative overflow-hidden"
            >
              {reservationSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 flex flex-col items-center justify-center h-full"
                >
                  <div className="w-16 h-16 border border-primary text-primary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined font-serif text-3xl">✓</span>
                  </div>
                  <h3 className="font-serif text-3xl text-on-surface mb-2">Reservation Confirmed</h3>
                  <p className="font-sans text-on-surface-variant">We look forward to hosting you. A confirmation message has been sent.</p>
                </motion.div>
              ) : (
                <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" onSubmit={handleReservation}>
                  <div className="flex flex-col relative md:col-span-2">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Name</label>
                    <input required type="text" className="form-input text-lg font-serif italic" placeholder="Your full name" />
                  </div>
                  
                  <div className="flex flex-col relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Date</label>
                    <input required type="date" className="form-input text-lg font-serif italic" />
                  </div>
                  
                  <div className="flex flex-col relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Time</label>
                    <select required defaultValue="" className="form-input form-select text-lg font-serif italic bg-transparent">
                      <option value="" disabled>Select a time</option>
                      <option value="10:00" className="bg-surface text-on-surface">10:00 (Brunch)</option>
                      <option value="12:00" className="bg-surface text-on-surface">12:00 (Lunch)</option>
                      <option value="14:00" className="bg-surface text-on-surface">14:00 (Afternoon)</option>
                      <option value="17:00" className="bg-surface text-on-surface">17:00 (Golden Hour)</option>
                      <option value="19:00" className="bg-surface text-on-surface">19:00 (Dinner)</option>
                      <option value="21:00" className="bg-surface text-on-surface">21:00 (Late Night)</option>
                    </select>
                  </div>

                  <div className="flex flex-col relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Number of Guests</label>
                    <input required type="number" min="1" max="20" className="form-input text-lg font-serif italic" placeholder="2" />
                  </div>

                  <div className="flex flex-col relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Occasion (Optional)</label>
                    <select defaultValue="" className="form-input form-select text-lg font-serif italic bg-transparent">
                      <option value="" className="bg-surface text-on-surface">Casual Dining</option>
                      <option value="business" className="bg-surface text-on-surface">Business Lunch</option>
                      <option value="date" className="bg-surface text-on-surface">Date Night</option>
                      <option value="private" className="bg-surface text-on-surface">Private Event</option>
                      <option value="other" className="bg-surface text-on-surface">Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col relative md:col-span-2 mt-4">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-primary absolute -top-5 left-0">Special Requests</label>
                    <textarea rows={2} className="form-input text-lg font-serif italic resize-none" placeholder="Any dietary requirements or special notes?"></textarea>
                  </div>

                  <div className="md:col-span-2 mt-4">
                    <button type="submit" className="w-full bg-primary-container text-on-primary font-sans text-xs uppercase tracking-widest py-5 font-bold hover:bg-primary transition-colors border border-transparent shadow-[0_0_15px_rgba(139,74,28,0.2)]">
                      Confirm Reservation
                    </button>
                    <p className="mt-6 text-center font-sans text-sm text-on-surface-variant">
                      Or call us: <a href="tel:081228068785" className="text-primary hover:underline">0812-2806-8785</a>
                    </p>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* Section 7: Atmosphere Gallery */}
        <section className="py-24 bg-background overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 md:px-16 mb-12">
            <h2 className="font-serif text-3xl text-on-surface text-center md:text-left">The Atmosphere</h2>
          </div>
          <div 
            ref={scrollContainerRef}
            onMouseDown={onMouseDown}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            className={`flex overflow-x-auto gap-4 px-6 md:px-16 pb-8 snap-x ${isDown ? 'cursor-grabbing snap-none' : 'cursor-grab'}`}
          >
             {[
               "https://picsum.photos/id/292/600/800",
               "https://picsum.photos/id/106/800/600",
               "https://picsum.photos/id/225/600/800",
               "https://picsum.photos/id/493/800/600",
               "https://picsum.photos/id/326/600/800"
             ].map((src, idx) => (
                <div key={idx} className="flex-none w-[280px] md:w-[400px] h-[350px] md:h-[500px] relative snap-center group select-none pointer-events-none">
                  <Image 
                    src={src} 
                    alt="Gallery item"
                    fill
                    draggable={false}
                    className="object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 pointer-events-auto" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 border border-outline/20 pointer-events-none"></div>
                </div>
             ))}
             {/* Spacing element to prevent right-side cut-off */}
             <div className="flex-none w-[1px] pr-6 md:pr-16"></div>
          </div>
        </section>

        {/* Section 8: Events */}
        <section className="py-24 md:py-32 px-6 md:px-16 bg-surface-container" id="events">
          <div className="max-w-7xl mx-auto">
             <motion.div 
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, margin: "-100px" }}
               variants={fadeUpVariant}
               className="mb-16 text-center"
             >
               <h2 className="font-serif text-4xl md:text-5xl text-on-surface">What&apos;s Up</h2>
               <p className="font-sans text-on-surface-variant mt-4">Gatherings, society nights, and sonic affairs.</p>
             </motion.div>

             <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
             >
               {[
                 { date: 'Every Thursday', title: 'Afternoon Wine Society', cat: 'Tasting' },
                 { date: 'Oct 12', title: 'Inside the Cellar Dinner', cat: 'Exclusive' },
                 { date: 'Oct 28', title: 'Cocktails & Zine Launch', cat: 'Culture' }
               ].map((evt, idx) => (
                  <motion.div key={idx} variants={fadeUpVariant} className="bg-[#e8dcc8] text-[#0A0805] p-10 flex flex-col justify-between min-h-[400px] border border-[#a18d82] hover:-translate-y-2 transition-transform duration-500 shadow-xl relative overflow-hidden group">
                    {/* Faux paper texture */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')" }}></div>
                    <div>
                      <span className="font-sans text-xs font-bold uppercase tracking-widest border-b border-[#0A0805] pb-1">{evt.cat}</span>
                      <h3 className="font-serif text-3xl md:text-4xl mt-6 font-bold leading-tight">{evt.title}</h3>
                    </div>
                    <div>
                      <p className="font-sans text-sm font-bold uppercase tracking-widest mt-8 flex justify-between items-end">
                        {evt.date}
                        <span className="opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xl">→</span>
                      </p>
                    </div>
                  </motion.div>
               ))}
             </motion.div>

             <div className="mt-16 text-center">
                <a href="#" className="border border-outline text-on-surface font-sans text-xs uppercase tracking-widest px-8 py-4 font-bold hover:border-primary hover:text-primary transition-all inline-block">
                  See All Events
                </a>
             </div>
          </div>
        </section>

        {/* Section 9: Testimonials */}
        <section className="py-24 bg-background px-6 md:px-16" id="testimonials">
           <div className="max-w-5xl mx-auto">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                  className="bg-surface p-10 border border-outline-variant/30 flex flex-col justify-between h-full"
                >
                   <span className="font-serif text-6xl text-primary-container leading-none h-8 block">&quot;</span>
                   <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-on-surface my-8">
                     Staff were the best. Ambience perfect for dining and bar. The truffle fries are not to be missed.
                   </p>
                   <div>
                     <p className="font-sans text-xs uppercase tracking-widest font-bold text-on-surface-variant">— Adela Stephani</p>
                     <p className="font-sans text-xs text-primary mt-1">★★★★★ Google Review</p>
                   </div>
                </motion.div>
                
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                  className="bg-surface p-10 border border-outline-variant/30 flex flex-col justify-between h-full"
                >
                   <span className="font-serif text-6xl text-primary-container leading-none h-8 block">&quot;</span>
                   <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-on-surface my-8">
                     The most soulful spot in Kota Lama — iconic, historic, yet completely modern in its vision.
                   </p>
                   <div>
                     <p className="font-sans text-xs uppercase tracking-widest font-bold text-on-surface-variant">— Faisal Nafis</p>
                     <p className="font-sans text-xs text-primary mt-1">★★★★★ Google Review</p>
                   </div>
                </motion.div>
             </div>
           </div>
        </section>

        {/* Section 10: Visit */}
        <section className="border-t border-outline-variant/30 bg-surface-container" id="visit">
          <div className="flex flex-col lg:flex-row min-h-[500px]">
            <div className="lg:w-1/2 p-12 md:p-24 flex flex-col justify-center">
              <h2 className="font-serif text-4xl mb-12 text-on-surface">Visit Us</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-primary mb-3">Address</h4>
                  <p className="font-sans text-on-surface-variant leading-relaxed">
                    Jl. Letjen Suprapto No.34,<br/>Tj. Mas, Semarang Utara
                  </p>
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-primary mb-3">Hours</h4>
                  <p className="font-sans text-on-surface-variant leading-relaxed">
                    Open Daily<br/>10:00 – Late Night
                  </p>
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-primary mb-3">Contact</h4>
                  <p className="font-sans text-on-surface-variant leading-relaxed">
                    0812-2806-8785<br/>info@spiegelsemarang.com
                  </p>
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-primary mb-3">Services</h4>
                  <p className="font-sans text-on-surface-variant leading-relaxed">
                    Dine-in · Takeaway · Delivery
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <a href="#" className="border border-outline text-on-surface font-sans text-xs uppercase tracking-widest px-8 py-4 font-bold hover:border-primary hover:text-primary transition-all text-center">
                  Get Directions
                </a>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative min-h-[400px]">
              <div className="absolute inset-0 bg-background/50 z-10 pointer-events-none mix-blend-multiply"></div>
              {/* Map placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.301389776269!2d110.4246830758416!3d-6.967500568285566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70f4ceab03b7db%3A0xc6cb5a6ea1dabc9!2sSpiegel%20Bar%20%26%20Bistro!5e0!3m2!1sen!2sid!4v1717036495861!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(1.2)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/20 pt-20 pb-12 relative z-10 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-on-surface tracking-widest opacity-80">
              SPIEGEL
            </h2>
            <p className="font-serif italic text-primary mt-2">Est. 1885</p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 mb-16">
            {['Menu', 'Reserve', 'Events', 'Instagram'].map((item) => (
              <a 
                key={item} 
                href={item === 'Instagram' ? 'https://instagram.com/spiegel.smg' : `#${item.toLowerCase()}`}
                className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="border-t border-outline-variant/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-xs text-on-surface-variant/60">
              © {new Date().getFullYear()} Spiegel Semarang. All Rights Reserved.
            </p>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/60">
              All-Day Bar &amp; Dining · Kota Lama
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
