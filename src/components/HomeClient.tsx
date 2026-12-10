"use client";

import React, { useState, useCallback } from "react";
import { Header } from "./Header";
import { IntroCurtain } from "./IntroCurtain";
import { HeroBlueprintSlider } from "./HeroBlueprintSlider";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { CompletedWalkthrough } from "./CompletedWalkthrough";
import { SelectedWorks } from "./SelectedWorks";
import { CostExplorer } from "./CostExplorer";
import { ProcessStrip } from "./ProcessStrip";
import { StudioFooter } from "./StudioFooter";
import {
  ProjectBriefDrawer,
  type BriefDrawerMode,
} from "./ProjectBriefDrawer";
import type { FinishTierId, StoreyOption } from "@/data/studioData";

let hasPlayedIntroThisSession = false;

export function HomeClient() {
  const [showIntro, setShowIntro] = useState<boolean>(
    () => !hasPlayedIntroThisSession
  );
  const [selectedTierId, setSelectedTierId] = useState<FinishTierId>("elegant");
  const [sqm, setSqm] = useState<number>(120);
  const [storeys, setStoreys] = useState<StoreyOption>(2);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [drawerMode, setDrawerMode] = useState<BriefDrawerMode>("general");

  const handleIntroComplete = useCallback(() => {
    hasPlayedIntroThisSession = true;
    setShowIntro(false);
  }, []);

  const openDrawer = (mode: BriefDrawerMode) => {
    setDrawerMode(mode);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#111114]">
      <IntroCurtain isOpen={showIntro} onComplete={handleIntroComplete} />

      <Header onStartProject={() => openDrawer("general")} />

      <main>
        <HeroBlueprintSlider introComplete={!showIntro} />

        <FeaturedCarousel />

        <CompletedWalkthrough onInquire={() => openDrawer("home-build")} />

        <SelectedWorks />

        <CostExplorer
          selectedTierId={selectedTierId}
          onSelectTier={setSelectedTierId}
          sqm={sqm}
          onChangeSqm={setSqm}
          storeys={storeys}
          onChangeStoreys={setStoreys}
          onRequestQuotation={() => openDrawer("home-build")}
        />

        <ProcessStrip />
      </main>

      <StudioFooter onScheduleBriefing={() => openDrawer("general")} />

      <ProjectBriefDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        drawerMode={drawerMode}
        selectedTierId={selectedTierId}
        onSelectTier={setSelectedTierId}
        sqm={sqm}
        onChangeSqm={setSqm}
        storeys={storeys}
      />
    </div>
  );
}
