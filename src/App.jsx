import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header, Hero, PremiereCTA } from './components/Opening';
import { Story, Characters, Testimonials, Footer } from './components/Editorial';
import { StoryPoll } from './components/StoryPoll';
import { DivinoNews } from './components/DivinoNews';
import { TufaoFamily } from './components/TufaoFamily';
import { BeforeAfter, Curiosities } from './components/Collections';
import { TeaserModal } from './components/Dialog';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);
  const [started, setStarted] = useState(false);
  const [teaser, setTeaser] = useState(false);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root);
      gsap.timeline()
        .from(select('.hero-house'), { scale: 1.06, duration: 2, ease: 'power2.out' })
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
      const cast = select('.hero-cast')[0];
      const slot = select('.portrait-slot')[0];
      const portrait = slot.querySelector('img');
      // Bounds of Carminha's cutout in the 2160px-wide cast montage.
      const unit = () => cast.offsetWidth / 2160;
      const origin = () => cast.offsetParent.getBoundingClientRect();
      const landing = () => slot.getBoundingClientRect();
      const travel = () => landing().top - origin().top - cast.offsetTop - 64.5 * unit();
      const headerGap = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const story = select('.story')[0];
      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: select('.hero')[0], start: 'top top', endTrigger: story,
          end: () => 'top ' + headerGap() + 'px', scrub: true, invalidateOnRefresh: true,
        },
      });
      transition
        .fromTo(portrait, {
          x: () => origin().left + cast.offsetLeft + 763.5 * unit() - landing().left,
          y: () => -travel(),
          scale: () => 674 * unit() / landing().width,
        }, { x: 0, y: 0, scale: 1, duration: 1, ease: 'none' }, 0)
        .fromTo(portrait, { opacity: 0 }, { opacity: 1, duration: .12 }, 0)
        .to(select('.hero-content, .scroll-cue'), { autoAlpha: 0, duration: .13 }, 0)
        .to(cast, { y: () => travel() * .2, duration: .2, ease: 'none' }, 0)
        .to(select('.hero-art'), { opacity: 0, duration: .2 }, 0)
        .from(select('.story > .section-heading'), { opacity: 0, duration: .15 }, .73)
        .from(select('.story > .timeline'), { opacity: 0, duration: .12 }, .88);
      gsap.from(select('.story-portrait span'), {
        opacity: 0, duration: .45, stagger: 1, ease: 'power1.out',
        scrollTrigger: {
          trigger: story, start: () => 'top ' + (headerGap() + 1) + 'px',
          toggleActions: 'play none none reset',
        },
      });
    }, root);
    return () => motion.revert();
  }, []);

  return <div ref={root}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header started={started} onStart={() => setStarted(true)} />
    <main id="conteudo">
      <Hero onTeaser={() => setTeaser(true)} />
      <Story />
      <StoryPoll />
      <BeforeAfter />
      <TufaoFamily />
      <DivinoNews />
      <Characters />
      <Curiosities />
      <Testimonials />
      <PremiereCTA />
    </main>
    <Footer />
    {teaser && <TeaserModal onClose={() => setTeaser(false)} />}
  </div>;
}
