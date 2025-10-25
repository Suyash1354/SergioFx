import React from "react";
import ProjectImage from "./ProjectImage";
import proj1 from "../assets/Proj1.png";
import proj2 from "../assets/Proj2.png";
import proj3 from "../assets/Proj3.png";
import proj4 from "../assets/Proj4.png";
import proj5 from "../assets/Proj5.png";

const Projects = () => {
  return (
    <div className="w-full min-h-screen bg-[#271E20] text-[#D6C4BA] relative z-20">
      {/* Header Section */}
      <div className="py-20 px-10 w-[30vw] h-[15%] flex flex-col justify-center">
        <h4 className="capitalize font-[HKGroteskWide-ExtraBold] text-[.8vw]">
          selected work
        </h4>
        <h1 className="font-[HKGroteskWide-SemiBold] text-[1vw] tracking-tighter">
          I'm not going to brag about myself. My projects will!
        </h1>
      </div>

      {/* Projects Grid */}
      <div className="w-full flex flex-col gap-8 px-6 pb-20">

        {/* Row 1 */}
        <div className="w-full flex justify-center gap-6">
          <ProjectImage
            src={proj4}
            text="FRACTURE-STORE"
            link="https://fracturestore.netlify.app"
          />
          <ProjectImage
            src={proj2}
            text="AGENCY"
            link="https://www.synx.ninja"
          />
        </div>

        {/* Row 2 */}
        <div className="w-full flex justify-center gap-6">
          <ProjectImage
            src={proj3}
            text="PAPER PORTFOLIO"
            link="https://paperportfolioo.netlify.app"
          />
          <ProjectImage
            src={proj1}
            text="SHOWCASE"
            link="https://zerocodegeass.netlify.app"
          />
        </div>

        {/* Row 3 (only one project, centered) */}
        <div className="w-full flex justify-center">
          <ProjectImage
            src={proj5}
            text="PIXIO"
            link="https://pixio-inky.vercel.app"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
    