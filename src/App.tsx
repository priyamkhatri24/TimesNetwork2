import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FloatingHeader } from './components/FloatingHeader';
import { MonumentalHero } from './components/MonumentalHero';
import { ChaptersBento } from './components/ChaptersBento';
import { ImpactScrubber } from './components/ImpactScrubber';
import { KeynoteSpotlights } from './components/KeynoteSpotlights';
import { VoicesShowcase } from './components/VoicesShowcase';
import { AwardsChampions } from './components/AwardsChampions';
import { ClosingFooter } from './components/ClosingFooter';
import { RegistrationModal } from './components/RegistrationModal';
import type { RegistrationTrack } from './utils/healthverseLogic';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTrack, setModalTrack] = useState<RegistrationTrack>('delegate');
  const [modalCategory, setModalCategory] = useState('');

  const openGeneralRegistration = () => {
    setModalTrack('delegate');
    setModalCategory('');
    setModalOpen(true);
  };

  const openCategoryNomination = (categoryTitle: string) => {
    setModalTrack('nomination');
    setModalCategory(categoryTitle);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F9FC] text-[#0D1326]">
        <FloatingHeader />

        <main>
          <MonumentalHero />
          <ChaptersBento />
          <ImpactScrubber />
          <KeynoteSpotlights />
          <VoicesShowcase />
          <AwardsChampions onNominateCategory={openCategoryNomination} />
        </main>

        <ClosingFooter onOpenRegistration={openGeneralRegistration} />

        <RegistrationModal
          open={modalOpen}
          initialTrack={modalTrack}
          initialCategory={modalCategory}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
