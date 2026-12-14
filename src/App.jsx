import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header, Hero, PremiereCTA } from './components/Opening';
import { Story, Characters, Testimonials, Footer } from './components/Editorial';
import { StoryPoll } from './components/StoryPoll';
import { DivinoNews } from './components/DivinoNews';
import { TufaoFamily } from './components/TufaoFamily';
import { BeforeAfter, Gallery, VideoCarousel } from './components/Collections';
import { Lightbox, TeaserModal } from './components/Dialog';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);
  const [teaser, setTeaser] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root);
      gsap.timeline()
        .from(select('.hero-panel img'), { scale: 1.09, duration: 2, stagger: 0.11, ease: 'power2.out' })
        .from(select('.hero-motion'), { opacity: 0, y: 19, duration: 0.7, stagger: 0.14, ease: 'power2.out' }, 0.18);
      select('[data-reveal]').forEach((element) => {
        gsap.from(element, { opacity: 0, y: 24, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true } });
      });
      select('[data-story-fade]').forEach((element) => {
        gsap.timeline({
          scrollTrigger: { trigger: element, start: 'top 100%', end: 'bottom top', scrub: true },
        })
          .fromTo(element, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.16, ease: 'none' })
          .to(element, { opacity: 0, y: -12, duration: 0.13, ease: 'none' }, 0.87);
      });
      gsap.to(select('.hero-portraits'), { yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: select('.hero')[0], start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => motion.revert();
  }, []);

  return <div ref={root}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <Hero onTeaser={() => setTeaser(true)} />
      <Story />
      <StoryPoll />
      <TufaoFamily />
      <DivinoNews />
      <Characters />
      <Gallery onSelect={setGalleryIndex} />
      <VideoCarousel />
      <Testimonials />
      <BeforeAfter />
      <PremiereCTA />
    </main>
    <Footer />
    {teaser && <TeaserModal onClose={() => setTeaser(false)} />}
    {galleryIndex !== null && <Lightbox index={galleryIndex} onChange={setGalleryIndex} onClose={() => setGalleryIndex(null)} />}
  </div>;
}
