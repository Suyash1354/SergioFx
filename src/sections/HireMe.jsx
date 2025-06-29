import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

const HireMe = () => {
  const textWrapperRef = useRef(null);
  const overlayRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const wrapper = textWrapperRef.current;
    const overlay = overlayRef.current;
    const text = textRef.current;

    const handleEnter = () => {
      gsap.to(overlay, {
        scale: 2,
        duration: 1,
        ease: "power2.out",
      });
      gsap.to(text, {
        color: "#271E20", // Text color on hover
        duration: 1,
        ease: "power2.out",
      });
    };

    const handleLeave = () => {
      gsap.to(overlay, {
        scale: 0,
        duration: 1,
        ease: "power2.out",
      });
      gsap.to(text, {
        color: "#D6C4BA", // Text color reset
        duration: 1,
        ease: "power2.out",
      });
    };

    wrapper.addEventListener("mouseenter", handleEnter);
    wrapper.addEventListener("mouseleave", handleLeave);

    return () => {
      wrapper.removeEventListener("mouseenter", handleEnter);
      wrapper.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div className="w-full h-screen bg-[#D6C4BA] text-[#271E20] flex flex-col items-center text-center px-4 py-6 font-sans relative z-20">
      {/* Heading */}
      <div className="relative flex flex-col justify-center items-center h-[60vh] mt-40">
        <h1 className="text-[10vw] font-[HKGroteskWide-ExtraBold] leading-none z-10">
          LET&apos;S WORK <br /> TOGETHER
        </h1>

        {/* Hoverable Button */}
        <div
          ref={textWrapperRef}
          className="w-60 h-60 rounded-full bg-[#271E20] flex items-center justify-center overflow-hidden absolute cursor-pointer z-20"
        >
          {/* Animated Overlay */}
          <div
            ref={overlayRef}
            className="absolute w-[120%] h-[120%] bg-[#D6C4BA] rounded-full z-0"
            style={{
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) scale(0)",
              transformOrigin: "center center",
            }}
          ></div>

          {/* Button Text */}
          <div
            ref={textRef}
            className="z-10 font-[Galgo-SemiBold] text-[1vw] text-[#D6C4BA]"
          >
            HIRE ME NOW
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="LINK-CONT flex justify-between w-[40vw] text-[14px] cursor-pointer font-[Galgo-SemiBold] gap-10">
        {/* Instagram */}
        <a
          href="https://www.instagram.com/suyash_1354?igsh=MnMyY2xheHAybjV5"
          target="_blank"
          rel="noopener noreferrer"
          className="overflow-hidden h-6 mt-2"
        >
          <div className="transition-all duration-300 hover:-translate-y-5">
            <h4>INSTAGRAM</h4>
            <h4>INSTAGRAM</h4>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/suyashpatil13/"
          target="_blank"
          rel="noopener noreferrer"
          className="overflow-hidden h-6 mt-2"
        >
          <div className="transition-all duration-300 hover:-translate-y-5">
            <h4>LINKEDIN</h4>
            <h4>LINKEDIN</h4>
          </div>
        </a>

        {/* X */}
        <a
          href="https://www.instagram.com/suyash_1354?igsh=MnMyY2xheHAybjV5"
          target="_blank"
          rel="noopener noreferrer"
          className="overflow-hidden h-6 mt-2"
        >
          <div className="transition-all duration-300 hover:-translate-y-5">
            <h4>X</h4>
            <h4>X</h4>
          </div>
        </a>
      </div>
    </div>
  );
};

export default HireMe;
