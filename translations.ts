
import { Language, TranslationSchema } from './types';

export const translations: Record<Language, TranslationSchema> = {
  pt: {
    hero: {
      badge: "Process Activation | TAG08",
      title: "Ativação, ensino aplicado",
      titleAccent: "e governança da execução.",
      description: "O verdadeiro ganho acontece quando a estrutura é ensinada corretamente, aplicada no dia a dia, acompanhada de perto e ajustada continuamente à realidade da operação.",
      bullets: [
        "Transforme processos estruturados em aprendizado aplicado.",
        "Instale um método operacional ensinável e sustentável.",
        "Conduza a adoção com treinamento, acompanhamento e ajustes incrementais.",
        "Reduza improvisos e consolide um padrão de execução consistente."
      ],
      cta: "Agendar conversa",
      ctaMicrocopy: "Conversa de qualificação para entender seu cenário, confirmar pré-requisito e indicar o melhor caminho.",
      ctaSecondary: "Entender como funciona",
      limited: "Sem improvisos. Apenas método."
    },
    navbar: {
      diagnosis: "Agendar conversa",
      free: "Sem compromisso",
      menu: {
        desafio: "Desafio",
        ativacao: "Ativação",
        pilares: "Pilares",
        ciclo: "Ciclo",
        faq: "FAQ",
      }
    },
    problem: {
      label: "O desafio pós-estruturação",
      title: "Processos bem definidos não garantem execução.",
      description: "Após a fase de diagnóstico e modelagem, a estrutura existe, mas não consegue se sustentar na rotina. O Process Activation evita que ela vire apenas documentação.",
      items: [
        "Processos bem definidos, mas pouco utilizados.",
        "Dificuldade das equipes em se adaptar.",
        "Sobrecarga da liderança para garantir execução.",
        "Ausência de método claro para ensinar e sustentar o novo modelo.",
        "Perda gradual da disciplina operacional."
      ],
      cards: {
        posts: "Processos esquecidos",
        leads: "Equipes desconectadas",
        money: "Liderança sobrecarregada",
        brand: "Disciplina perdida",
      }
    },
    pillars: {
      title: "Os 4 Pilares da Entrega",
      subtitle: "Uma solução completa e integrada para sua consolidação digital.",
      items: {
        strategy: { title: "Planejamento Estratégico", desc: "Definição de canais, personas, linha editorial e cronograma de ações trimestrais focado em conversão." },
        content: { title: "Produção de Conteúdo", desc: "Criação de criativos para redes sociais e anúncios, mantendo o padrão visual premium da sua marca." },
        ads: { title: "Gestão de Tráfego Pago", desc: "Configuração e otimização diária de campanhas em Meta Ads e Google Ads para maximizar o ROI." },
        analysis: { title: "Análise e Reporting", desc: "Dashboard em tempo real e reuniões mensais de alinhamento com especialistas de marketing." },
      }
    },
    faq: {
      title: "Perguntas Frequentes",
      subtitle: "FAQ — Esclareça dúvidas sobre o Process Activation",
      items: [
        { question: "O Process Activation substitui o Process Intelligence?", answer: "TAG08 é condicionado à contratação prévia do Process Intelligence." },
        { question: "Esse serviço redesenha processos ou faz novo diagnóstico?", answer: "Não. O serviço não redesenha processos, não realiza novo diagnóstico e não substitui a fase de estruturação." },
        { question: "A TAG08 executa a operação no lugar da equipe?", answer: "Não. O Process Activation não contempla execução direta das atividades operacionais, nem substitui funções internas de gestão, coordenação ou operação." },
        { question: "Como funciona o ciclo mensal na prática?", answer: "Todo mês existe um ciclo de construção/evolução do método, definição da jornada do mês, treinamentos especializados, materiais de apoio, acompanhamento da execução real e ajustes incrementais com base no aprendizado do período." },
        { question: "O que é o FIM?", answer: "É o Framework de Implementação do Método: a estrutura mensal que organiza construção/refinamento do método, jornada de aplicação, conteúdo programático e priorização estratégica conforme a realidade do negócio." },
        { question: "Onde o SEBRAE entra nesse serviço?", answer: "Como complemento estratégico para viabilizar materiais educacionais/metodológicos e ativos didáticos. Não cobre acompanhamento mensal, construção do método, treinamentos conduzidos pela TAG08 nem governança da execução." },
        { question: "O investimento mensal inclui projetos via SEBRAE?", answer: "Não. Projetos incentivados têm orçamento, escopo e prazos próprios e são tratados de forma independente do investimento mensal." },
        { question: "O que pode impactar o ritmo das entregas?", answer: "A ausência ou atraso de participação da liderança, disponibilidade das equipes, aplicação interna do método e fornecimento de insumos pode impactar o ritmo do plano de trabalho e das entregas." },
        { question: "Em quanto tempo a equipe começa a aplicar o método?", answer: "O serviço trabalha com fases de método ensinável (semanas 1–2) e ativação prática (semanas 3–6), mas o ritmo real depende da maturidade da equipe, do momento do negócio e do engajamento interno." }
      ]
    },
    cta: {
      title: "Se a estrutura já existe, o próximo passo é adoção com método.",
      desc: "Agende uma conversa para validar o pré-requisito, entender seu momento operacional e confirmar se o Process Activation é o encaixe correto para sua fase atual.",
      button: "Agendar conversa",
      disclaimer: "Ao iniciar o contato, você autoriza a TAG08 a tratar seus dados para fins de diagnóstico comercial conforme nossa política de privacidade.",
      urgency: "Sem compromisso. O objetivo é mapear cenário e alinhar expectativas com clareza."
    },
    cookie: {
      title: "Privacidade & Dados",
      desc: "Utilizamos cookies para otimizar sua experiência e analisar nosso tráfego.",
      accept: "Aceitar",
      policy: "Política de Privacidade",
    },
    privacy: {
      title: "Política de Privacidade",
      close: "Fechar",
      intro: "A TAG08 Studio respeita sua privacidade e se compromete a proteger seus dados pessoais.",
      sections: {
        data: { title: "Coleta de Dados", text: "Coletamos informações básicas de contato (nome, e-mail, telefone) apenas quando você inicia voluntariamente uma consultoria ou contato via WhatsApp." },
        cookies: { title: "Uso de Cookies", text: "Utilizamos cookies técnicos para garantir o funcionamento do site e cookies analíticos (Google Analytics) para entender como melhorar nossa entrega de conteúdo." },
        rights: { title: "Seus Direitos", text: "Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados a qualquer momento, conforme previsto na LGPD." },
        security: { title: "Segurança", text: "Implementamos protocolos de criptografia e acesso restrito para garantir que suas informações estratégicas nunca sejam compartilhadas com terceiros sem autorização." }
      }
    },
    cookiePolicy: {
      title: "Política de Cookies",
      intro: "Esta política explica como a TAG08 utiliza cookies para melhorar sua navegação e análise de performance.",
      sections: {
        necessary: { title: "Cookies Necessários", text: "Essenciais para o funcionamento básico do site, como navegação em páginas e acesso a áreas seguras. O site não pode funcionar corretamente sem eles." },
        analytical: { title: "Cookies de Desempenho", text: "Ajudam-nos a entender como os visitantes interagem com o site, coletando e reportando informações de forma anônima via Google Analytics." },
        marketing: { title: "Cookies de Marketing", text: "Utilizados para rastrear visitantes em sites. A intenção é exibir anúncios relevantes e envolventes para o usuário individual." },
        management: { title: "Gestão de Preferências", text: "Você pode gerenciar ou desativar cookies através das configurações do seu navegador a qualquer momento. Note que a desativação pode afetar sua experiência no site." }
      }
    }
  },
  en: {
    hero: {
      badge: "Process Activation | TAG08",
      title: "Activation, applied learning",
      titleAccent: "and execution governance.",
      description: "Real gain happens when the structure is taught correctly, applied daily, closely monitored, and continuously adjusted to the operation's reality.",
      bullets: [
        "Turn structured processes into applied learning.",
        "Install a teachable and sustainable operational method.",
        "Lead adoption with training, follow-up, and incremental adjustments.",
        "Cut improvisation and cement a consistent execution standard."
      ],
      cta: "Schedule a conversation",
      ctaMicrocopy: "Qualifying conversation to understand your scenario, confirm prerequisites, and indicate the best path.",
      ctaSecondary: "Learn how it works",
      limited: "No improvisation. Just method."
    },
    navbar: {
      diagnosis: "Schedule conversation",
      free: "No strings",
      menu: {
        desafio: "Challenge",
        ativacao: "Activation",
        pilares: "Pillars",
        ciclo: "Cycle",
        faq: "FAQ",
      }
    },
    problem: {
      label: "The post-structuring challenge",
      title: "Well-defined processes don't guarantee execution.",
      description: "After the diagnosis and modeling phase, the structure exists but doesn't take hold in the routine. Process Activation prevents the created structure from becoming mere documentation.",
      items: [
        "Well-defined processes but little use.",
        "Teams struggle to adapt.",
        "Leadership overloaded to ensure execution.",
        "No clear method to teach and sustain the new model.",
        "Gradual loss of operational discipline."
      ],
      cards: {
        posts: "Unused Processes",
        leads: "Misaligned Teams",
        money: "Overwhelmed Leadership",
        brand: "Discipline Drift",
      }
    },
    pillars: {
      title: "The 4 Pillars of Delivery",
      subtitle: "A complete and integrated solution for your digital consolidation.",
      items: {
        strategy: { title: "Strategic Planning", desc: "Definition of channels, personas, editorial line, and quarterly action schedule focused on conversion." },
        content: { title: "Content Production", desc: "Creation of creative assets for social media and ads, maintaining your brand's premium visual standard." },
        ads: { title: "Paid Media Management", desc: "Daily configuration and optimization of Meta Ads and Google Ads campaigns to maximize ROI." },
        analysis: { title: "Analysis & Reporting", desc: "Real-time dashboard and monthly alignment meetings with marketing specialists." },
      }
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "FAQ — Clarify doubts about Process Activation",
      items: [
        { question: "Does Process Activation replace Process Intelligence?", answer: "No. Process Activation depends on the prior contracting of Process Intelligence; it exists to activate, teach, and sustain the structure already built." },
        { question: "Does this service redesign processes or run a new diagnosis?", answer: "No. The service does not redesign processes, does not conduct a new diagnosis, and does not replace the structuring phase." },
        { question: "Does TAG08 run the operation instead of the team?", answer: "No. Process Activation does not include the direct execution of operational activities, nor does it replace internal management, coordination, or operational roles." },
        { question: "How does the monthly cycle work in practice?", answer: "Every month there is a cycle of method construction/evolution, defining the month's journey, specialized training, supporting materials, practical execution monitoring, and incremental adjustments based on the period's learning." },
        { question: "What is the FIM?", answer: "The Framework of Implementation of the Method: the monthly structure that organizes method construction/refinement, application journey, programmatic content, and strategic prioritization according to the business reality." },
        { question: "Where does SEBRAE fit into this service?", answer: "As a strategic complement to enable educational/methodological materials and didactic assets. It does not cover monthly follow-up, method construction, trainings led by TAG08, or execution governance." },
        { question: "Does the monthly investment include SEBRAE projects?", answer: "No. Incentivized projects have their own budget, scope, and deadlines and are treated independently from the monthly investment." },
        { question: "What can impact the delivery pace?", answer: "Lack or delay of leadership participation, team availability, internal application of the method, and provision of inputs can impact the work plan and delivery pace." },
        { question: "How quickly does the team start applying the method?", answer: "The service works with phases of teachable method (weeks 1–2) and practical activation (weeks 3–6), but the real pace depends on the team's maturity, the business moment, and internal engagement." }
      ]
    },
    cta: {
      title: "If the structure already exists, the next step is adoption with method.",
      desc: "Schedule a conversation to validate the prerequisite, understand your operational moment, and confirm if Process Activation is the right fit for your current phase.",
      button: "Schedule a conversation",
      disclaimer: "By starting contact, you authorize TAG08 to process your data for commercial diagnostics according to our privacy policy.",
      urgency: "No commitment. The goal is to map the scenario and align expectations with clarity."
    },
    cookie: {
      title: "Privacy & Data",
      desc: "We use cookies to optimize your experience and analyze our traffic.",
      accept: "Accept",
      policy: "Privacy Policy",
    },
    privacy: {
      title: "Privacy Policy",
      close: "Close",
      intro: "TAG08 Studio respects your privacy and is committed to protecting your personal data.",
      sections: {
        data: { title: "Data Collection", text: "We collect basic contact information (name, email, phone) only when you voluntarily start a consultation or contact via WhatsApp." },
        cookies: { title: "Use of Cookies", text: "We use technical cookies to ensure site functionality and analytical cookies (Google Analytics) to understand how to improve our content delivery." },
        rights: { title: "Your Rights", text: "You have the right to access, correct, or request the deletion of your data at any time, as provided by GDPR." },
        security: { title: "Security", text: "We implement encryption protocols and restricted access to ensure your strategic information is never shared without authorization." }
      }
    },
    cookiePolicy: {
      title: "Cookie Policy",
      intro: "This policy explains how TAG08 uses cookies to improve your browsing experience and performance analysis.",
      sections: {
        necessary: { title: "Necessary Cookies", text: "Essential for the basic functioning of the site, such as page navigation and access to secure areas. The site cannot function properly without them." },
        analytical: { title: "Performance Cookies", text: "Help us understand how visitors interact with the site by collecting and reporting information anonymously via Google Analytics." },
        marketing: { title: "Marketing Cookies", text: "Used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user." },
        management: { title: "Preference Management", text: "You can manage or disable cookies through your browser settings at any time. Note that disabling them may affect your experience on the site." }
      }
    }
  },
  es: {
    hero: {
      badge: "Process Activation | TAG08",
      title: "Activación, aprendizaje aplicado",
      titleAccent: "y gobernanza de la ejecución.",
      description: "La verdadera ganancia sucede cuando la estructura se enseña correctamente, se aplica a diario, se acompaña de cerca y se ajusta continuamente a la realidad de la operación.",
      bullets: [
        "Transforma procesos estructurados en aprendizaje aplicado.",
        "Instala un método operacional enseñable y sostenible.",
        "Conduce la adopción con entrenamiento, acompañamiento y ajustes incrementales.",
        "Reduce improvisaciones y consolida un estándar de ejecución consistente."
      ],
      cta: "Agendar conversación",
      ctaMicrocopy: "Conversación de calificación para entender tu escenario, confirmar el prerequisito e indicar el mejor camino.",
      ctaSecondary: "Entender cómo funciona",
      limited: "Sin improvisaciones. Solo método."
    },
    navbar: {
      diagnosis: "Agendar conversación",
      free: "Sin compromiso",
      menu: {
        desafio: "Desafío",
        ativacao: "Activación",
        pilares: "Pilares",
        ciclo: "Ciclo",
        faq: "FAQ",
      }
    },
    problem: {
      label: "El desafío post-estructuración",
      title: "Procesos bien definidos no garantizan ejecución.",
      description: "Después del diagnóstico y la modelación, la estructura existe pero no se sostiene en la rutina. Process Activation evita que esa estructura se convierta en mera documentación.",
      items: [
        "Procesos bien definidos, pero poco utilizados.",
        "Dificultad para que los equipos se adapten.",
        "Sobrecarga de la dirección para asegurar la ejecución.",
        "Falta de método claro para enseñar y sostener el nuevo modelo.",
        "Pérdida gradual de la disciplina operativa."
      ],
      cards: {
        posts: "Procesos olvidados",
        leads: "Equipos desconectados",
        money: "Dirección sobrecargada",
        brand: "Disciplina perdida",
      }
    },
    pillars: {
      title: "Los 4 Pilares de la Entrega",
      subtitle: "Una solución completa e integrada para su consolidación digital.",
      items: {
        strategy: { title: "Planeación Estratégica", desc: "Definição de canais, personas, linha editorial e cronograma de ações trimestrais focado em conversão." },
        content: { title: "Producción de Conteúdo", desc: "Creación de creativos para redes sociales y anuncios, manteniendo el estándar visual premium de su marca." },
        ads: { title: "Gestión de Tráfico Pago", desc: "Configuración y optimización diaria de campañas en Meta Ads y Google Ads para maximizar o ROI." },
        analysis: { title: "Análise e Reportes", desc: "Dashboard em tempo real e reuniões mensais de alinhamento com especialistas de marketing." },
      }
    },
    faq: {
      title: "Preguntas frecuentes",
      subtitle: "FAQ — Aclara dudas sobre Process Activation",
      items: [
        { question: "¿Process Activation sustituye a Process Intelligence?", answer: "No. Process Activation depende de la contratación previa de Process Intelligence; existe para activar, enseñar y sostener la estructura ya construida." },
        { question: "¿Este servicio rediseña procesos o realiza un nuevo diagnóstico?", answer: "No. El servicio no rediseña procesos, no hace un nuevo diagnóstico y no reemplaza la fase de estructuración." },
        { question: "¿TAG08 ejecuta la operación en lugar del equipo?", answer: "No. Process Activation no contempla la ejecución directa de actividades operativas, ni reemplaza funciones internas de gestión, coordinación u operación." },
        { question: "¿Cómo funciona el ciclo mensual en la práctica?", answer: "Cada mes hay un ciclo de construcción/evolución del método, definición del recorrido del mes, entrenamientos especializados, materiales de apoyo, seguimiento de la ejecución práctica y ajustes incrementales según el aprendizaje del periodo." },
        { question: "¿Qué es el FIM?", answer: "Es el Framework de Implementación del Método: la estructura mensual que organiza la construcción/afinamiento del método, la jornada de aplicación, el contenido programático y la priorización estratégica según la realidad del negocio." },
        { question: "¿Dónde entra el SEBRAE en este servicio?", answer: "Como complemento estratégico para viabilizar materiales educacionales/metodológicos y activos didácticos. No cubre acompañamiento mensual, construcción del método, entrenamientos dirigidos por TAG08 ni gobernanza de la ejecución." },
        { question: "¿El inversión mensual incluye proyectos del SEBRAE?", answer: "No. Los proyectos incentivados tienen presupuesto, alcance y plazos propios y se tratan de forma independiente a la inversión mensual." },
        { question: "¿Qué puede impactar el ritmo de las entregas?", answer: "La ausencia o demora en la participación de liderazgo, disponibilidad de equipos, aplicación interna del método y suministro de insumos puede impactar el ritmo del plan de trabajo y las entregas." },
        { question: "¿En cuánto tiempo el equipo empieza a aplicar el método?", answer: "El servicio trabaja con fases de método enseñable (semanas 1–2) y activación práctica (semanas 3–6), pero el ritmo real depende de la madurez del equipo, del momento del negocio y del compromiso interno." }
      ]
    },
    cta: {
      title: "Si la estructura ya existe, el siguiente paso es la adopción con método.",
      desc: "Agenda una conversación para validar el prerequisito, entender tu momento operacional y confirmar si Process Activation es el encaje correcto para tu fase actual.",
      button: "Agendar conversación",
      disclaimer: "Al iniciar el contacto, autorizas a TAG08 a tratar tus datos para diagnóstico comercial según nuestra política de privacidad.",
      urgency: "Sin compromiso. El objetivo es mapear el escenario y alinear expectativas con claridad."
    },
    cookie: {
      title: "Privacidad y Datos",
      desc: "Utilizamos cookies para optimizar su experiencia e analizar nuestro tráfico.",
      accept: "Aceptar",
      policy: "Política de Privacidad",
    },
    privacy: {
      title: "Política de Privacidad",
      close: "Cerrar",
      intro: "TAG08 Studio respeta su privacidad y se compromete a proteger sus datos personales.",
      sections: {
        data: { title: "Recopilación de Datos", text: "Recopilamos información básica de contacto (nombre, email, teléfono) solo cuando inicia voluntariamente una consultoría o contacto vía WhatsApp." },
        cookies: { title: "Uso de Cookies", text: "Utilizamos cookies técnicas para garantizar el funcionamiento del sitio y cookies analíticas (Google Analytics) para entender cómo mejorar nuestra entrega de contenido." },
        rights: { title: "Sus Derechos", text: "Tiene derecho a acceder, corregir o solicitar la eliminación de sus datos en cualquier momento, según lo previsto en las leyes de protección de datos." },
        security: { title: "Seguridad", text: "Implementamos protocolos de cifrado y acceso restringido para garantizar que su información estratégica nunca se comparta con terceros sin autorización." }
      }
    },
    cookiePolicy: {
      title: "Política de Cookies",
      intro: "Esta política explica cómo TAG08 utiliza cookies para mejorar su experiencia de navegación y análisis de rendimiento.",
      sections: {
        necessary: { title: "Cookies Necesarias", text: "Esenciales para el funcionamiento básico del sitio, como la navegación por páginas y el acceso a áreas seguras. El sitio no puede funcionar correctamente sin ellas." },
        analytical: { title: "Cookies de Rendimiento", text: "Nos ayudan a entender cómo los visitantes interactúan con el sitio mediante la recopilación y el reporte de información de forma anônima a través de Google Analytics." },
        marketing: { title: "Cookies de Marketing", text: "Se utilizan para rastrear a los visitantes en los sitios web. La intención es mostrar anuncios que sean relevantes y atractivos para el usuario individual." },
        management: { title: "Gestão de Preferências", text: "Puede gestionar o desactivar as cookies a través de la configuración de su navegador en cualquier momento. Tenga en cuenta que desactivarlas puede afectar a su experiencia en el sitio." }
      }
    }
  },
  fr: {
    hero: {
      badge: "Process Activation | TAG08",
      title: "Activation, apprentissage appliqué",
      titleAccent: "et gouvernance de l'exécution.",
      description: "Le vrai gain arrive lorsque la structure est enseignée correctement, appliquée au quotidien, accompagnée de près et ajustée en continu à la réalité de l'opération.",
      bullets: [
        "Transformez des processus structurés en apprentissage appliqué.",
        "Installez une méthode opérationnelle enseignable et durable.",
        "Conduisez l'adoption avec formation, accompagnement et ajustements progressifs.",
        "Réduisez les improvisations et consolidez un standard d'exécution cohérent."
      ],
      cta: "Planifier une conversation",
      ctaMicrocopy: "Conversation de qualification pour comprendre votre contexte, confirmer le prérequis et indiquer la meilleure voie.",
      ctaSecondary: "Comprendre le fonctionnement",
      limited: "Pas d'improvisations. Juste la méthode."
    },
    navbar: {
      diagnosis: "Planifier une conversation",
      free: "Sans engagement",
      menu: {
        desafio: "Défi",
        ativacao: "Activation",
        pilares: "Piliers",
        ciclo: "Cycle",
        faq: "FAQ",
      }
    },
    problem: {
      label: "Le défi post-structuration",
      title: "Des processus bien définis ne garantissent pas l'exécution.",
      description: "Après la phase de diagnostic et de modélisation, la structure existe mais ne tient pas dans la routine. Process Activation évite qu'elle ne devienne de la documentation.",
      items: [
        "Des processus bien définis mais peu utilisés.",
        "Des équipes en difficulté pour s'adapter.",
        "Une direction surchargée pour assurer l'exécution.",
        "Pas de méthode claire pour enseigner et soutenir le nouveau modèle.",
        "Une perte progressive de discipline opérationnelle."
      ],
      cards: {
        posts: "Processus oubliés",
        leads: "Équipes déconnectées",
        money: "Direction surchargée",
        brand: "Discipline en perdition",
      }
    },
    pillars: {
      title: "Les 4 Piliers de la Prestation",
      subtitle: "Une solution complète et intégrée pour votre consolidation numérique.",
      items: {
        strategy: { title: "Planification Stratégique", desc: "Définition des canaux, des personas, de la ligne éditoriale et du calendrier d'actions trimestriel axé sur la conversion." },
        content: { title: "Production de Contenu", desc: "Création de visuels pour les réseaux sociaux et les publicités, tout en maintenant le standard visuel premium de votre marque." },
        ads: { title: "Gestion de la Publicité Payante", desc: "Configuration et optimisation quotidienne des campagnes Meta Ads et Google Ads pour maximiser le ROI." },
        analysis: { title: "Analyse et Rapports", desc: "Tableau de bord en tempo réel et réunions mensuelles d'alignement avec des experts en marketing." },
      }
    },
    faq: {
      title: "Foire aux questions",
      subtitle: "FAQ — Faites le point sur Process Activation",
      items: [
        { question: "Process Activation remplace-t-il Process Intelligence ?", answer: "Non. Process Activation dépend de la souscription préalable à Process Intelligence ; il sert à activer, enseigner et soutenir la structure déjà construite." },
        { question: "Ce service redessine-t-il les processus ou effectue-t-il un nouveau diagnostic ?", answer: "Non. Le service ne redessine pas les processus, n'effectue pas de diagnostic supplémentaire et ne remplace pas la phase de structuration." },
        { question: "TAG08 exécute-t-il l'opération à la place de l'équipe ?", answer: "Non. Process Activation ne comprend pas l'exécution directe des activités opérationnelles, et ne remplace pas les fonctions internes de gestion, coordination ou exploitation." },
        { question: "Comment fonctionne le cycle mensuel dans la pratique ?", answer: "Chaque mois, un cycle construit/évolue le méthode, définit le parcours du mois, mène les formations spécialisées, accompagne les supports, suit l'exécution réelle et ajuste de manière incrémentale selon les apprentissages." },
        { question: "Qu'est-ce que le FIM ?", answer: "C'est le Framework d'Implémentation de la Méthode : la structure mensuelle qui organise la construction/affinement de la méthode, le parcours d'application, le contenu programmatique et la priorisation stratégique selon la réalité de l'entreprise." },
        { question: "Où se situe le SEBRAE dans ce service ?", answer: "Comme complément stratégique pour viabiliser les matériels éducatifs/méthodologiques et les actifs didactiques. Il ne couvre pas le suivi mensuel, la construction du méthode, les formations menées par TAG08 ni la gouvernance de l'exécution." },
        { question: "L'investissement mensuel inclut-il les projets SEBRAE ?", answer: "Non. Les projets incitatifs ont des budgets, périmètres et délais propres et sont traités indépendamment de l'investissement mensuel." },
        { question: "Qu'est-ce qui peut impacter le rythme des livraisons ?", answer: "L'absence ou le retard de participation de la direction, la disponibilité des équipes, l'application interne de la méthode et le partage des inputs peuvent affecter le rythme du plan de travail et des livraisons." },
        { question: "Au bout de combien de temps l'équipe commence-t-elle à appliquer la méthode ?", answer: "Le service opère avec des phases de méthode enseignable (semaines 1–2) et d'activation pratique (semaines 3–6), mais le rythme réel dépend de la maturité de l'équipe, du moment du business et de l'engagement interne." }
      ]
    },
    cta: {
      title: "Si la structure existe déjà, la prochaine étape est l'adoption avec méthode.",
      desc: "Planifiez une conversation pour valider le prérequis, comprendre votre moment opérationnel et confirmer si Process Activation est le bon alignement pour votre phase actuelle.",
      button: "Planifier une conversation",
      disclaimer: "En lançant le contact, vous autorisez TAG08 à traiter vos données pour un diagnostic commercial selon notre politique de confidentialité.",
      urgency: "Sans engagement. L'objectif est de cartographier le contexte et d'aligner les attentes avec clarté."
    },
    cookie: {
      title: "Confidentialité & Données",
      desc: "Nous utilisons des cookies pour optimiser votre experiência et analyser notre trafic.",
      accept: "Aceiter",
      policy: "Politique de Confidentialité",
    },
    privacy: {
      title: "Politique de Confidentialité",
      close: "Fermer",
      intro: "TAG08 Studio respecte votre vie privée et s'engage à proteger vos données personnelles.",
      sections: {
        data: { title: "Collecte de Données", text: "Nous collectons des informations de contact de base (nom, e-mail, téléphone) uniquement lorsque vous lancez volontairement une consultation ou un contact via WhatsApp." },
        cookies: { title: "Utilisation des Cookies", text: "Nous utilisons des cookies techniques pour assurer le fonctionnement du site et des cookies analitiques (Google Analytics) pour comprendre comment améliorer notre diffusion de contenu." },
        rights: { title: "Vos Droits", text: "Vous avez le droit d'accéder, de corriger ou de demander la suppression de vos données à tout moment, comme prévu par le RGPD." },
        security: { title: "Sécurité", text: "Nous mettons en œuvre des protocoles de cryptage et un accès restreint pour garantir que vos informations stratégiques ne soient jamais partagées avec des tiers sans autorisation." }
      }
    },
    cookiePolicy: {
      title: "Politique relative aux cookies",
      intro: "Cette politique explique comment TAG08 utilise des cookies pour améliorer votre expérience de navigation et l'analyse des performances.",
      sections: {
        necessary: { title: "Cookies nécessaires", text: "Essentiels au fonctionnement de base du site, comme la navigation sur les pages et l'accès aux zones sécurisées. Le site ne peut pas fonctionner correctement sans eux." },
        analytical: { title: "Cookies de performance", text: "Nous aident à comprendre comment les visiteurs interagissent avec le site en collectant et en signalant des informations de manière anonyme via Google Analytics." },
        marketing: { title: "Cookies de marketing", text: "Utilisés pour suivre les visiteurs sur les sites web. L'intention est d'afficher des publicités pertinentes et attrayantes para l'utilisateur individuel." },
        management: { title: "Gestion des préférences", text: "Vous pouvez gérer ou désactiver les cookies via les paramètres de votre navigateur à tout moment. Notez que la désactivation peut affecter votre expérience sur le site." }
      }
    }
  }
};
