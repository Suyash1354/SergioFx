import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectImage = ({ src, text, link }) => {
  const overlayRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);        // ✅ This was missing
  const containerRef = useRef(null);

 useEffect(() => {
  gsap.fromTo(
    imageRef.current,
    { scale: 1 },
    {
      scale: 1.02,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'top 30%', // Optional for controlling reverse timing
        toggleActions: 'play reverse play reverse', // 👈 KEY CHANGE
        // remove `once: true`
      },
    }
  );
}, []);


  const handleMouseEnter = () => {
    const tl = gsap.timeline();
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
    }).to(textRef.current, {
      opacity: 1,
      y: '-50%',
      duration: 0.3,
      ease: 'power2.out',
    }, 0);
  };

  const handleMouseLeave = () => {
    const tl = gsap.timeline();
    tl.to(textRef.current, {
      opacity: 0,
      y: '-40%',
      duration: 0.3,
      ease: 'power2.in',
    }).to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
    }, 0);
  };

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      ref={containerRef}
      className="relative w-[50%] h-full overflow-hidden cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        ref={imageRef}
        src={src}
        alt={text}
        className="w-full h-full object-cover rounded-2xl"
      />
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[#9F8481] opacity-0"
        style={{ pointerEvents: 'none' }}
      />
      <div
        ref={textRef}
        className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-40%] opacity-0 text-white text-xl font-bold pointer-events-none"
      >
        {text}
      </div>
    </a>
  );
};

export default ProjectImage;
