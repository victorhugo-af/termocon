/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type NicheId = 'climatizacao' | 'advocacia' | 'estetica' | 'reformas' | 'contabilidade';

export interface LandingNichePreset {
  id: NicheId;
  name: string;
  category: string;
  themeColor: {
    primary: string;      // Tailwind color class like bg-teal-600
    hover: string;        // Tailwind hover class like hover:bg-teal-700
    text: string;         // text-teal-600
    accent: string;       // bg-teal-50
    gradient: string;     // from-teal-50 to-emerald-50
    border: string;       // border-teal-200
    badge: string;        // text-teal-700 bg-teal-50 border-teal-200
  };
  header: {
    logoText: string;
    contactPhone: string;
    contactLabel: string;
    ctaText: string;
  };
  hero: {
    badgeText: string;
    title: string;
    subtitle: string;
    benefits: string[];
    ctaText: string;
    microcopy: string;
    imageUrl: string;
  };
  servicesSection: {
    sectionTitle: string;
    sectionSubtitle: string;
    services: Array<{
      title: string;
      description: string;
      iconName: string; // Lucide icon reference
    }>;
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefits: Array<{
      title: string;
      description: string;
      iconName: string;
    }>;
  };
  teamSection: {
    sectionTitle: string;
    sectionSubtitle: string;
    teamName: string;
    teamRole: string;
    teamBio: string;
    teamImageUrl: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButtonText: string;
  };
}

export interface AppState {
  currentPresetId: NicheId;
  presets: Record<NicheId, LandingNichePreset>;
  customWhatsApp: string;
  customMessage: string;
  isEditorExpanded: boolean;
}
