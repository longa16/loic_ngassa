const translations = {
    fr: {
        // Navigation (in JS script normally, but we can do it via i18n too)
        "nav.home": "Profil",
        "nav.work": "Projets",
        "nav.other": "Autres",
        "nav.contact": "Contact",

        // Hero
        "hero.location": "<i class=\"fas fa-map-marker-alt\"></i> France",
        "hero.title": "Ingénieur ML & IA",
        "hero.bio": "Ingénieur en informatique spécialisé en deep learning et en systèmes intelligents, je conçois, entraîne et déploie des modèles robustes en m’appuyant sur une compréhension approfondie des architectures neuronales. Mon terrain de jeu s’étend de l’<strong>optimisation de l’inférence</strong> sous contraintes matérielles à la <strong>robotique</strong>, en passant par la <strong>computer vision</strong> et les <strong>systèmes d’IA autonomes</strong>.",
        "hero.btn.cv": "Télécharger mon CV",
        "hero.btn.contact": "Contactez-moi",
        "hero.quote": "<i>&ldquo;L'IA est une extension de l'intelligence humaine, pas une menace.&rdquo;</i><cite>Yann LeCun</cite>",

        // Tech Stack
        "tech.title": "Stack Technique",

        // Projets
        "projects.title": "Projets",
        "projects.previous": "Projet précédent",
        "projects.next": "Projet suivant",
        "writings.title": "writings",
        "writings.empty": "Les writings seront bientôt disponibles.",
        "writings.comingSoon": "Bientôt disponible",
        "work.tabs.projects": "Projets",
        "work.tabs.openSource": "Open source",
        "work.tabs.hackathons": "Hackatons",
        "work.tabs.certifications": "Certifications",
        "openSource.pytorch": "Contribution à PyTorch",
        "openSource.vllm": "Contribution à vLLM",
        "openSource.contribution": "Contribution",
        "hackathons.distill.desc": "Distillation de Kimi sur Nemotron",

        // Atlas
        "atlas.title": "Atlas : LLM from Scratch",
        "atlas.desc": "Implémentation pédagogique d'un modèle de langage decoder-only en PyTorch : tokenization BPE, embeddings, attention multi-têtes causale et blocs Transformer construits from scratch, avec entraînement et génération de texte.",

        // LoRA to vLLM
        "lora.title": "LoRA to vLLM",
        "lora.desc": "Pipeline LLM de bout en bout : fine-tuning QLoRA pour le function calling, quantization, serving avec vLLM et benchmarks de précision, de débit et de latence.",

        // E-Agent
        "eagent.title": "E-Agent : Assistant Email IA",
        "eagent.desc": "Agent IA connecté à Gmail via Google OAuth : lecture, tri et résumés de la boîte, réponses rédigées avec validation humaine, interface web et bot Discord. Qwen 3.8 27B, Whisper et Orpheus via Groq.",

        // Time Series
        "timeseries.title": "Sales Forecasting",
        "timeseries.desc": "Prévision des ventes sur 90 jours à partir d'une série temporelle quotidienne multi-magasins (dataset Kaggle). Analyse des tendances et saisonnalités, modélisation Prophet. Évaluation MAE & MAPE pour optimiser la planification logistique et les stocks.",

        // SAM Contractors
        "sam.title": "GovContractAI",
        "sam.desc": "Plateforme d'accompagnement aux marchés publics américains : ingestion SAM.gov, espaces entreprises sécurisés, catalogue filtrable, scoring des opportunités et décisions Bid/No-Bid avec analyse Groq et audit.",

        // Autres Réalisations
        "others.title": "Autres Réalisations",
        "gpu.desc": "Programmation parallèle CUDA & optimisation GPU en Python",
        "uplift.title": "Uplift Modeling",
        "uplift.desc": "Modélisation causale T-Learner sur 64k clients (dataset Hillstrom)",
        "prestashop.desc": "Déploiement d'une boutique e-commerce sur cluster Kubernetes léger (K3S)",
        "immo.desc": "Application Android d'états des lieux avec architecture MVVM",
        "btc.desc": "Simulateur de blockchain Bitcoin avec algorithme Proof of Work",
        "crawlia.desc": "Crawler SEO automatique analyse & rapport de pages web",
        "escape.desc": "Jeu d'évasion 3D en Unity avec mécaniques de puzzles",

        // Certifications
        "certs.title": "Certifications",
        "cert.anssi.desc": "Fondamentaux de la cybersécurité : hygiène numérique, cryptographie, sécurité réseau.",
        "cert.cnil.desc": "Protection des données personnelles, conformité RGPD et droits des utilisateurs.",
        "cert.ia.desc": "Enjeux éthiques de l'IA, biais algorithmiques, IA responsable et gouvernance.",
        "cert.date.juil": "Juil. 2025",
        "cert.date.mai": "Mai 2025",
        "cert.date.juin": "Juin 2025",

        // Other page
        "other.nav.engagements": "Engagements",
        "other.nav.salon": "Salon",
        "other.nav.sport": "Sport/Autres",

        "civic.title": "Service Civique",
        "civic.desc": "Agir pour les personnes en situation de handicap.",
        "civic.date": "Avril - Sept 2025",

        "mentor.title": "Mentorat",
        "mentor.desc": "Accompagnement éducatif.",
        "mentor.date": "2023-2024",

        "viva.title": "VivaTech 2025",
        "viva.desc": "Salon innovation Paris.",
        "viva.date": "2025",
        
        "icmaie.desc": "Conférence IA & Métavers.",

        "basket.desc": "Passion et compétition.",
        "basket.date": "2013-Présent",

        // Footer
        "footer": "© 2026 Loic Ngassa. Tous droits réservés."
    },
    en: {
        // Navigation
        "nav.home": "Profile",
        "nav.work": "Projects",
        "nav.other": "Other",
        "nav.contact": "Contact",

        // Hero
        "hero.location": "<i class=\"fas fa-map-marker-alt\"></i> France",
        "hero.title": "ML & AI Engineer",
        "hero.bio": "Computer engineer specializing in deep learning and intelligent systems, I design, train and deploy robust models grounded in a deep understanding of neural architectures. My work ranges from <strong>inference optimization</strong> under hardware constraints to <strong>robotics</strong>, including <strong>computer vision</strong> and <strong>autonomous AI systems</strong>.",
        "hero.btn.cv": "Download my Resume",
        "hero.btn.contact": "Contact Me",
        "hero.quote": "<i>&ldquo;AI is an extension of human intelligence, not a threat.&rdquo;</i><cite>Yann LeCun</cite>",

        // Tech Stack
        "tech.title": "Tech Stack",

        // Projets
        "projects.title": "Projects",
        "projects.previous": "Previous project",
        "projects.next": "Next project",
        "writings.title": "writings",
        "writings.empty": "Writings will be available soon.",
        "writings.comingSoon": "Coming soon",
        "work.tabs.projects": "Projects",
        "work.tabs.openSource": "Open source",
        "work.tabs.hackathons": "Hackatons",
        "work.tabs.certifications": "Certifications",
        "openSource.pytorch": "Contribution to PyTorch",
        "openSource.vllm": "Contribution to vLLM",
        "openSource.contribution": "Contribution",
        "hackathons.distill.desc": "Distillation of Kimi on Nemotron",

        // Atlas
        "atlas.title": "Atlas: LLM from Scratch",
        "atlas.desc": "A learning-focused decoder-only language model built with PyTorch: byte-level BPE tokenization, embeddings, causal multi-head attention and Transformer blocks implemented from scratch, with training and text generation.",

        // LoRA to vLLM
        "lora.title": "LoRA to vLLM",
        "lora.desc": "End-to-end LLM pipeline: QLoRA fine-tuning for function calling, quantization and vLLM serving, with benchmarks of tool-call accuracy, throughput and latency.",

        // E-Agent
        "eagent.title": "E-Agent: AI Email Assistant",
        "eagent.desc": "AI email agent connected to Gmail through Google OAuth: inbox reading, triage and summaries, draft replies with human validation, web interface and Discord bot. Powered by Qwen 3.8 27B, Whisper and Orpheus through Groq.",

        // Time Series
        "timeseries.title": "Sales Forecasting",
        "timeseries.desc": "90-day multi-store daily sales forecasting (Kaggle dataset). Trend and seasonality analysis, Prophet modeling. Evaluated via MAE & MAPE to optimize inventory and logistics planning.",

        // SAM Contractors
        "sam.title": "GovContractAI",
        "sam.desc": "Platform supporting companies bidding for US public contracts: SAM.gov ingestion, secure company workspaces, filterable opportunity catalog, scoring and Bid/No-Bid decisions with Groq analysis and audit trails.",

        // Autres Réalisations
        "others.title": "Other Projects",
        "gpu.desc": "Parallel CUDA programming & GPU optimization in Python",
        "uplift.title": "Uplift Modeling",
        "uplift.desc": "Causal T-Learner modeling on 64k customers (Hillstrom dataset)",
        "prestashop.desc": "Deployment of an e-commerce store on a lightweight Kubernetes cluster (K3S)",
        "immo.desc": "Android property inspection application with MVVM architecture",
        "btc.desc": "Bitcoin blockchain simulator with Proof of Work algorithm",
        "crawlia.desc": "Automated SEO crawler for website analysis & reporting",
        "escape.desc": "3D Escape Game up in Unity with puzzle mechanics",

        // Certifications
        "certs.title": "Certifications",
        "cert.anssi.desc": "Cybersecurity fundamentals: digital hygiene, cryptography, network security.",
        "cert.cnil.desc": "Personal data protection, GDPR compliance, and user rights.",
        "cert.ia.desc": "Ethical challenges of AI, algorithmic biases, responsible AI, and governance.",
        "cert.date.juil": "Jul. 2025",
        "cert.date.mai": "May 2025",
        "cert.date.juin": "Jun. 2025",

        // Other page
        "other.nav.engagements": "Commitments",
        "other.nav.salon": "Events",
        "other.nav.sport": "Sports/Other",

        "civic.title": "Civic Service",
        "civic.desc": "Working for people with disabilities.",
        "civic.date": "Apr - Sep 2025",

        "mentor.title": "Mentoring",
        "mentor.desc": "Educational support.",
        "mentor.date": "2023-2024",

        "viva.title": "VivaTech 2025",
        "viva.desc": "Paris Innovation Event.",
        "viva.date": "2025",
        
        "icmaie.desc": "AI & Metaverse Conference.",

        "basket.desc": "Passion and competition.",
        "basket.date": "2013-Present",

        // Footer
        "footer": "© 2026 Loic Ngassa. All rights reserved."
    }
};

let currentLang = localStorage.getItem('preferredLang') || 'fr';

function updateContent(lang) {
    if(!translations[lang]) return;
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    localStorage.setItem('preferredLang', lang);
    currentLang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update dynamically created burger menu links
    setTimeout(() => {
        const links = document.querySelectorAll('.nav-links a');
        const map = ["nav.home", "nav.work", "nav.contact"];
        links.forEach((a, i) => {
            if(map[i]) a.innerHTML = translations[lang][map[i]];
        });
    }, 50);
}

document.addEventListener('DOMContentLoaded', () => {
    updateContent(currentLang);
});
