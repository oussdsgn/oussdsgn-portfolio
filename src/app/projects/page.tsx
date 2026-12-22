import type React from "react";
import type { Metadata } from "next";
import { WorkExplorer } from "@/components/WorkExplorer";
import { OngoingApps } from "@/components/OngoingApps";
import { Cta } from "@/components/Cta";
import { pageText, projects } from "@/data/site";

export const metadata: Metadata = { title: "Work", description: pageText.workIntro || undefined };

export default function WorkPage() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <header className="v-head">
            <h1 className="v-head__title" style={{ "--chars": 4 } as React.CSSProperties}><span className="line"><span>Work</span></span><sup className="v-head__count">{projects.length}</sup></h1>
            {pageText.workIntro && <p className="v-head__intro">{pageText.workIntro}</p>}
          </header>
          <WorkExplorer />
          <OngoingApps />
        </div>
      </div>
      <Cta />
    </>
  );
}
