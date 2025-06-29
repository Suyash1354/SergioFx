import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const More = () => {
  const containerRef = useRef(null);
  const txt1 = useRef(null);
  const txt2 = useRef(null);
  const txt3 = useRef(null);
  const txt4 = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "60% 20%",
        scrub: 1,
        
      },
    });

    // Smooth fade-ins with durations
    tl.to(txt1.current, { yPercent:-20, opacity: 1, ease: "power2.out", duration: 1 }, 0);
    tl.to(txt2.current, { yPercent:-20, opacity: 1, ease: "power2.out", duration: 1 }, 0);
    tl.to(txt3.current, { yPercent:-20, opacity: 1, ease: "power2.out", duration: 1.5 }, 0.5);
    tl.to(txt4.current, { yPercent:-20, opacity: 1, ease: "power2.out", duration: 1.5 }, 1);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[90vh] bg-[#271E20] flex flex-col items-center text-center text-[#D6C4BA] relative z-20  px-6"
    >
      <p
        ref={txt1}
        className="text-xs tracking-wide uppercase font-[Galgo-SemiBold] opacity-0"
      >
        Creative Developer <br />
      </p>

      <h1
        ref={txt2}
        className="text-[16vw] font-[Galgo-Bold] leading-none mt-12 opacity-0"
      >
        SUYASH PATIL
      </h1>

      <p
        ref={txt3}
        className="max-w-5xl text-[1.4vw] text-xl opacity-0"
      >
        Suyash Patil is a creative web developer and modern designer who
        blends clean code with bold aesthetics. With a passion for intuitive
        user experiences and responsive design, he crafts digital products
        that are both functional and visually compelling. Outside of work,
        Suyash enjoys creating cinematic videos, VFX projects, and story-driven
        short films. As a visual storyteller and sketch artist, he constantly
        explores new ways to merge technology with art and emotion.
      </p>

      <h2
        ref={txt4}
        className="text-[60px] font-[HKGroteskWide-SemiBold] mt-8 opacity-0"
      >
        HEY!
      </h2>
    </div>
  );
};

export default More;
