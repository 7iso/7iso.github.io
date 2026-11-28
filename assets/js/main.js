/* Portfolio — Mostapha Guendouz */

const EMAIL = 'alaaguendouz@gmail.com';
const LANG = document.documentElement.lang === 'en' ? 'en' : 'fr';

/* Textes d'interface — le français est la langue principale. */
const UI = {
  fr: {
    cats: { llm: 'IA générative', mlops: 'ML & MLOps', research: 'Recherche' },
    details: 'Détails', detailsAria: 'Détails : ', onDemandShort: 'Démo / code sur demande',
    keyPoints: 'Points clés', stack: 'Stack technique',
    onDemand: 'Démo ou code disponibles sur demande', requestBtn: 'Demander une démo',
    requestSubject: 'Demande de démo / code — ',
    contactSubject: 'Contact depuis le portfolio — ',
    typed: ['Ingénieur IA Générative & LLMOps', 'Forward Deployed Engineer', 'Agents IA & RAG avancé', 'IA dans tout le SDLC'],
  },
  en: {
    cats: { llm: 'Generative AI', mlops: 'ML & MLOps', research: 'Research' },
    details: 'Details', detailsAria: 'Details: ', onDemandShort: 'Demo / code on request',
    keyPoints: 'Key points', stack: 'Tech stack',
    onDemand: 'Demo or code available on request', requestBtn: 'Request a demo',
    requestSubject: 'Demo / code request — ',
    contactSubject: 'Contact from portfolio — ',
    typed: ['Generative AI & LLMOps Engineer', 'Forward Deployed Engineer', 'AI agents & advanced RAG', 'AI across the SDLC'],
  },
}[LANG];

const CATEGORIES = {
  llm: { label: UI.cats.llm, gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
  mlops: { label: UI.cats.mlops, gradient: 'linear-gradient(135deg,#0ea5e9,#6366f1)' },
  research: { label: UI.cats.research, gradient: 'linear-gradient(135deg,#a855f7,#ec4899)' },
};

/* Projets alignés sur le CV final. La démo ou le code sont disponibles sur demande. */
const PROJECTS_FR = [
  {
    id: 'datahub', cat: 'llm', icon: 'bx-message-square-dots', featured: true,
    title: 'Assistant IA d\'entreprise « DataHub AI » (Text-to-SQL)',
    short: "Les utilisateurs non techniques interrogent les données de l'entreprise en langage naturel : SQL validé, résultats et synthèse métier.",
    context: 'Freelance, en collaboration avec Oussama Digital · avr. – juil. 2026',
    desc: "Assistant Text-to-SQL de niveau entreprise : génération automatique de requêtes SQL validées à partir de questions en langage naturel, restitution des résultats et synthèse métier rédigée par le LLM. Rôle : architecte et seul développeur.",
    highlights: [
      'Intégration multi-LLM (GPT-4o, Claude, Gemini, Llama via Groq) via LangChain : prompting structuré à partir du schéma, personas métier, filtrage des réponses, gestion d\'erreurs',
      'Couche de sécurité : authentification, validation de chaque requête (lecture seule SELECT / WITH, blocage écriture, DDL et requêtes multiples), secrets hors du code',
      'Backend SQLAlchemy multi-bases (PostgreSQL, MySQL) : découverte dynamique des schémas, adaptation au dialecte SQL, pool de connexions',
      'Workflow data engineering sur Databricks : ETL, préparation des données, suivi des expérimentations',
      'Haute disponibilité : routage hybride (règles pour les questions fréquentes, LLM pour les complexes) et mode dégradé automatique',
      'Interface Streamlit avec historique, indicateurs métier et métriques de performance ; Docker, Kubernetes, CI/CD',
    ],
    metrics: [],
    stack: ['LangChain', 'GPT-4o', 'Claude', 'Gemini', 'Llama (Groq)', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'Databricks', 'Streamlit', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    id: 'coldchain', cat: 'llm', icon: 'bx-package', featured: true,
    title: 'Agent IA pour la chaîne du froid (Forward Deployed)',
    short: "Agent LangGraph qui croise télémétrie de flotte (SQL Server legacy), météo temps réel et RAG avancé sur les procédures pour guider les dispatchers.",
    context: 'Freelance, en collaboration avec Oussama Digital · mission Forward Deployed chez le client · janv. – mars 2026',
    desc: "Un opérateur logistique devait réagir plus vite aux incidents de la chaîne du froid (rupture de température, congestion portuaire, retards) sur une flotte suivie par IoT, à partir d'une base SQL Server ancienne et de procédures (SOP) dispersées. Rôle : architecte et seul développeur ; cadrage et relation client assurés par le fondateur.",
    highlights: [
      "Agent multi-outils LangGraph (nœud de raisonnement + ToolNode, routage conditionnel) : télémétrie de la flotte (SQL), conditions météo et de corridor en temps réel (API Open-Meteo), procédures de conformité (RAG avancé)",
      "Intégration d'un système legacy : 32 000 relevés de flotte dans Microsoft SQL Server conteneurisé (Docker sur AWS EC2)",
      "Couche sémantique : vue SQL dédiée à l'IA, compte de service en lecture seule (GRANT sur la vue, DENY sur les tables brutes et toute écriture), double contrôle applicatif",
      "RAG avancé sur les SOP : ingestion incrémentale (empreinte MD5), parsing multi-format, chunking 600 / 60, citation des sources, Pinecone serverless",
      "Multi-fournisseurs configurable : embeddings OpenAI ou BGE-M3 local ; LLM GPT-4o, DeepSeek ou Qwen 2.5 en local via Ollama",
      "Réponses orientées décision : synthèse, tableau télémétrie / environnement et plan d'action citant la règle de la SOP",
      "Traçabilité : mémoire par session, journal d'audit en base de chaque appel d'outil, console d'audit, traçage LangSmith",
      "Qualité : cahier de recette métier et tests de sécurité de la base ; déploiement AWS EC2 (systemd) via GitHub Actions",
    ],
    metrics: [['32 000', 'relevés legacy intégrés'], ['3', 'outils orchestrés']],
    stack: ['LangGraph', 'LangChain', 'GPT-4o', 'DeepSeek', 'Ollama (Qwen 2.5)', 'Pinecone', 'BGE-M3', 'SQL Server', 'SQLAlchemy', 'Docker', 'AWS EC2', 'GitHub Actions', 'LangSmith', 'Streamlit'],
  },
  {
    id: 'rag', cat: 'llm', icon: 'bx-search-alt', featured: true,
    title: "Plateforme RAG avancé d'entreprise",
    short: 'RAG de production : recherche hybride BM25 + sémantique, reranking cross-encoder, garde-fous, cache sémantique et observabilité complète.',
    context: 'Freelance, en collaboration avec Oussama Digital · sept. – déc. 2025',
    desc: "Plateforme RAG avancé pensée pour la production, de l'ingestion de documents propres ou bruités jusqu'à des réponses tracées et sécurisées. Rôle : architecte et seul développeur.",
    highlights: [
      'Ingestion : pipeline séparé pour documents propres et « bruités » (PDF, scans via OCR), chunking avec stratégie de taille et de chevauchement, métadonnées par chunk',
      "Indexation : choix du modèle d'embeddings (benchmark MTEB), base vectorielle Qdrant, filtres par métadonnées",
      'Recherche hybride BM25 + sémantique, puis reranking cross-encoder (15 passages récupérés, 5 conservés), fallback et mémoire de conversation',
      "Sécurité : NeMo Guardrails / Llama Guard contre le jailbreak et le prompt injection, topic guard, protection PII, traçabilité alignée sur l'AI Act",
      'Production : API FastAPI, LLM Gateway Portkey (routage OpenAI / Gemini, fallback, suivi des coûts), cache sémantique, Kubernetes',
      'Observabilité : tracing Logfire (spans, traces, waterfall) et LangSmith, analyse des erreurs et de la latence',
    ],
    metrics: [['15 → 5', 'passages après reranking']],
    stack: ['FastAPI', 'Qdrant', 'BM25', 'Cross-encoders', 'OpenAI', 'Gemini', 'Portkey', 'NeMo Guardrails', 'Logfire', 'LangSmith', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'aqi', cat: 'mlops', icon: 'bx-wind', featured: true,
    title: "Prévision de la qualité de l'air à Paris (PM2.5)",
    short: 'Pipeline de bout en bout sur 5 ans de données réelles (station Paris-Montsouris) : collecte, SQLite, modèles sans fuite, application de suivi.',
    context: 'Projet de recherche universitaire · Data Scientist · UPEC · sept. – nov. 2026',
    desc: "Outil complet de suivi et de prévision de la pollution aux particules fines (PM2.5) à Paris, à partir de données météo et pollution publiques.",
    highlights: [
      'Scraping de 5 ans de relevés météo journaliers (2020–2025), extraction des PM2.5 de Paris (fichiers WAQI), jointure par date, base SQLite (1 816 observations)',
      "Qualité des données : correction d'un décalage de 174 lignes entre les sources, détection d'anomalies (z-score glissant, seuils), moyennes mobiles",
      'Corrélations météo / pollution (visibilité r = −0,52, vent r = −0,34), historisées en base',
      'Gradient Boosting, Random Forest, MLP et KNN ; features calendaires et historiques sans fuite ; validation chronologique et TimeSeriesSplit',
      'Application Tkinter : consultation, filtres, graphiques, prédiction ; modèles versionnés dans un registre',
    ],
    metrics: [['R² ≈ 0,61', 'sur une année jamais vue'], ['−27 %', "d'erreur vs persistance"]],
    stack: ['Python', 'Requests', 'BeautifulSoup', 'Pandas', 'scikit-learn', 'SQLite', 'Matplotlib', 'Tkinter', 'joblib'],
  },
  {
    id: 'fraud', cat: 'mlops', icon: 'bx-shield-x',
    title: "Détection de fraude à l'assurance automobile",
    short: 'Système complet de bout en bout : validation des fichiers, base SQL, segmentation K-Means puis XGBoost / SVM par segment, API Flask.',
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Système complet : fichiers clients en batch → validation → base SQL → modèle → prédictions via API REST (1 000 polices, 39 attributs assuré / contrat / sinistre).",
    highlights: [
      'Validation des fichiers entrants par schéma JSON (nom par regex, nombre et type de colonnes, colonnes vides), quarantaine et archivage, chargement SQLite',
      'Prétraitement : imputation, encodage ordinal et one-hot, standardisation, suppression des variables à risque de fuite',
      "Segmentation K-Means (nombre de clusters par la méthode du coude), puis XGBoost et SVM par segment (GridSearchCV, 5 plis), sélection selon l'AUC ROC",
      'Code modulaire avec logs, API Flask (/train, /predict) servie par Gunicorn, Flask-MonitoringDashboard, déploiement cloud',
    ],
    metrics: [['1 000', 'polices'], ['39', 'attributs']],
    stack: ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'SQLite', 'Flask', 'Gunicorn'],
  },
  {
    id: 'anpr', cat: 'mlops', icon: 'bx-car',
    title: "Reconnaissance de plaques d'immatriculation (ANPR)",
    short: 'Détection des plaques puis des caractères sur images et vidéo, comparaison Faster R-CNN ResNet-101 et SSD.',
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Système ANPR : détection des plaques puis des caractères sur images et flux vidéo avec la TensorFlow Object Detection API, puis reconstruction du texte de la plaque.",
    highlights: [
      'Expérimentations comparées Faster R-CNN ResNet-101 et SSD, export du modèle figé pour l\'inférence',
      'Annotation au format Pascal VOC',
      'Reconstruction du texte de la plaque à partir des caractères détectés, historique et comparaison des plaques lues',
      'Traitement vidéo image par image (OpenCV)',
    ],
    metrics: [],
    stack: ['TensorFlow', 'Object Detection API', 'Faster R-CNN', 'SSD', 'OpenCV', 'Flask'],
  },
  {
    id: 'helmet', cat: 'mlops', icon: 'bx-hard-hat',
    title: 'Détection du port du casque',
    short: 'SSD MobileNet v1 réentraîné sur classes personnalisées, application web Flask déployée sur Heroku.',
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Modèle de détection pour vérifier le port du casque, utile en sécurité routière et sur chantier, servi par une application web.",
    highlights: [
      'SSD MobileNet v1 pré-entraîné COCO, réentraîné sur classes personnalisées',
      'Application web Flask : envoi d\'une image, inférence côté serveur, image annotée retournée',
      'Déploiement Heroku',
    ],
    metrics: [],
    stack: ['TensorFlow Object Detection API', 'SSD MobileNet', 'OpenCV', 'Flask', 'Heroku'],
  },
  {
    id: 'vehicle', cat: 'mlops', icon: 'bx-traffic-cone',
    title: 'Détection multi-classes de véhicules',
    short: 'Détection et classification de plusieurs types de véhicules, API Flask avec rendu des boîtes englobantes.',
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Détection et classification de plusieurs types de véhicules sur images (SSD MobileNet / TF Object Detection API), exposée via une API Flask.",
    highlights: [
      'SSD MobileNet avec la TensorFlow Object Detection API',
      'API Flask avec rendu des boîtes englobantes',
      'Déploiement Heroku',
    ],
    metrics: [],
    stack: ['TensorFlow', 'SSD MobileNet', 'OpenCV', 'Flask', 'Heroku'],
  },
  {
    id: 'timeseries', cat: 'mlops', icon: 'bx-line-chart',
    title: 'Prévision de séries temporelles',
    short: 'Prévision du trafic aérien mensuel avec ARIMA et Facebook Prophet, restitution dans Power BI.',
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Prévision du trafic aérien mensuel (passagers) et comparaison de deux approches, restituée aux équipes métier.",
    highlights: [
      'ARIMA : tests de stationnarité, différenciation, choix des ordres via ACF / PACF',
      'Facebook Prophet : tendance + saisonnalité',
      'Comparaison des deux approches',
      'Tableau de bord Power BI pour les équipes métier',
    ],
    metrics: [],
    stack: ['Python', 'Statsmodels', 'Prophet', 'Pandas', 'Power BI'],
  },
  {
    id: 'hr', cat: 'mlops', icon: 'bx-group',
    title: "HR Analytics — marché de l'emploi Data",
    short: "Analyse de 3 211 offres d'emploi Data Science depuis MySQL, tableau de bord Tableau pour les décideurs RH.",
    context: 'Consultant ML à distance · iNeuron Intelligence · 2020–2022',
    desc: "Analyse de 3 211 offres d'emploi Data Science (1 232 entreprises, 51 secteurs) à partir d'une base MySQL.",
    highlights: [
      "Répartition par niveau d'expérience, métier, secteur et type de contrat",
      'Analyse exploratoire en Python et modèle de classification (arbre de décision)',
      'Tableau de bord interactif Tableau (accueil, statistiques, visualisations)',
    ],
    metrics: [['3 211', "offres d'emploi"], ['1 232', 'entreprises']],
    stack: ['Python', 'MySQL', 'Pandas', 'Seaborn', 'scikit-learn', 'Tableau'],
  },
  {
    id: 'ocr', cat: 'research', icon: 'bx-file-find',
    title: 'Lecture de l\'écriture manuscrite des médecins (mémoire)',
    short: "Modèle de bout en bout qui détecte et lit l'écriture manuscrite des médecins sur les ordonnances médicales.",
    context: 'Mémoire de Master en Mathématiques · ENS · 2023',
    desc: "Modèle de bout en bout pour détecter et lire l'écriture manuscrite des médecins sur les ordonnances : localisation des zones manuscrites, puis reconnaissance du texte (OCR manuscrit) pour retranscrire automatiquement la prescription.",
    highlights: [
      'Localisation des zones manuscrites sur l\'ordonnance',
      'Reconnaissance du texte manuscrit (OCR) et retranscription automatique de la prescription',
      "Prétraitement d'image : binarisation d'Otsu, morphologie ; augmentation de données",
      'Interface web temps réel',
    ],
    metrics: [],
    stack: ['Python', 'OpenCV', 'OCR', 'Vision par ordinateur'],
  },
  {
    id: 'nas', cat: 'research', icon: 'bx-network-chart',
    title: 'Neural Architecture Search (NAS) zero-shot',
    short: "Recherche sur l'évaluation zero-shot d'architectures, poster présenté à la conférence IndabaX Algérie.",
    context: 'Recherche · School of AI Algiers / IndabaX Algérie · 2022',
    desc: "Recherche sur l'évaluation zero-shot d'architectures de réseaux de neurones, pour estimer leur qualité sans les entraîner.",
    highlights: [
      'Étude de méthodes zero-shot pour le Neural Architecture Search',
      'Poster présenté à la conférence IndabaX Algérie (School of AI Algiers)',
    ],
    metrics: [],
    stack: ['PyTorch', 'Deep Learning', 'NAS'],
  },
];

/* English version — same projects, same order. */
const PROJECTS_EN = [
  {
    id: 'datahub', cat: 'llm', icon: 'bx-message-square-dots', featured: true,
    title: '“DataHub AI” Enterprise Assistant (Text-to-SQL)',
    short: "Non-technical users query company data in plain language: validated SQL, results and a business summary.",
    context: 'Freelance, in collaboration with Oussama Digital · Apr. – Jul. 2026',
    desc: 'Enterprise-grade Text-to-SQL assistant: validated SQL queries generated from natural-language questions, results returned with an LLM-written business summary. Role: architect and sole developer.',
    highlights: [
      'Multi-LLM integration (GPT-4o, Claude, Gemini, Llama via Groq) through LangChain: schema-based structured prompting, business personas, response filtering, error handling',
      'Security layer: authentication, validation of every query (read-only SELECT / WITH, writes, DDL and multi-statement queries blocked), secrets kept out of the code',
      'Multi-database SQLAlchemy backend (PostgreSQL, MySQL): dynamic schema discovery, SQL dialect adaptation, connection pooling',
      'Data engineering workflow on Databricks: ETL, data preparation, experiment tracking',
      'High availability: hybrid routing (rules for frequent questions, LLM for complex ones) and automatic degraded mode',
      'Streamlit interface with history, business KPIs and query performance metrics; Docker, Kubernetes, CI/CD',
    ],
    metrics: [],
    stack: ['LangChain', 'GPT-4o', 'Claude', 'Gemini', 'Llama (Groq)', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'Databricks', 'Streamlit', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    id: 'coldchain', cat: 'llm', icon: 'bx-package', featured: true,
    title: 'Cold-Chain AI Agent (Forward Deployed)',
    short: 'LangGraph agent combining fleet telemetry (legacy SQL Server), live weather and advanced RAG over procedures to guide dispatchers.',
    context: 'Freelance, in collaboration with Oussama Digital · Forward Deployed mission at the client · Jan. – Mar. 2026',
    desc: 'A logistics operator needed to react faster to cold-chain incidents (temperature breaches, port congestion, delays) on an IoT-tracked fleet, with data in an old SQL Server database and scattered standard operating procedures (SOPs). Role: architect and sole developer; scoping and client relationship handled by the founder.',
    highlights: [
      'LangGraph multi-tool agent (reasoning node + ToolNode, conditional routing): fleet telemetry (SQL), live weather and corridor conditions (Open-Meteo API), compliance procedures (advanced RAG)',
      'Legacy integration: 32,000 fleet records in a containerised Microsoft SQL Server (Docker on AWS EC2)',
      'Semantic layer: AI-dedicated SQL view, read-only service account (GRANT on the view, DENY on raw tables and all writes), double application-side check',
      'Advanced RAG over SOPs: incremental ingestion (MD5 fingerprints), multi-format parsing, 600 / 60 chunking, source citations, Pinecone serverless',
      'Configurable multi-provider setup: OpenAI or local BGE-M3 embeddings; GPT-4o, DeepSeek or local Qwen 2.5 via Ollama',
      'Decision-oriented answers: summary, telemetry / environment table and an action plan citing the SOP rule',
      'Traceability: per-session memory, database audit log of every tool call, audit console, LangSmith tracing',
      'Quality: business test plan and database security tests; AWS EC2 deployment (systemd) via GitHub Actions',
    ],
    metrics: [['32,000', 'legacy records integrated'], ['3', 'tools orchestrated']],
    stack: ['LangGraph', 'LangChain', 'GPT-4o', 'DeepSeek', 'Ollama (Qwen 2.5)', 'Pinecone', 'BGE-M3', 'SQL Server', 'SQLAlchemy', 'Docker', 'AWS EC2', 'GitHub Actions', 'LangSmith', 'Streamlit'],
  },
  {
    id: 'rag', cat: 'llm', icon: 'bx-search-alt', featured: true,
    title: 'Enterprise Advanced RAG Platform',
    short: 'Production RAG: hybrid BM25 + semantic search, cross-encoder reranking, guardrails, semantic cache and full observability.',
    context: 'Freelance, in collaboration with Oussama Digital · Sept. – Dec. 2025',
    desc: 'Production-ready advanced RAG platform, from ingesting clean or noisy documents to traced, secured answers. Role: architect and sole developer.',
    highlights: [
      'Ingestion: separate pipelines for clean and noisy documents (PDFs, scans via OCR), chunking with size and overlap strategy, per-chunk metadata',
      'Indexing: embedding model choice (MTEB benchmark), Qdrant vector database, metadata filters',
      'Hybrid BM25 + semantic search, then cross-encoder reranking (15 passages retrieved, 5 kept), fallback and conversation memory',
      'Security: NeMo Guardrails / Llama Guard against jailbreak and prompt injection, topic guard, PII protection, traceability aligned with the AI Act',
      'Production: FastAPI, Portkey LLM gateway (OpenAI / Gemini routing, fallback, cost tracking), semantic cache, Kubernetes',
      'Observability: Logfire tracing (spans, traces, waterfall) and LangSmith, error and latency analysis',
    ],
    metrics: [['15 → 5', 'passages after reranking']],
    stack: ['FastAPI', 'Qdrant', 'BM25', 'Cross-encoders', 'OpenAI', 'Gemini', 'Portkey', 'NeMo Guardrails', 'Logfire', 'LangSmith', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'aqi', cat: 'mlops', icon: 'bx-wind', featured: true,
    title: 'Paris Air-Quality Forecasting (PM2.5)',
    short: 'End-to-end pipeline on 5 years of real data (Paris-Montsouris station): collection, SQLite, leak-free models, monitoring app.',
    context: 'University research project · Data Scientist · UPEC · Sept. – Nov. 2026',
    desc: 'Complete tool to monitor and forecast fine-particle pollution (PM2.5) in Paris from public weather and pollution data.',
    highlights: [
      'Scraped 5 years of daily weather (2020–2025), extracted Paris PM2.5 (WAQI files), date-based join, SQLite database (1,816 observations)',
      'Data quality: fixed a 174-row misalignment between sources, anomaly detection (rolling z-score, thresholds), moving averages',
      'Weather / pollution correlations (visibility r = −0.52, wind r = −0.34), stored in the database',
      'Gradient Boosting, Random Forest, MLP and KNN; leak-free calendar and history features; chronological validation and TimeSeriesSplit',
      'Tkinter app: browse, filter, charts, prediction; models versioned in a registry',
    ],
    metrics: [['R² ≈ 0.61', 'on an unseen year'], ['−27 %', 'error vs persistence']],
    stack: ['Python', 'Requests', 'BeautifulSoup', 'Pandas', 'scikit-learn', 'SQLite', 'Matplotlib', 'Tkinter', 'joblib'],
  },
  {
    id: 'fraud', cat: 'mlops', icon: 'bx-shield-x',
    title: 'Auto Insurance Fraud Detection',
    short: 'End-to-end system: file validation, SQL database, K-Means segmentation then XGBoost / SVM per segment, Flask API.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'Complete system: client batch files → validation → SQL database → model → predictions via REST API (1,000 policies, 39 policyholder / contract / claim attributes).',
    highlights: [
      'JSON-schema validation of incoming files (name regex, column count and types, empty columns), quarantine and archiving, SQLite loading',
      'Preprocessing: imputation, ordinal and one-hot encoding, scaling, removal of leakage-prone variables',
      'K-Means segmentation (cluster count chosen by the elbow method), then XGBoost and SVM per segment (GridSearchCV, 5 folds), selected by ROC AUC',
      'Modular code with logging, Flask API (/train, /predict) served by Gunicorn, Flask-MonitoringDashboard, cloud deployment',
    ],
    metrics: [['1,000', 'policies'], ['39', 'attributes']],
    stack: ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'SQLite', 'Flask', 'Gunicorn'],
  },
  {
    id: 'anpr', cat: 'mlops', icon: 'bx-car',
    title: 'Automatic Number Plate Recognition (ANPR)',
    short: 'Plate then character detection on images and video, Faster R-CNN ResNet-101 vs SSD.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'ANPR system: plate then character detection on images and video streams with the TensorFlow Object Detection API, then reconstruction of the plate text.',
    highlights: [
      'Compared Faster R-CNN ResNet-101 and SSD, exported a frozen model for inference',
      'Pascal VOC annotation',
      'Plate text rebuilt from detected characters, history and comparison of read plates',
      'Frame-by-frame video processing (OpenCV)',
    ],
    metrics: [],
    stack: ['TensorFlow', 'Object Detection API', 'Faster R-CNN', 'SSD', 'OpenCV', 'Flask'],
  },
  {
    id: 'helmet', cat: 'mlops', icon: 'bx-hard-hat',
    title: 'Helmet Detection',
    short: 'SSD MobileNet v1 retrained on custom classes, Flask web app deployed on Heroku.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'Detection model that checks helmet use, for road and construction-site safety, served by a web app.',
    highlights: [
      'SSD MobileNet v1 pre-trained on COCO, retrained on custom classes',
      'Flask web app: upload an image, server-side inference, annotated image returned',
      'Deployed on Heroku',
    ],
    metrics: [],
    stack: ['TensorFlow Object Detection API', 'SSD MobileNet', 'OpenCV', 'Flask', 'Heroku'],
  },
  {
    id: 'vehicle', cat: 'mlops', icon: 'bx-traffic-cone',
    title: 'Multi-Class Vehicle Detection',
    short: 'Detection and classification of several vehicle types, Flask API rendering bounding boxes.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'Detection and classification of several vehicle types in images (SSD MobileNet / TF Object Detection API), exposed through a Flask API.',
    highlights: [
      'SSD MobileNet with the TensorFlow Object Detection API',
      'Flask API rendering bounding boxes',
      'Deployed on Heroku',
    ],
    metrics: [],
    stack: ['TensorFlow', 'SSD MobileNet', 'OpenCV', 'Flask', 'Heroku'],
  },
  {
    id: 'timeseries', cat: 'mlops', icon: 'bx-line-chart',
    title: 'Time-Series Forecasting',
    short: 'Monthly air-traffic forecasting with ARIMA and Facebook Prophet, presented in Power BI.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'Forecasting monthly air traffic (passengers) and comparing two approaches, presented to business teams.',
    highlights: [
      'ARIMA: stationarity tests, differencing, order selection via ACF / PACF',
      'Facebook Prophet: trend + seasonality',
      'Comparison of both approaches',
      'Power BI dashboard for business teams',
    ],
    metrics: [],
    stack: ['Python', 'Statsmodels', 'Prophet', 'Pandas', 'Power BI'],
  },
  {
    id: 'hr', cat: 'mlops', icon: 'bx-group',
    title: 'HR Analytics — Data Job Market',
    short: 'Analysis of 3,211 Data Science job postings from MySQL, Tableau dashboard for HR decision-makers.',
    context: 'Remote ML consultant · iNeuron Intelligence · 2020–2022',
    desc: 'Analysis of 3,211 Data Science job postings (1,232 companies, 51 sectors) from a MySQL database.',
    highlights: [
      'Breakdown by experience level, role, sector and contract type',
      'Exploratory analysis in Python and a classification model (decision tree)',
      'Interactive Tableau dashboard (home, statistics, visualisations)',
    ],
    metrics: [['3,211', 'job postings'], ['1,232', 'companies']],
    stack: ['Python', 'MySQL', 'Pandas', 'Seaborn', 'scikit-learn', 'Tableau'],
  },
  {
    id: 'ocr', cat: 'research', icon: 'bx-file-find',
    title: "Reading Doctors' Handwriting (thesis)",
    short: "End-to-end model that detects and reads doctors' handwriting on medical prescriptions.",
    context: "Master's thesis in Mathematics · ENS · 2023",
    desc: "End-to-end model that detects and reads doctors' handwriting on prescriptions: handwritten-region localisation, then text recognition (handwritten OCR) to transcribe the prescription automatically.",
    highlights: [
      'Localisation of handwritten regions on the prescription',
      'Handwritten text recognition (OCR) and automatic transcription of the prescription',
      'Image preprocessing: Otsu binarisation, morphology; data augmentation',
      'Real-time web interface',
    ],
    metrics: [],
    stack: ['Python', 'OpenCV', 'OCR', 'Computer vision'],
  },
  {
    id: 'nas', cat: 'research', icon: 'bx-network-chart',
    title: 'Zero-Shot Neural Architecture Search (NAS)',
    short: 'Research on zero-shot architecture evaluation, poster presented at the IndabaX Algeria conference.',
    context: 'Research · School of AI Algiers / IndabaX Algeria · 2022',
    desc: 'Research on zero-shot evaluation of neural network architectures, to estimate their quality without training them.',
    highlights: [
      'Study of zero-shot methods for Neural Architecture Search',
      'Poster presented at the IndabaX Algeria conference (School of AI Algiers)',
    ],
    metrics: [],
    stack: ['PyTorch', 'Deep Learning', 'NAS'],
  },
];

const PROJECTS =LANG === 'en' ? PROJECTS_EN : PROJECTS_FR;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const requestLink = (p) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`${UI.requestSubject}${p.title}`)}`;

/* ── Projets ── */
function renderProjects() {
  const grid = $('#projectGrid');
  grid.innerHTML = PROJECTS.map((p) => {
    const c = CATEGORIES[p.cat];
    return `
      <button class="card proj reveal" data-cat="${p.cat}" data-id="${p.id}" aria-label="${UI.detailsAria}${esc(p.title)}">
        <div class="proj-cover" style="background:${c.gradient}">
          <span class="badge">${p.featured ? '⭐ ' : ''}${esc(c.label)}</span>
          <i class='bx ${p.icon}'></i>
        </div>
        <div class="proj-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.short)}</p>
          <div class="tags">${p.stack.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="proj-foot">
            <span class="on-demand"><i class='bx bx-lock-alt'></i> ${UI.onDemandShort}</span>
            <span class="more">${UI.details} <i class='bx bx-right-arrow-alt'></i></span>
          </div>
        </div>
      </button>`;
  }).join('');
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.proj');
    if (card) openModal(card.dataset.id);
  });
}

function setupFilters() {
  $$('.filter').forEach((btn) => btn.addEventListener('click', () => {
    $$('.filter').forEach((b) => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    $$('.proj').forEach((card) => card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f));
  }));
}

/* ── Modale ── */
let lastFocus = null;
function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const c = CATEGORIES[p.cat];
  $('#modalBody').innerHTML = `
    <div class="modal-head" style="background:${c.gradient}">
      <span class="badge">${esc(c.label)}</span>
      <h3 id="modalTitle">${esc(p.title)}</h3>
      <p>${esc(p.context)}</p>
    </div>
    <div class="modal-content">
      <p>${esc(p.desc)}</p>
      ${p.metrics.length ? `<div class="metrics">${p.metrics.map(([v, l]) => `<div class="metric">${esc(v)}<small>${esc(l)}</small></div>`).join('')}</div>` : ''}
      <div>
        <h4>${UI.keyPoints}</h4>
        <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>${UI.stack}</h4>
        <div class="tags">${p.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="request">
        <span><i class='bx bx-lock-alt'></i> ${UI.onDemand}</span>
        <a class="btn btn-primary" href="${requestLink(p)}"><i class='bx bx-envelope'></i> ${UI.requestBtn}</a>
      </div>
    </div>`;
  lastFocus = document.activeElement;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('.modal-close').focus();
}
function closeModal() {
  $('#modal').hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

/* ── Thème ── */
function setupTheme() {
  const btn = $('#themeToggle');
  const sync = () => {
    btn.innerHTML = document.documentElement.dataset.theme === 'dark' ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
  };
  sync();
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* stockage indisponible */ }
    sync();
  });
}

/* ── Navigation ── */
function setupNav() {
  const nav = $('#nav');
  const burger = $('#burger');
  const links = $('#navLinks');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = open ? "<i class='bx bx-x'></i>" : "<i class='bx bx-menu'></i>";
  });
  $$('a', links).forEach((a) => a.addEventListener('click', () => {
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.innerHTML = "<i class='bx bx-menu'></i>";
  }));

  const sections = $$('main section[id]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        $$('a', links).forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
}

/* ── Texte animé ── */
function setupTyped() {
  const el = $('#typed');
  const words = UI.typed;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let w = 0, i = words[0].length, del = true;
  const tick = () => {
    const word = words[w];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = del ? 40 : 80;
    if (!del && i === word.length) { del = true; delay = 2200; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}

/* ── Compteurs & apparition ── */
function setupCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const step = (t) => {
        const k = Math.min((t - start) / 1200, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: .5 });
  $$('[data-count]').forEach((el) => obs.observe(el));
}

function setupReveal() {
  $$('.card:not(.proj), .tl-item').forEach((el) => el.classList.add('reveal'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
  }, { threshold: .08 });
  $$('.reveal').forEach((el) => obs.observe(el));
}

/* ── Contact ── */
function setupContact() {
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = f.get('subject') || `${UI.contactSubject}${f.get('name')}`;
    const body = `${f.get('message')}\n\n— ${f.get('name')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  setupFilters();
  setupTheme();
  setupNav();
  setupTyped();
  setupCounters();
  setupReveal();
  setupContact();
  $('#year').textContent = new Date().getFullYear();
  $$('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
});
