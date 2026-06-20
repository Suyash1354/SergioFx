import React from "react";
import ProjectImage from "./ProjectImage";
import proj1 from "../assets/Proj1.webp";
import proj2 from "../assets/Proj2.webp";
import proj3 from "../assets/Proj3.webp";
import proj4 from "../assets/proj4.webp";  // already correct
import proj5 from "../assets/proj5.webp";  // already correct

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
            text="Anne Bloom"
            link="https://annebloom.netlify.app"
          />
          <ProjectImage
            src={proj2}
            text="noiredenim"
            link="https://noiredenim.netlify.app"
          />
        </div>

        {/* Row 2 */}
        <div className="w-full flex justify-center gap-6">
          <ProjectImage
            src={proj3}
            text="Breaking Bad"
            link="https://breakingbadshow.netlify.app"
          />
          <ProjectImage
            src={proj1}
            text="AOT-SAGA"
            link="https://aotsaga.netlify.app"
          />
        </div>

        {/* Row 3 (only one project, centered) */}
        <div className="w-full flex justify-center">
          <ProjectImage
            src={proj5}
            text="Fracture Store"
            link="https://fracturestore.netlify.app"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
