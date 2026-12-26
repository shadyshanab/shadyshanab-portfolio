
import React from 'react';
import type { ProjectData } from '@/types/project';
import CaseStudyArea from './CaseStudyArea';
import PortfolioDetailsThreeArea from './PortfolioDetailsThreeArea';
import FooterOne from "@/layouts/footers/FooterOne";

interface Props {
    project: ProjectData;
}
const PortfolioDetailsThree = ({ project }: Props) => {
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            {project.caseStudy
              ? <CaseStudyArea project={project} caseStudy={project.caseStudy} />
              : <PortfolioDetailsThreeArea project={project} />}
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
};

export default PortfolioDetailsThree;
