/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NISHE_PRESETS } from './data';
import LandingPage from './components/LandingPage';

export default function App() {
  // Use the highly polished, conversion-optimized "Climatização & Ar Condicionado" preset as the core landing page.
  const activePreset = NISHE_PRESETS.climatizacao;

  // Real WhatsApp number and message values for the public-facing action buttons.
  const whatsAppNumber = '(11) 99999-1234';
  const whatsAppMessage = 'Olá! Estava navegando na página de Climatização e gostaria de solicitar um orçamento rápido sem compromisso.';

  return (
    <div className="relative min-h-screen bg-white">
      {/* 
        This is the exclusive, high-performance public landing page for the end customer.
        It strictly contains exactly 4 sections:
        1. Header
        2. Hero
        3. Serviços + Benefícios
        4. Equipe + FAQ + CTA Final
      */}
      <LandingPage
        preset={activePreset}
        whatsAppNumber={whatsAppNumber}
        whatsAppMessage={whatsAppMessage}
      />
    </div>
  );
}
