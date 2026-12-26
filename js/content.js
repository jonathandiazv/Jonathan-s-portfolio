/* ==========================================================================
   CONTENU DU SITE — c'est le SEUL fichier à modifier pour mettre à jour le site.
   Chaque texte existe en "fr", "en" et "es". Les listes (expériences, projets...)
   s'affichent automatiquement dans l'ordre où elles sont écrites ici.
   Astuce : dans les listes de tags/compétences, "Texte FR / Text EN / Texto ES"
   affiche la bonne partie selon la langue (un texte sans " / " est commun).
   ========================================================================== */

window.SITE = {
  name: "Jonathan Díaz-Vreys",
  email: "jonathanjosediazvreys@gmail.com",
  linkedin: "https://www.linkedin.com/in/jonathan-diaz-vreys/",
  cv: { fr: "assets/cv/CV-Jonathan-Diaz-Vreys-FR.pdf", en: "assets/cv/CV-Jonathan-Diaz-Vreys-EN.pdf" },
  photo: "assets/img/jonathan.png",
  langs: ["fr", "en", "es"],

  /* ---------- Textes d'interface ---------- */
  ui: {
    fr: {
      role: "Ingénieur Data, BI & IA — en alternance",
      quote: "« Les données sont les étoiles qui guident les entreprises à travers l'immense univers des opportunités. »",
      scroll: "Découvrir",
      nav: { home: "Accueil", about: "À propos", journey: "Parcours", projects: "Projet", skills: "Compétences", contact: "Contact", lang: "Langue" },
      aboutTitle: "À propos",
      factsTitle: "En bref",
      langsTitle: "Langues",
      hobbiesTitle: "En dehors des données",
      journeyTitle: "Parcours",
      workTitle: "Expériences",
      eduTitle: "Formation",
      projectsTitle: "Projet",
      skillsLabel: "Compétences",
      upcoming: "Stage à venir",
      viewCode: "Voir le projet sur GitHub",
      bench: {
        title: "Principe : la strioscopie",
        topTitle: "Le banc vu du dessus",
        viewTitle: "Image vue par la caméra",
        source: "Source",
        plate: "Plaque|de verre",
        defect: "Défaut",
        filter: "Pastille|opaque",
        filterShort: "Filtre",
        screen: "Écran",
        camera: "Caméra",
        table: "Table optique",
        scratch: "Rayure",
        stain: "Tache",
        inclusion: "Inclusion",
        steps: [
          "Sans défaut, toute la lumière se concentre sur la pastille opaque : l'écran reste noir",
          "Un défaut dévie une partie de la lumière, qui contourne la pastille",
          "Le défaut apparaît clair sur fond noir, et la caméra photographie l'écran",
          "Le CNN classe le défaut : rayure, tache ou inclusion"
        ]
      },
      skillsTitle: "Compétences",
      softTitle: "Savoir-être",
      contactTitle: "Contact",
      contactLead: "Un projet data, une opportunité d'alternance ou simplement une question ? Écrivez-moi.",
      contactCta: "M'écrire un e-mail",
      cvFr: "CV en français",
      cvEn: "CV en anglais",
      copy: "Copier l'adresse",
      copied: "Adresse copiée !",
      footer: "Conçu et développé par Jonathan Díaz-Vreys",
      loading: "chargement · "
    },
    en: {
      role: "Data, BI & AI Engineer — apprentice",
      quote: "“Data are the stars guiding businesses through the vast universe of opportunities.”",
      scroll: "Explore",
      nav: { home: "Home", about: "About", journey: "Journey", projects: "Project", skills: "Skills", contact: "Contact", lang: "Language" },
      aboutTitle: "About me",
      factsTitle: "At a glance",
      langsTitle: "Languages",
      hobbiesTitle: "Beyond data",
      journeyTitle: "Journey",
      workTitle: "Experience",
      eduTitle: "Education",
      projectsTitle: "Project",
      skillsLabel: "Skills",
      upcoming: "Incoming internship",
      viewCode: "View the project on GitHub",
      bench: {
        title: "How it works: schlieren imaging",
        topTitle: "The bench from above",
        viewTitle: "What the camera sees",
        source: "Source",
        plate: "Glass|plate",
        defect: "Defect",
        filter: "Opaque|dot",
        filterShort: "Filter",
        screen: "Screen",
        camera: "Camera",
        table: "Optical table",
        scratch: "Scratch",
        stain: "Stain",
        inclusion: "Inclusion",
        steps: [
          "With no defect, all the light focuses on the opaque dot: the screen stays dark",
          "A defect deflects some of the light, which passes around the dot",
          "The defect shows up bright on a dark background, and the camera photographs the screen",
          "The CNN classifies the defect: scratch, stain or inclusion"
        ]
      },
      skillsTitle: "Skills",
      softTitle: "Soft skills",
      contactTitle: "Contact",
      contactLead: "A data project, an apprenticeship opportunity or just a question? Drop me a line.",
      contactCta: "Send me an email",
      cvFr: "CV in French",
      cvEn: "CV in English",
      copy: "Copy address",
      copied: "Address copied!",
      footer: "Designed and built by Jonathan Díaz-Vreys",
      loading: "loading · "
    },
    es: {
      role: "Ingeniero de Datos, BI e IA — en alternancia",
      quote: "«Los datos son las estrellas que guían a las empresas a través del vasto universo de oportunidades.»",
      scroll: "Descubrir",
      nav: { home: "Inicio", about: "Sobre mí", journey: "Trayectoria", projects: "Proyecto", skills: "Competencias", contact: "Contacto", lang: "Idioma" },
      aboutTitle: "Sobre mí",
      factsTitle: "En resumen",
      langsTitle: "Idiomas",
      hobbiesTitle: "Más allá de los datos",
      journeyTitle: "Trayectoria",
      workTitle: "Experiencia",
      eduTitle: "Formación",
      projectsTitle: "Proyecto",
      skillsLabel: "Competencias",
      upcoming: "Pasantía próxima",
      viewCode: "Ver el proyecto en GitHub",
      bench: {
        title: "Principio: la estrioscopía",
        topTitle: "El banco visto desde arriba",
        viewTitle: "Lo que ve la cámara",
        source: "Fuente",
        plate: "Placa|de vidrio",
        defect: "Defecto",
        filter: "Punto|opaco",
        filterShort: "Filtro",
        screen: "Pantalla",
        camera: "Cámara",
        table: "Mesa óptica",
        scratch: "Rayón",
        stain: "Mancha",
        inclusion: "Inclusión",
        steps: [
          "Sin defecto, toda la luz se concentra en el punto opaco: la pantalla queda negra",
          "Un defecto desvía parte de la luz, que rodea el punto opaco",
          "El defecto aparece claro sobre fondo negro y la cámara fotografía la pantalla",
          "La CNN clasifica el defecto: rayón, mancha o inclusión"
        ]
      },
      skillsTitle: "Competencias",
      softTitle: "Habilidades blandas",
      contactTitle: "Contacto",
      contactLead: "¿Un proyecto de datos, una oportunidad de alternancia o simplemente una pregunta? Escríbeme.",
      contactCta: "Enviarme un correo",
      cvFr: "CV en francés",
      cvEn: "CV en inglés",
      copy: "Copiar dirección",
      copied: "¡Dirección copiada!",
      footer: "Diseñado y desarrollado por Jonathan Díaz-Vreys",
      loading: "cargando · "
    }
  },

  /* ---------- À propos ---------- */
  about: {
    fr: [
      "Apprenti-ingénieur passionné par la donnée, je conçois des architectures et des écosystèmes BI performants, enrichis par l'IA générative.",
      "Aujourd'hui en alternance chez Grenoble École de Management, j'y construis les flux de données, le data warehouse et un portefeuille de plus de 75 tableaux de bord Power BI, tout en pilotant l'intégration de l'IA générative dans l'écosystème BI. En parallèle, je poursuis mon cursus d'ingénieur à Télécom Saint-Étienne.",
      "Ayant grandi au Salvador avec des racines belges et une scolarité au lycée français, j'aborde chaque problème avec un esprit analytique et un regard international."
    ],
    en: [
      "I'm an apprentice engineer passionate about data: I design high-performance BI architectures and ecosystems, enhanced with generative AI.",
      "As an apprentice at Grenoble École de Management, I build data pipelines, the data warehouse and a portfolio of 75+ Power BI dashboards, while leading the integration of generative AI into the BI ecosystem. Alongside this, I'm pursuing my engineering degree at Télécom Saint-Étienne.",
      "Raised in El Salvador with Belgian roots and a French-school education, I approach every problem with an analytical and international mindset."
    ],
    es: [
      "Soy ingeniero en formación apasionado por los datos: diseño arquitecturas y ecosistemas de BI de alto rendimiento, potenciados con IA generativa.",
      "En alternancia en Grenoble École de Management, construyo los flujos de datos, el data warehouse y un portafolio de más de 75 tableros Power BI, a la vez que lidero la integración de la IA generativa en el ecosistema BI. Paralelamente, curso mi carrera de ingeniería en Télécom Saint-Étienne.",
      "Crecí en El Salvador, con raíces belgas y una escolaridad en el liceo francés: abordo cada problema con un espíritu analítico y una mirada internacional."
    ]
  },

  facts: {
    fr: [
      { k: "Âge", v: "22 ans" },
      { k: "Basé à", v: "Lyon et périphérie" },
      { k: "Poste actuel", v: "Data & BI Engineer @ GEM" },
      { k: "École", v: "Télécom Saint-Étienne" },
      { k: "Origines", v: "Belgique · Salvador" }
    ],
    en: [
      { k: "Age", v: "22" },
      { k: "Based in", v: "Lyon area, France" },
      { k: "Current role", v: "Data & BI Engineer @ GEM" },
      { k: "School", v: "Télécom Saint-Étienne" },
      { k: "Roots", v: "Belgium · El Salvador" }
    ],
    es: [
      { k: "Edad", v: "22 años" },
      { k: "Ubicación", v: "Lyon y alrededores, Francia" },
      { k: "Puesto actual", v: "Data & BI Engineer @ GEM" },
      { k: "Escuela", v: "Télécom Saint-Étienne" },
      { k: "Orígenes", v: "Bélgica · El Salvador" }
    ]
  },

  /* level = niveau CECRL ; score = 1 à 6 (A1→C2) pour la jauge */
  languages: [
    { fr: "Espagnol", en: "Spanish", es: "Español", level: "C2", score: 6 },
    { fr: "Français", en: "French", es: "Francés", level: "C2", score: 6 },
    { fr: "Anglais", en: "English", es: "Inglés", level: "C1", score: 5 },
    { fr: "Néerlandais", en: "Dutch", es: "Neerlandés", level: "B2", score: 4 },
    { fr: "Portugais", en: "Portuguese", es: "Portugués", level: "B2", score: 4 }
  ],

  hobbies: {
    fr: ["Football", "Astronomie", "Sport"],
    en: ["Football", "Astronomy", "Sports"],
    es: ["Fútbol", "Astronomía", "Deporte"]
  },

  /* ---------- Expériences (format LinkedIn) ----------
     Une entreprise = un bloc. "roles" liste les postes, du plus récent au plus ancien.
     "skills" = compétences affichées sous chaque poste. */
  work: [
    {
      org: "GBM El Salvador",
      initials: "GBM",
      logo: "assets/img/logo-gbm.jpg",
      url: "https://www.gbm.net",
      fr: { meta: "Stage · San Salvador, Salvador" },
      en: { meta: "Internship · San Salvador, El Salvador" },
      es: { meta: "Pasantía · San Salvador, El Salvador" },
      roles: [
        {
          upcoming: true, // à supprimer quand le stage aura commencé
          fr: {
            role: "Ingénieur Data & IA",
            when: "Juin 2027 — août 2027",
            points: [
              "Projet : exploiter les enquêtes de satisfaction client grâce à l'IA pour améliorer la qualité de service.",
              "Audit des données collectées, définition des règles de qualité, conception du flux et du modèle de données.",
              "Construction d'un tableau de bord avec des indicateurs de satisfaction qui orientent l'action.",
              "Entraînement et amélioration de l'IA qui analyse les réponses, avec tests de fiabilité.",
              "Documentation de la solution et transfert à l'équipe."
            ]
          },
          en: {
            role: "Data & AI Engineer",
            when: "June 2027 — August 2027",
            points: [
              "Project: use AI to turn customer satisfaction surveys into better service quality.",
              "Audit the collected data, define quality rules, and design the data flow and data model.",
              "Build a dashboard with satisfaction indicators that drive action.",
              "Train and improve the AI used to analyse the responses, with reliability testing.",
              "Document the solution and hand it over to the team."
            ]
          },
          es: {
            role: "Ingeniero de Datos e IA",
            when: "Junio 2027 — agosto 2027",
            points: [
              "Proyecto: aprovechar las encuestas de satisfacción de clientes con IA para mejorar la calidad del servicio.",
              "Auditoría de los datos recolectados, definición de reglas de calidad y diseño del flujo y del modelo de datos.",
              "Construcción de un tablero con indicadores de satisfacción que orienten la acción.",
              "Entrenamiento y mejora de la IA que analiza las respuestas, con pruebas de fiabilidad.",
              "Documentación de la solución y transferencia al equipo."
            ]
          },
          skills: ["Intelligence artificielle / Artificial intelligence / Inteligencia artificial", "Qualité des données / Data quality / Calidad de datos", "Modélisation de données / Data modelling / Modelado de datos", "Tableaux de bord / Dashboards / Tableros"]
        }
      ]
    },
    {
      org: "Grenoble École de Management (GEM)",
      initials: "GEM",
      logo: "assets/img/logo-gem.png",
      url: "https://www.grenoble-em.com",
      fr: { meta: "Alternance · Grenoble, France" },
      en: { meta: "Apprenticeship · Grenoble, France" },
      es: { meta: "Alternancia · Grenoble, Francia" },
      roles: [
        {
          fr: {
            role: "Data & BI Engineer",
            when: "Septembre 2025 — aujourd'hui",
            points: [
              "Construction et automatisation des flux entre HubSpot CRM, ERP, référentiels de données et data warehouse avec Semarchy XDI.",
              "Conception et modélisation de l'architecture d'un nouveau data warehouse.",
              "Développement, optimisation et maintenance de 75+ tableaux de bord Power BI pilotant les décisions stratégiques de 350+ utilisateurs internes.",
              "Lead de l'étude comparative et du POC d'IA générative dans l'écosystème BI (Copilot sous Fabric, MCP Claude) : impact budgétaire, conformité RGPD, souveraineté des données — validation et déploiement de la première phase."
            ]
          },
          en: {
            role: "Data & BI Engineer",
            when: "September 2025 — present",
            points: [
              "Built and automated data flows between HubSpot CRM, ERP, master data and the data warehouse with Semarchy XDI.",
              "Designed and modelled the architecture of a new data warehouse.",
              "Develop, optimise and maintain 75+ Power BI dashboards driving strategic decisions for 350+ internal users.",
              "Led the benchmark and POC for generative AI in the BI ecosystem (Copilot in Fabric, Claude MCP): budget impact, GDPR compliance and data sovereignty — first phase approved and deployed."
            ]
          },
          es: {
            role: "Data & BI Engineer",
            when: "Septiembre 2025 — actualidad",
            points: [
              "Construcción y automatización de flujos entre HubSpot CRM, ERP, datos maestros y el data warehouse con Semarchy XDI.",
              "Diseño y modelado de la arquitectura de un nuevo data warehouse.",
              "Desarrollo, optimización y mantenimiento de más de 75 tableros Power BI que orientan las decisiones estratégicas de más de 350 usuarios internos.",
              "Líder del estudio comparativo y del POC de IA generativa en el ecosistema BI (Copilot en Fabric, MCP Claude): impacto presupuestario, cumplimiento del RGPD y soberanía de los datos — validación y despliegue de la primera fase."
            ]
          },
          skills: ["Semarchy XDI", "HubSpot", "Data warehouse", "Power BI", "Power BI Service", "IA générative / Generative AI / IA generativa"]
        },
        {
          fr: {
            role: "Data & BI Analyst",
            when: "Septembre 2024 — août 2025",
            points: [
              "Maintenance et amélioration des rapports BI gérés par le Data Management Office (Digital Factory).",
              "Ateliers avec les équipes métiers pour recueillir les besoins et proposer des solutions adaptées.",
              "Développement et test de nouveaux rapports Power BI ; création de règles de qualité des données et mise à jour des KPI.",
              "Présentation des évolutions lors du comité BI mensuel."
            ]
          },
          en: {
            role: "Data & BI Analyst",
            when: "September 2024 — August 2025",
            points: [
              "Maintained and enhanced the BI reports managed by the Data Management Office (Digital Factory).",
              "Ran workshops with business units to gather requirements and propose tailored solutions.",
              "Developed and tested new Power BI reports; created data quality rules and updated KPIs.",
              "Presented updates at the monthly BI committee."
            ]
          },
          es: {
            role: "Data & BI Analyst",
            when: "Septiembre 2024 — agosto 2025",
            points: [
              "Mantenimiento y mejora de los informes BI gestionados por el Data Management Office (Digital Factory).",
              "Talleres con los equipos de negocio para recoger necesidades y proponer soluciones a medida.",
              "Desarrollo y prueba de nuevos informes Power BI; creación de reglas de calidad de datos y actualización de KPI.",
              "Presentación de las novedades en el comité BI mensual."
            ]
          },
          skills: ["Power BI", "SQL", "Modélisation de données / Data modelling / Modelado de datos", "Qualité des données / Data quality / Calidad de datos"]
        }
      ]
    },
    {
      org: "P&V Group",
      initials: "P&V",
      logo: "assets/img/logo-pv.png",
      url: "https://pvgroup.coop/fr",
      fr: { meta: "Stage · Bruxelles, Belgique" },
      en: { meta: "Internship · Brussels, Belgium" },
      es: { meta: "Prácticas · Bruselas, Bélgica" },
      roles: [
        {
          fr: {
            role: "Data Analyst",
            when: "Avril — juin 2024",
            points: [
              "Développement d'un algorithme de matching pour associer des prospects aux clients actifs.",
              "Tableau de bord Power BI de suivi de l'efficacité des campagnes marketing pour optimiser les investissements.",
              "Analyses ad hoc pour la direction : extraction de données via SQL et SAS."
            ]
          },
          en: {
            role: "Data Analyst",
            when: "April — June 2024",
            points: [
              "Developed a matching algorithm linking prospects to active customers.",
              "Built a Power BI dashboard tracking marketing campaign effectiveness to optimise spend.",
              "Ad hoc analyses for senior management: data extraction with SQL and SAS."
            ]
          },
          es: {
            role: "Data Analyst",
            when: "Abril — junio 2024",
            points: [
              "Desarrollo de un algoritmo de matching para asociar prospectos con clientes activos.",
              "Tablero Power BI de seguimiento de la eficacia de las campañas de marketing para optimizar la inversión.",
              "Análisis ad hoc para la dirección: extracción de datos con SQL y SAS."
            ]
          },
          skills: ["Power BI", "SQL", "SAS"]
        }
      ]
    }
  ],

  /* ---------- Formation ---------- */
  education: [
    {
      org: "Télécom Saint-Étienne",
      fr: { title: "Diplôme d'ingénieur — Data engineering (informatique & électronique)", when: "2025 — 2028" },
      en: { title: "Engineering degree — Data engineering (computer science & electronics)", when: "2025 — 2028" },
      es: { title: "Título de ingeniero — Ingeniería de datos (informática y electrónica)", when: "2025 — 2028" }
    },
    {
      org: "Université Grenoble Alpes — IUT2",
      fr: { title: "BUT Science des Données — Visualisation et conception d'outils décisionnels", when: "2022 — 2025" },
      en: { title: "Bachelor in Data Science (BUT SD) — Visualisation & decision-support tools", when: "2022 — 2025" },
      es: { title: "Licenciatura en Ciencia de Datos (BUT SD) — Visualización y herramientas de decisión", when: "2022 — 2025" }
    },
    {
      org: "Lycée français de San Salvador",
      fr: { title: "Baccalauréat général — Mathématiques & Physique, mention Assez Bien", when: "2022" },
      en: { title: "French Baccalaureate — Mathematics & Physics, with honours", when: "2022" },
      es: { title: "Bachillerato francés — Matemáticas y Física, con mención", when: "2022" }
    }
  ],

  /* ---------- Projet SCOT ---------- */
  featured: {
    fr: {
      title: "SCOT — Système de contrôle optique par IA",
      meta: ["Chef de projet & lead technique data · Septembre 2025 — aujourd'hui", "Sponsor : Télécom Saint-Étienne"],
      summary: "Conception d'un système d'inspection optique basé sur l'IA pour détecter et classifier automatiquement des anomalies microscopiques sur des plaques de verre industrielles.",
      points: [
        "Direction d'une équipe pluridisciplinaire de 5 apprentis-ingénieurs (photonique, data, software) : budget, planning et feuille de route technique.",
        "Pipeline complet de classification de défauts par réseaux de neurones convolutifs (CNN) en Python, sur une architecture Azure.",
        "Livraison d'un démonstrateur industriel : acquisition d'images et traitement automatisé en temps réel pour la prise de décision."
      ]
    },
    en: {
      title: "SCOT — AI-powered optical inspection",
      meta: ["Project manager & data tech lead · September 2025 — present", "Sponsor: Télécom Saint-Étienne"],
      summary: "Designing an AI-based optical inspection system that automatically detects and classifies microscopic defects on industrial glass plates.",
      points: [
        "Leading a cross-disciplinary team of 5 apprentice engineers (photonics, data, software): budget, schedule and technical roadmap.",
        "End-to-end defect classification pipeline with convolutional neural networks (CNN) in Python, on an Azure architecture.",
        "Delivering an industrial demonstrator: image acquisition and real-time automated processing for decision-making."
      ]
    },
    es: {
      title: "SCOT — Sistema de control óptico con IA",
      meta: ["Jefe de proyecto y líder técnico de datos · Septiembre 2025 — actualidad", "Patrocinador: Télécom Saint-Étienne"],
      summary: "Diseño de un sistema de inspección óptica basado en IA para detectar y clasificar automáticamente anomalías microscópicas en placas de vidrio industriales.",
      points: [
        "Dirección de un equipo multidisciplinario de 5 ingenieros en formación (fotónica, datos, software): presupuesto, planificación y hoja de ruta técnica.",
        "Pipeline completo de clasificación de defectos con redes neuronales convolucionales (CNN) en Python, sobre una arquitectura Azure.",
        "Entrega de un demostrador industrial: adquisición de imágenes y procesamiento automatizado en tiempo real para la toma de decisiones."
      ]
    },
    link: "https://github.com/jonathandiazv/SCOT",
    tags: ["Python", "PyTorch", "CNN", "Streamlit", "Azure", "Computer vision", "Gestion de projet / Project management / Gestión de proyectos"]
  },

  /* ---------- Compétences ---------- */
  skills: [
    { fr: "Data engineering & Big Data", en: "Data engineering & Big Data", es: "Ingeniería de datos y Big Data", items: ["ETL — Talend", "Semarchy XDI", "Apache Spark", "Azure Cloud", "Data warehousing"] },
    { fr: "BI & Data viz", en: "BI & Data viz", es: "BI y visualización", items: ["Power BI (expert) / Power BI (expert) / Power BI (experto)", "Tableau", "Modélisation dimensionnelle / Dimensional modelling / Modelado dimensional", "ArcGIS"] },
    { fr: "Programmation", en: "Programming", es: "Programación", items: ["Python", "SQL", "NoSQL", "C++", "R", "SAS", "VBA"] },
    { fr: "Statistiques & IA", en: "Statistics & AI", es: "Estadística e IA", items: ["Régression / Regression / Regresión", "Séries temporelles / Time series / Series temporales", "Classification / Classification / Clasificación", "Data mining", "Machine learning", "Deep learning (CNN)", "IA générative / GenAI / IA generativa"] },
    { fr: "Environnements", en: "Environments", es: "Entornos", items: ["Linux", "Windows", "Git", "TFS", "Excel avancé / Advanced Excel / Excel avanzado"] }
  ],

  soft: {
    fr: ["Polyglotte", "Persévérant", "Adaptable", "Autonome", "Résolution de problèmes", "Créatif", "Leadership"],
    en: ["Polyglot", "Persistent", "Adaptable", "Autonomous", "Problem solving", "Creative", "Leadership"],
    es: ["Políglota", "Perseverante", "Adaptable", "Autónomo", "Resolución de problemas", "Creativo", "Liderazgo"]
  }
};
