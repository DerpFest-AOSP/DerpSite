import { useRef, useEffect } from 'react';

const Screenshots = () => {
  const carouselRef = useRef(null);
  const images = Array.from({ length: 17 }, (_, i) => `./img/screens/screen${i + 1}.png`);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      const indicators = document.querySelectorAll('.scroll-indicator');
      const scrollPercentage = carousel.scrollLeft / (carousel.scrollWidth - carousel.clientWidth);
      const activeIndex = Math.round(scrollPercentage * (images.length - 1));

      indicators.forEach((indicator, index) => {
        indicator.style.width = index === activeIndex ? '24px' : '8px';
        indicator.style.opacity = index === activeIndex ? '1' : '0.35';
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [images.length]);

  const scrollByCard = (direction) => {
    carouselRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' });
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
          Screenshots
        </h1>
        <p className="text-lg text-[#a8b3bf]">System UI, launcher, and settings.</p>
      </header>

      <div className="relative">
        <div
          ref={carouselRef}
          className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 pb-8 hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {images.map((img, index) => (
            <div
              key={img}
              className="flex-shrink-0 snap-center"
              style={{ width: 'min(85vw, 280px)' }}
            >
              <img
                src={img}
                alt={`DerpFest screenshot ${index + 1}`}
                className="w-full h-auto rounded-2xl border border-white/10 bg-black"
                loading="lazy"
                draggable="false"
                style={{ aspectRatio: '1080/2412' }}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-1.5">
          {images.map((_, i) => (
            <div
              key={i}
              className="scroll-indicator h-1.5 bg-[#33bbff] rounded-full"
              style={{ width: i === 0 ? '24px' : '8px', opacity: i === 0 ? 1 : 0.35 }}
            />
          ))}
        </div>

        <button
          type="button"
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 items-center justify-center bg-[#171b20] border border-white/15 text-white w-10 h-10 rounded-full z-10 hover:border-[#33bbff]"
          aria-label="Previous screenshot"
          onClick={() => scrollByCard(-1)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 items-center justify-center bg-[#171b20] border border-white/15 text-white w-10 h-10 rounded-full z-10 hover:border-[#33bbff]"
          aria-label="Next screenshot"
          onClick={() => scrollByCard(1)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Screenshots;
