
import React from 'react';
import type { Locale } from '@/i18n/config';
import type { ProjectData } from '@/types/project';
import CaseStudyArea from './CaseStudyArea';
import PortfolioDetailsThreeArea from './PortfolioDetailsThreeArea';
import FooterOne from "@/layouts/footers/FooterOne";

interface Props {
    locale: Locale;
    project: ProjectData;
}
const PortfolioDetailsThree = ({ locale, project }: Props) => {
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            {project.caseStudy
              ? <CaseStudyArea locale={locale} project={project} caseStudy={project.caseStudy} />
              : <PortfolioDetailsThreeArea locale={locale} project={project} />}
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
};

export default PortfolioDetailsThree;
