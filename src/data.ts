/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LandingNichePreset } from './types';

export const NISHE_PRESETS: Record<string, LandingNichePreset> = {
  climatizacao: {
    id: 'climatizacao',
    name: 'Termocon Climatização',
    category: 'Manutenção e Instalação',
    themeColor: {
      primary: 'bg-[#0A162F]',
      hover: 'hover:bg-[#12254B]',
      text: 'text-[#0A162F]',
      accent: 'bg-[#F4F7FB]',
      gradient: 'from-[#F4F7FB] via-white to-transparent',
      border: 'border-[#E2E8F0]',
      badge: 'text-[#0A162F] bg-[#F0F4FA] border-[#D1DFEF]',
    },
    header: {
      logoText: 'Termocon',
      contactPhone: '(11) 99999-1234',
      contactLabel: 'Plantão Técnico 24h',
      ctaText: 'Falar no WhatsApp',
    },
    hero: {
      badgeText: '⭐ SERVIÇO AUTORIZADO TERMOCON COM ATENDIMENTO EXPRESSO',
      title: 'Seu Ar Condicionado Gelando Hoje Mesmo com Garantia de 1 Ano!',
      subtitle: 'Instalação profissional rápida e manutenção preventiva sem sujeira em até 24h. Fale com um técnico credenciado da Termocon e garanta o seu conforto térmico.',
      benefits: [
        'Atendimento imediato na sua residência ou empresa',
        'Técnicos certificados por todas as grandes marcas',
        'Garantia real de 1 ano em todas as instalações',
        'Equipamentos de alta precisão sem quebra-quebra',
      ],
      ctaText: 'Chamar no WhatsApp Agora',
      microcopy: '⚡ Tempo médio de resposta: menos de 2 minutos',
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    },
    servicesSection: {
      sectionTitle: 'Nossos Serviços Especializados',
      sectionSubtitle: 'Garantimos máxima eficiência energética, ar puro e durabilidade para seu aparelho de ar condicionado.',
      services: [
        {
          title: 'Instalação Premium',
          description: 'Instalação técnica rigorosa seguindo o manual das marcas para garantir a validade total da garantia de fábrica.',
          iconName: 'Wrench',
        },
        {
          title: 'Higienização Profunda',
          description: 'Limpeza química completa com produtos antibacterianos biodegradáveis homologados, eliminando ácaros e fungos do ar.',
          iconName: 'Wind',
        },
        {
          title: 'Carga de Gás e Teste',
          description: 'Recarga do fluido refrigerante ecológico original com teste eletrônico de vazamentos para garantir eficiência máxima.',
          iconName: 'Gauge',
        },
        {
          title: 'Manutenção Corretiva',
          description: 'Diagnóstico rápido de falhas, barulhos ou vazamentos, com substituição imediata de peças originais com garantia.',
          iconName: 'Settings',
        },
      ],
      benefitsTitle: 'Por que Escolher a Termocon?',
      benefitsSubtitle: 'Unimos tecnologia, agilidade e o melhor pós-venda da região para sua total tranquilidade.',
      benefits: [
        {
          title: 'Pontualidade Britânica',
          description: 'Agendamos com hora marcada e caso o técnico atrase mais de 15 minutos, você ganha 10% de desconto imediato.',
          iconName: 'Clock',
        },
        {
          title: 'Limpeza Pós-Obra',
          description: 'Trabalhamos com coletores de pó e protetores de parede. Deixamos o seu ambiente tão limpo quanto antes da nossa chegada.',
          iconName: 'Sparkles',
        },
        {
          title: 'Peças 100% Originais',
          description: 'Utilizamos apenas componentes recomendados pelos fabricantes, aumentando a vida útil do seu aparelho.',
          iconName: 'ShieldCheck',
        },
      ],
    },
    teamSection: {
      sectionTitle: 'Quem Vai Te Atender',
      sectionSubtitle: 'Uma equipe de engenheiros e técnicos dedicados à sua climatização residencial e comercial.',
      teamName: 'Carlos Augusto de Souza',
      teamRole: 'Fundador e Diretor Técnico da Termocon',
      teamBio: 'Com mais de 12 anos de experiência na área térmica e passagens pelas maiores montadoras de climatização do país, Carlos lidera a equipe técnica da Termocon focada em precisão e agilidade.',
      teamImageUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400',
      faqTitle: 'Dúvidas Frequentes',
      faqSubtitle: 'Respostas rápidas para te ajudar a decidir hoje mesmo.',
      faqs: [
        {
          question: 'Vocês atendem no mesmo dia?',
          answer: 'Sim! Temos equipes divididas por regiões para garantir o atendimento expresso em poucas horas após o seu contato.',
        },
        {
          question: 'A instalação mantém a garantia de fábrica do meu ar?',
          answer: 'Com certeza. A Termocon é credenciada pelas principais marcas (LG, Daikin, Samsung, Midea, etc), o que resguarda sua garantia oficial.',
        },
        {
          question: 'Como funciona a garantia de 1 ano do serviço?',
          answer: 'Nossa garantia cobre qualquer problema decorrente da mão de obra de instalação. O chamado de retorno é prioritário e sem custo adicional.',
        },
        {
          question: 'Quais as formas de pagamento disponíveis?',
          answer: 'Aceitamos PIX, cartões de crédito (com parcelamento em até 10x sem juros) e faturamento corporativo para empresas.',
        },
      ],
      ctaTitle: 'Não sofra mais com o calor ou com ar-condicionado pingando!',
      ctaSubtitle: 'Receba um orçamento grátis sem compromisso em menos de 2 minutos diretamente no seu WhatsApp.',
      ctaButtonText: 'Quero Garantir Meu Ar Gelando',
    },
  },
  advocacia: {
    id: 'advocacia',
    name: 'Advocacia Previdenciária & Trabalhista',
    category: 'Serviços Jurídicos',
    themeColor: {
      primary: 'bg-amber-700',
      hover: 'hover:bg-amber-800',
      text: 'text-amber-700',
      accent: 'bg-amber-50/50',
      gradient: 'from-amber-50/40 via-stone-50/20 to-transparent',
      border: 'border-amber-100',
      badge: 'text-amber-800 bg-amber-50 border-amber-100',
    },
    header: {
      logoText: 'Martins & Associados',
      contactPhone: '(11) 98888-4321',
      contactLabel: 'Consulta Consultiva Rápida',
      ctaText: 'Analisar Meu Caso Grátis',
    },
    hero: {
      badgeText: '⚖️ ADVOGADOS ESPECIALISTAS COM MAIS DE 15 ANOS DE ATUAÇÃO',
      title: 'Busque Seus Direitos Sem Burocracia com Análise Gratuita de Viabilidade!',
      subtitle: 'Especialistas focados em garantir a concessão rápida do seu benefício do INSS, aposentadoria especial ou direitos trabalhistas violados.',
      benefits: [
        'Análise inicial de documentos totalmente gratuita',
        'Acompanhamento processual 100% online por WhatsApp',
        'Mais de 2.400 direitos e benefícios concedidos com sucesso',
        'Honorários de êxito: você só paga quando receber o seu benefício',
      ],
      ctaText: 'Falar com Advogado Especialista',
      microcopy: '🔒 Atendimento confidencial sob o sigilo da OAB',
      imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    },
    servicesSection: {
      sectionTitle: 'Nossas Áreas de Especialidade',
      sectionSubtitle: 'Defendemos seus interesses com foco na máxima agilidade jurídica e financeira.',
      services: [
        {
          title: 'Aposentadorias e Pensões',
          description: 'Cálculo de planejamento de aposentadoria por tempo de contribuição, idade ou invalidez, buscando a maior renda mensal possível.',
          iconName: 'FileCheck',
        },
        {
          title: 'Revisão da Vida Toda',
          description: 'Cálculo matemático para revisar e aumentar em até 45% o valor do seu benefício ativo, recuperando perdas históricas.',
          iconName: 'TrendingUp',
        },
        {
          title: 'Auxílios e BPC/LOAS',
          description: 'Concessão rápida e desbloqueio de Auxílio-Doença, Auxílio-Acidente ou Amparo Social ao Idoso e Deficiente de baixa renda.',
          iconName: 'HeartHandshake',
        },
        {
          title: 'Direitos Trabalhistas',
          description: 'Cobrança judicial de verbas rescisórias, horas extras não pagas, assédio, desvio de função e reconhecimento de vínculo.',
          iconName: 'Scale',
        },
      ],
      benefitsTitle: 'Como Garantimos Sua Tranquilidade?',
      benefitsSubtitle: 'Processo descomplicado para você recuperar o controle financeiro e legal.',
      benefits: [
        {
          title: 'Zero Custo Inicial',
          description: 'Não cobramos taxas de consulta ou análise preliminar. Entramos com a ação e assumimos o risco de êxito.',
          iconName: 'Coins',
        },
        {
          title: 'Relatório Semanal no WhatsApp',
          description: 'Sem juridiquês. Nossa inteligência processual te envia status sobre o andamento do caso diretamente na sua tela.',
          iconName: 'MessageSquare',
        },
        {
          title: 'Equipe Especializada',
          description: 'Seu processo não será tratado de forma genérica. Cada caso é coordenado por um advogado sênior de cada área.',
          iconName: 'CheckCircle2',
        },
      ],
    },
    teamSection: {
      sectionTitle: 'Seu Defensor',
      sectionSubtitle: 'Suporte altamente qualificado para assegurar o seu futuro financeiro.',
      teamName: 'Dr. Roberto Martins, OAB/SP',
      teamRole: 'Sócio Fundador e Especialista Previdenciário',
      teamBio: 'Formado pela USP com pós-graduação em Direito da Seguridade Social, o Dr. Roberto atua há 15 anos revertendo negativas injustas do INSS e recuperando a dignidade e renda de centenas de trabalhadores no Brasil.',
      teamImageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
      faqTitle: 'Perguntas Frequentes',
      faqSubtitle: 'Esclarecemos suas dúvidas legais de forma direta.',
      faqs: [
        {
          question: 'Preciso ir pessoalmente ao escritório físico?',
          answer: 'Não é necessário. Realizamos todo o atendimento, coleta de assinatura digital de documentos e envio de provas de forma 100% online por WhatsApp e E-mail, com total validade jurídica e segurança.',
        },
        {
          question: 'E se o INSS já negou meu pedido uma vez?',
          answer: 'Esse é o nosso foco principal. O INSS nega até 65% dos pedidos por erros burocráticos. Entramos com a ação judicial para anular a negativa administrativa e reaver os valores retroativos desde o primeiro pedido.',
        },
        {
          question: 'Como funciona a taxa de cobrança de honorários?',
          answer: 'Trabalhamos no modelo Ad Exitum (com base no sucesso). Nossos honorários são fixados em um percentual acordado apenas sobre o benefício financeiro conquistado no final da ação.',
        },
        {
          question: 'Como faço para enviar meus documentos?',
          answer: 'Basta tirar fotos nítidas dos documentos (RG, Carteira de Trabalho, Laudo Médico) com seu celular e nos enviar diretamente pelo chat de atendimento do WhatsApp.',
        },
      ],
      ctaTitle: 'Descubra hoje mesmo se você tem direito a receber um benefício!',
      ctaSubtitle: 'Envie uma mensagem curta resumindo sua situação para realizarmos a triagem preliminar imediata sem custo.',
      ctaButtonText: 'Consultar Especialista pelo WhatsApp',
    },
  },
  estetica: {
    id: 'estetica',
    name: 'Estética Avançada',
    category: 'Saúde e Beleza',
    themeColor: {
      primary: 'bg-rose-500',
      hover: 'hover:bg-rose-600',
      text: 'text-rose-600',
      accent: 'bg-rose-50/50',
      gradient: 'from-rose-50/50 via-amber-50/20 to-transparent',
      border: 'border-rose-100',
      badge: 'text-rose-700 bg-rose-50 border-rose-100',
    },
    header: {
      logoText: 'Amor à Pele',
      contactPhone: '(11) 97777-5678',
      contactLabel: 'Agendamentos e Dúvidas',
      ctaText: 'Resgatar Minha Avaliação',
    },
    hero: {
      badgeText: '✨ TRATAMENTOS SEGUROS COM EQUIPE BIOMÉDICA ESPECIALIZADA',
      title: 'Sua Melhor Versão com Resultados Reais Visíveis na Primeira Sessão',
      subtitle: 'Protocolos personalizados para gordura localizada, rejuvenescimento facial, celulite e harmonização. Resgate sua autoestima com segurança médica.',
      benefits: [
        'Avaliação corporal e facial detalhada 100% gratuita',
        'Procedimentos executados por biomédicas experientes',
        'Tecnologias de ponta com selo de aprovação Anvisa',
        'Resultados cientificamente comprovados e naturais',
      ],
      ctaText: 'Agendar Avaliação Gratuita',
      microcopy: '💖 Vagas semanais limitadas para o protocolo gratuito',
      imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
    },
    servicesSection: {
      sectionTitle: 'Protocolos Mais Procurados',
      sectionSubtitle: 'Desenvolvemos soluções integradas que combinam tecnologia e cuidado com o seu corpo.',
      services: [
        {
          title: 'Criolipólise e Lipo sem Cortes',
          description: 'Tratamentos de quebra de gordura localizada por resfriamento de precisão e ondas ultrassônicas, reduzindo até 40% da gordura.',
          iconName: 'Sparkles',
        },
        {
          title: 'Harmonização e Preenchimento',
          description: 'Aplicação sutil de ácido hialurônico e toxina botulínica para suavizar rugas profundas, definir contorno e devolver o volume natural.',
          iconName: 'Activity',
        },
        {
          title: 'Bioestimuladores de Colágeno',
          description: 'Injeção de substâncias que estimulam a produção natural de colágeno do seu próprio corpo, tratando a flacidez em profundidade.',
          iconName: 'Flame',
        },
        {
          title: 'Fios de Sustentação de PDO',
          description: 'Procedimento minimamente invasivo que traciona a pele suavemente, garantindo efeito lifting imediato sem cirurgias.',
          iconName: 'TrendingUp',
        },
      ],
      benefitsTitle: 'Por que Cuidar de Você Conosco?',
      benefitsSubtitle: 'Sua saúde e beleza são tratadas com responsabilidade clínica e afeto.',
      benefits: [
        {
          title: 'Diagnóstico Individual',
          description: 'Não vendemos pacotes prontos. Analisamos seu biotipo, hábitos e objetivos para criar um protocolo exclusivo para você.',
          iconName: 'FileCheck2',
        },
        {
          title: 'Equipamentos Próprios de Ponta',
          description: 'Não alugamos máquinas de terceiros. Mantemos equipamentos próprios calibrados regularmente para garantir segurança máxima.',
          iconName: 'Heart',
        },
        {
          title: 'Acompanhamento Contínuo',
          description: 'Nosso cuidado não termina na sessão. Mantemos suporte pós-procedimento aberto para tirar qualquer dúvida imediatamente.',
          iconName: 'UserCheck',
        },
      ],
    },
    teamSection: {
      sectionTitle: 'Sua Especialista',
      sectionSubtitle: 'Profissionais dedicadas à sua saúde estética e bem-estar integral.',
      teamName: 'Dra. Amanda Valente',
      teamRole: 'Biomédica Esteta - CRBM 45.123',
      teamBio: 'Especialista em Harmonização Facial e Rejuvenescimento Térmico pela Sociedade Brasileira de Biomedicina Estética. Amanda une ciência médica e sensibilidade artística para realçar a beleza única de cada paciente de maneira natural.',
      teamImageUrl: 'https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=400',
      faqTitle: 'Perguntas Frequentes',
      faqSubtitle: 'Tiramos todas as suas dúvidas clínicas antes do atendimento.',
      faqs: [
        {
          question: 'Como funciona a avaliação gratuita?',
          answer: 'Na avaliação, analisamos as queixas, estrutura de pele e gordura localizada com scanner clínico. Traçamos o planejamento detalhado e valores, sem qualquer obrigação de compra.',
        },
        {
          question: 'Os procedimentos causam dor?',
          answer: 'Nossa prioridade é o seu conforto. Utilizamos anestésicos tópicos de alta eficácia ou injetáveis locais, além de resfriamento da pele na hora da aplicação para amenizar qualquer incômodo.',
        },
        {
          question: 'Em quanto tempo vejo os resultados dos bioestimuladores?',
          answer: 'O estímulo de colágeno começa logo após a aplicação, com os resultados mais visíveis aparecendo a partir de 30 a 45 dias, melhorando progressivamente em até 6 meses.',
        },
        {
          question: 'Quais cuidados devo ter após a aplicação do botox?',
          answer: 'Recomenda-se não deitar nas primeiras 4 horas, evitar exercícios físicos intensos no dia da aplicação e não massagear a região tratada para garantir o resultado uniforme.',
        },
      ],
      ctaTitle: 'Dê o primeiro passo rumo à autoestima renovada!',
      ctaSubtitle: 'Clique no botão abaixo para conversar com nossa recepção e escolher o melhor dia e horário para sua consulta avaliativa.',
      ctaButtonText: 'Quero Agendar Avaliação Grátis',
    },
  },
  reformas: {
    id: 'reformas',
    name: 'Reformas & Serviços Residenciais',
    category: 'Manutenção e Construção',
    themeColor: {
      primary: 'bg-orange-600',
      hover: 'hover:bg-orange-700',
      text: 'text-orange-600',
      accent: 'bg-orange-50/50',
      gradient: 'from-orange-50/50 via-amber-50/20 to-transparent',
      border: 'border-orange-100',
      badge: 'text-orange-700 bg-orange-50 border-orange-100',
    },
    header: {
      logoText: 'ReformaPrática',
      contactPhone: '(11) 96666-8765',
      contactLabel: 'Orçamentos Urgentes',
      ctaText: 'Solicitar Orçamento Grátis',
    },
    hero: {
      badgeText: '🛠️ PROFISSIONAIS VERIFICADOS COM SEGURO RESPONSABILIDADE CIVIL',
      title: 'Sua Reforma ou Reparo Entregue Sem Dor de Cabeça e Dentro do Prazo!',
      subtitle: 'Pintura residencial, elétrica, encanamento e montagens executadas por profissionais qualificados e confiáveis. Garantia de entrega no prazo acordado.',
      benefits: [
        'Preço justo fechado em contrato (sem sustos no final)',
        'Compromisso contratual com o prazo de entrega',
        'Profissionais de confiança com antecedentes criminais checados',
        'Ambiente sempre organizado e limpo no final de cada dia',
      ],
      ctaText: 'Fazer Orçamento pelo WhatsApp',
      microcopy: '📋 Resposta detalhada com cronograma em até 30 minutos',
      imageUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800',
    },
    servicesSection: {
      sectionTitle: 'Soluções Completas de Reparo e Obra',
      sectionSubtitle: 'Do pequeno conserto à reforma completa de apartamentos ou escritórios corporativos.',
      services: [
        {
          title: 'Pintura de Alto Padrão',
          description: 'Pintura de paredes, tetos, portas e texturas. Preparação minuciosa com aplicação de massa corrida, lixamento sem poeira e tintas laváveis de ponta.',
          iconName: 'Paintbrush',
        },
        {
          title: 'Instalações Elétricas',
          description: 'Troca de fiação, quadros de disjuntores, instalação de luminárias, tomadas adicionais, ventiladores de teto e ar-condicionado de forma segura.',
          iconName: 'Zap',
        },
        {
          title: 'Encanamento e Hidráulica',
          description: 'Detecção de vazamentos invisíveis, instalação de torneiras gourmet, chuveiros modernos, vasos sanitários, pias e tubulação geral de água quente/fria.',
          iconName: 'Droplet',
        },
        {
          title: 'Pequenos Reparos (Marido de Aluguel)',
          description: 'Fixação de prateleiras, cortinas, painéis de TV, trincas de parede, fechaduras, rodapés e montagem rápida de móveis residenciais.',
          iconName: 'Wrench',
        },
      ],
      benefitsTitle: 'O Jeito Diferente de Reformar',
      benefitsSubtitle: 'Acabamos com o fantasma de obras intermináveis e orçamentos estourados.',
      benefits: [
        {
          title: 'Contrato de Prazo Fixo',
          description: 'Se a obra atrasar por nossa responsabilidade, pagamos multa de 1% do valor do contrato para cada dia de atraso.',
          iconName: 'FileText',
        },
        {
          title: 'Seguro de Sinistros',
          description: 'Sua casa protegida. Possuímos seguro contra quebras ou sinistros ocorridos durante a execução dos serviços contratados.',
          iconName: 'ShieldAlert',
        },
        {
          title: 'Tudo Limpo na Entrega',
          description: 'Sua única tarefa é entrar e desfrutar do espaço renovado. Nossa equipe faz uma faxina pesada pós-obra antes da entrega.',
          iconName: 'Sparkles',
        },
      ],
    },
    teamSection: {
      sectionTitle: 'Seu Encarregado',
      sectionSubtitle: 'Profissionais experientes cuidando de cada detalhe do seu projeto.',
      teamName: 'Marcos de Oliveira',
      teamRole: 'Engenheiro Civil e Coordenador de Equipes',
      teamBio: 'Graduado pela Escola de Engenharia Mackenzie com 10 anos de experiência em reformas e gerenciamento de equipes de acabamento fino. Marcos assegura que todos os profissionais cumpram rigorosamente as normas técnicas de segurança e prazos.',
      teamImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      faqTitle: 'Dúvidas Sobre Obras',
      faqSubtitle: 'Tudo o que você precisa saber antes de bater o martelo.',
      faqs: [
        {
          question: 'Como funciona a cobrança do orçamento?',
          answer: 'Não cobramos para fazer estimativas preliminares via WhatsApp! Enviamos uma proposta com base em fotos, vídeos e medidas passadas pelo cliente de forma rápida.',
        },
        {
          question: 'Os profissionais são de confiança para trabalhar na minha casa?',
          answer: '100% de confiança. Todos os nossos funcionários passam por rigoroso crivo de seleção técnica, verificação de referências anteriores e checagem de antecedentes criminais.',
        },
        {
          question: 'Quem compra o material de construção/pintura?',
          answer: 'O cliente pode optar por comprar por conta própria ou deixar que nossa equipe compre com desconto direto de distribuidora e fature no valor final, agilizando o processo.',
        },
        {
          question: 'Quais as formas de parcelamento da obra?',
          answer: 'Oferecemos parcelamento facilitado em até 12x no cartão de crédito, ou pagamento parcelado de acordo com a entrega das etapas da obra (Sinal + Fases concluidas).',
        },
      ],
      ctaTitle: 'Chega de conviver com aquela lâmpada queimada ou gesso caindo!',
      ctaSubtitle: 'Toque abaixo para falar direto com nossa central técnica e agendar sua manutenção residencial rápida hoje mesmo.',
      ctaButtonText: 'Pedir Orçamento Expresso',
    },
  },
  contabilidade: {
    id: 'contabilidade',
    name: 'Contabilidade Inteligente',
    category: 'Gestão Tributária',
    themeColor: {
      primary: 'bg-indigo-600',
      hover: 'hover:bg-indigo-700',
      text: 'text-indigo-600',
      accent: 'bg-indigo-50/50',
      gradient: 'from-indigo-50/50 via-slate-50/20 to-transparent',
      border: 'border-indigo-100',
      badge: 'text-indigo-700 bg-indigo-50 border-indigo-100',
    },
    header: {
      logoText: 'ContabilidadeDigital',
      contactPhone: '(11) 95555-4321',
      contactLabel: 'Atendimento e Abertura',
      ctaText: 'Falar com Contador',
    },
    hero: {
      badgeText: '📊 ECONOMIA COMPROVADA - RESPOSTAS TÉCNICAS EM ATÉ 15 MINUTOS',
      title: 'Reduza Seus Impostos Mensais Legalmente e Fuja do Leão da Receita!',
      subtitle: 'Contabilidade consultiva ágil para Micro, Pequenas e Médias Empresas. Abra seu CNPJ de graça hoje e pare de pagar impostos acima do que deveria.',
      benefits: [
        'Abertura de empresa grátis (você só paga as taxas obrigatórias da junta)',
        'Redução média de até 34% no imposto unificado da sua empresa',
        'Gerente de contas humano dedicado exclusivamente para seu negócio',
        'Emissão de notas fiscais e relatórios em cliques fáceis pelo app',
      ],
      ctaText: 'Reduzir Meus Impostos Agora',
      microcopy: '📈 Atendimento humanizado e sem robôs respondendo',
      imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    },
    servicesSection: {
      sectionTitle: 'Soluções Contábeis de Alta Performance',
      sectionSubtitle: 'Tiramos o peso da burocracia das suas costas para você focar no crescimento das vendas.',
      services: [
        {
          title: 'Planejamento Tributário',
          description: 'Análise profunda do faturamento da empresa para escolher o regime tributário ideal (Simples Nacional, Lucro Presumido ou Real) gerando economia real de taxas.',
          iconName: 'Scale',
        },
        {
          title: 'Abertura de CNPJ sem Complicação',
          description: 'Preparamos o contrato social, fazemos o registro na junta comercial e liberamos o seu CNPJ em tempo recorde sem cobrar honorários por isso.',
          iconName: 'Briefcase',
        },
        {
          title: 'Departamento Pessoal e Folha',
          description: 'Gestão completa de admissões, demissões, cálculo de pró-labore, folha de pagamento de funcionários, eSocial e recolhimento de impostos sem falhas.',
          iconName: 'Users',
        },
        {
          title: 'Regularização de Pendências',
          description: 'Apoio na declaração anual de MEI, parcelamento de débitos tributários em atraso, emissão de certidões negativas e retirada de restrições do CNPJ.',
          iconName: 'BadgeAlert',
        },
      ],
      benefitsTitle: 'O Fim da Burocracia Contábil',
      benefitsSubtitle: 'A facilidade de um sistema digital com a segurança de contadores humanos especialistas.',
      benefits: [
        {
          title: 'Contador Dedicado',
          description: 'Nada de tickets sem fim ou robôs de atendimento. Você terá o celular direto do WhatsApp do seu contador parceiro.',
          iconName: 'PhoneCall',
        },
        {
          title: 'Plataforma Intuitiva',
          description: 'Um aplicativo simples para gerenciar guias de imposto, enviar documentos fiscais e consultar seus demonstrativos de forma ágil.',
          iconName: 'Smartphone',
        },
        {
          title: 'Relatório de Lucratividade',
          description: 'Mensalmente enviamos um balancete simples com dicas práticas de como gerenciar melhor o seu fluxo de caixa corporativo.',
          iconName: 'PieChart',
        },
      ],
    },
    teamSection: {
      sectionTitle: 'Sua Consultora',
      sectionSubtitle: 'Profissionais capacitados para guiar as finanças da sua empresa com responsabilidade.',
      teamName: 'Juliana Vasconcelos, CRC/SP',
      teamRole: 'Fundadora e Contadora Sênior',
      teamBio: 'Graduada em Ciências Contábeis e Controladoria pela PUC-SP, Juliana possui 11 anos de experiência auxiliando startups e pequenas empresas de serviços e e-commerce a se regularizarem e pagarem o mínimo de impostos exigido pela lei.',
      teamImageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
      faqTitle: 'Dúvidas Contábeis',
      faqSubtitle: 'Tudo o que você precisa saber para se regularizar de vez.',
      faqs: [
        {
          question: 'Como vocês conseguem reduzir meus impostos de forma legal?',
          answer: 'Por meio do Planejamento Tributário. Analisamos se a sua empresa se enquadra melhor no fator R do Simples Nacional ou Lucro Presumido, reduzindo a alíquota de ISS e IRPJ conforme as isenções do seu código de serviço.',
        },
        {
          question: 'Qual o prazo médio para abrir uma empresa?',
          answer: 'Atualmente, o processo de abertura de CNPJ na junta comercial, receita federal e prefeitura leva em média de 3 a 7 dias úteis.',
        },
        {
          question: 'Como funciona a transição do meu contador antigo para vocês?',
          answer: 'Nós cuidamos de tudo. Entramos em contato direto com o seu antigo contador, solicitamos a transferência de custódia e assumimos todos os livros fiscais e históricos sem custo extra.',
        },
        {
          question: 'Vocês atendem MEI?',
          answer: 'Sim, atendemos MEI desde a declaração anual, emissão de guias DAS, desenquadramento para microempresa e contratação do primeiro funcionário registrado.',
        },
      ],
      ctaTitle: 'Sua empresa está pagando impostos de forma errada e desnecessária?',
      ctaSubtitle: 'Toque no botão para fazer um diagnóstico fiscal gratuito com nosso especialista e descubra se há dinheiro parado no seu caixa.',
      ctaButtonText: 'Quero Diagnóstico Fiscal Grátis',
    },
  },
};
