import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);


const About = () => {

  const containerRef = useRef(null)
  const txt_1 = useRef(null)
  const txt_2 =  useRef(null)

  useGSAP(()=>{

    const tl = gsap.timeline({

      scrollTrigger:{
        trigger:containerRef.current,
        start:"20% 50%",
        end:"bottom top",

        scrub:true
      }
    })

 tl.to(txt_1.current, {xPercent:-8 , rotation: 12, ease: "power1.out"},0)
    tl.to(txt_2.current, {xPercent:8 , rotation: 12, ease: "power1.out"},0)


  },[])
  
  
  

  return (
    <div ref={containerRef} className="w-full h-[105vh] bg-[#271E20] relative z-20 text-[#D6C4BA] overflow-hidden ">
      <div className="CONTAINER flex flex-col gap-6 ">
        <div className="py-20 px-10 w-[30vw]">
          <h4 className=" capitalize  font-[HKGroteskWide-ExtraBold] text-[.7vw] ">About Suash patil</h4>
          <h1 className=" font-[HKGroteskWide-SemiBold] text-[.8vw] ">
            Creative Web Developer & VFX Artist Bridging the gap between
            stunning visuals and seamless code, I craft immersive digital
            experiences. From concept to execution, I blend design, animation,
            and technology to bring ideas to life.
          </h1>
        </div>
      </div>

      <div className="SCROLLABLE-TEXT w-[400vw] mt-40 capitalize font-[Galgo-Bold] text-[30vw] flex flex-col leading-120">
  
  <div ref={txt_1} className="TXT-1 flex ml-[8vw]">
    <h1 className="-rotate-6">suyash patil - sergiofx</h1>
  </div>

  <div ref={txt_2} className="TXT-2 flex -ml-[12vw]">
    <h1 className="-rotate-6">selected work 2026</h1>
  </div>

</div>

    </div>
  );
};

export default About;
