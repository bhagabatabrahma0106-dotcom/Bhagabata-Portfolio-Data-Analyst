import type {
  PersonalInfo,
  Education,
  ExperienceItem,
  Project,
  SkillCategory,
  Certification,
  Service,
  Statistic,
  Testimonial,
  NavItem,
} from '../types';

// Personal Info
export const personalInfo: PersonalInfo = {
  name: 'Bhagabata Brahma',
  firstName: 'Bhagabata',
  initials: 'BB',
  title: 'Data Analyst | Power BI Developer | SQL Developer | Data Governance Analyst',
  titles: [
    'Data Analyst',
    'Power BI Developer',
    'SQL Developer',
    'Data Governance Analyst',
    'D365 F&O Developer',
  ],
  tagline:
    'Turning raw data into reliable decisions — through SQL, Power BI, and data governance.',
  email: 'bhagabatabrahma0106@gmail.com',
  phone: '+91 6371206662',
  location: 'Whitefield, Bengaluru, KA 560066',
  github: 'https://github.com/bhagabatabrahma0106-dotcom',
  linkedin: 'https://www.linkedin.com/in/bhagabata-brahma/',
  portfolio: 'https://bhagabata-brahma-data-analyst.vercel.app/',
};

// Navigation
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'services', label: 'Services' },
  { id: 'skilllab', label: 'Skill Lab' },
  { id: 'contact', label: 'Contact' },
];


// Professional Objective
export const objective =
  'Data Analyst, Power BI Developer and SQL Developer with hands-on experience gained through internships and end-to-end analytics projects. Skilled in SQL Server (T-SQL), Power BI (DAX, Power Query), Excel and Python/pandas for ETL, data cleaning, validation, KPI reporting and dashboards. Strong foundation in data governance (Collibra, DAMA-DMBOK) and analytical problem-solving, turning business data into clear, actionable insights. Uses ChatGPT, Claude, Gemini and Copilot in Power BI and Excel to support SQL, DAX and Python work. B.Tech in Computer Science & Engineering (CGPA 8.04, 2022–2026) from Satyasai Engineering College (BPUT), Odisha.';

// Education
export const education: Education[] = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    period: '2022 – 2026',
    institution: 'Satyasai Engineering College (SSEC), Biju Patnaik University of Technology (BPUT), Odisha',
    location: 'Balasore, Odisha',
    score: 'CGPA: 8.04',
    relevant:
      'Database Management Systems (A), Python Programming (O), Operating Systems, Software Engineering, Data Structures, IoT',
  },
  {
    degree: 'Intermediate (+2) — Science',
    period: '2022',
    institution: 'CHSE, Odisha',
    location: 'Odisha',
    score: '77%',
  },
];

// Experience
export const experience: ExperienceItem[] = [
  {
    role: 'Finance Operations Analyst Intern / Trainee & D365 F&O Developer',
    company: 'Gohra Technologies',
    location: 'Bengaluru, Karnataka',
    period: '6 Oct 2025 – Present',
    type: 'Internship (Completed Apr 2026) · Currently in Training',
    progression: 'Six-month internship completed Apr 2026; currently in training.',
    bullets: [
      'Developed a custom Fixed Deposit Treasury Management capability in Dynamics 365 F&O to centralise deposit bank, principal, rate, tenure, maturity date and lifecycle status.',
      'Structured 2 linked data tables (FD register and interest schedule) with automatic FD numbering and configurable Actual/365 or 360-day interest, accrual and maturity calculations.',
      'Connected approval and lifecycle workflows for accrual, payment, renewal, maturity and premature closure with voucher references, posting dates, audit history and error logs, supporting traceability and analyst reconciliation.',
      'Used X++, AOT tables/forms and workflow extensions to translate finance requirements into maintainable F&O behaviours.',
    ],
    tags: ['Dynamics 365 F&O', 'X++', 'AOT Metadata', 'Finance Workflows', 'Fixed Deposit Treasury'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'Data Gyan',
    location: 'Bengaluru, Karnataka',
    period: 'Oct 2025 – Feb 2026',
    type: 'Internship · Data Management & BI',
    bullets: [
      'Authored 20+ T-SQL queries and built 5 reusable Excel/Google Sheets templates to consolidate, clean and structure multi-source data for reporting.',
      'Validated data across 6 quality-issue categories with pre-/post-load SQL checks, achieving 98%+ final master data accuracy.',
      'Supported data governance by documenting data lineage, 15+ business glossary terms and metadata for 12 data assets.',
      'Automated deduplication, null handling and column standardisation with Python/pandas, removing 300+ duplicate records before SQL load.',
      'Built and published 3 Power BI reports using Power Query and DAX to track lead volume, conversion rates and campaign reach in interactive KPI views.',
      'Analysed and segmented 5,000+ B2B customer records into 3 targeting groups; aligned collection scope and KPI definitions with stakeholders across 3 project phases.',
    ],
    tags: ['MS SQL Server', 'Power BI', 'DAX', 'Power Query', 'Excel', 'Google Sheets', 'Python/pandas', 'Data Governance'],
  },
];

// Projects
export const projects: Project[] = [
  {
    title: 'Pizza Sales Performance Analysis',
    description:
      'Analysed 48,620 sales rows / 21,350 orders (2015) using SQL Server, Power BI and DAX: $817.86K revenue and $38.31 average order value (AOV). Reported 49,574 pizzas sold (2.32/order); built Power BI views of demand, product mix and top sellers.',
    period: '2025',
    source: 'Personal Project · 48,620 rows; 21,350 orders',
    tools: ['SQL Server', 'Power BI', 'DAX', 'T-SQL'],
    github: 'https://github.com/bhagabatabrahma0106-dotcom/Pizza_Sales_Analysis',
    featured: true,
  },
  {
    title: 'UrbanCart Sales & Customer Analytics',
    description:
      'Prepared 5 linked Excel tables from 34,657 source rows, documenting data-quality corrections. Built SQL Server data models and T-SQL analysis of revenue, channels, customers and returns. Developed a 2-page Power BI report with KPI cards, charts and interactive slicers.',
    period: '2025',
    source: 'Personal Project · 34,657 raw rows; 5 tables',
    tools: ['Excel', 'SQL Server', 'Power BI', 'T-SQL'],
    github: 'https://github.com/bhagabatabrahma0106-dotcom/UrbanCartAnalysis',
    featured: true,
  },
  {
    title: 'Fixed Deposit Treasury Management (D365 F&O)',
    description:
      'Developed a custom Fixed Deposit Treasury Management capability in Dynamics 365 F&O to centralise deposit bank, principal, rate, tenure, maturity date and lifecycle status. Structured 2 linked tables (FD register & interest schedule) with automatic numbering, Actual/365 or 360-day interest calculations, and approval/lifecycle workflows with voucher references, audit history and error logs.',
    period: '6 Oct 2025 – Present',
    source: 'Gohra Technologies — Project',
    tools: ['Dynamics 365 F&O', 'X++', 'AOT Metadata', 'Finance Workflows'],
    featured: true,
  },
  {
    title: 'Data Management & Business Intelligence',
    description:
      'End-to-end B2B customer data, marketing analytics, and data governance project at Data Gyan: authored 20+ T-SQL queries, built 5 reusable Excel/Google Sheets templates, removed 300+ duplicates with Python/pandas, validated 6 quality-issue categories to 98%+ accuracy across 5,000+ records, published 3 Power BI reports, and documented lineage, 15+ glossary terms and metadata for 12 assets.',
    period: 'Oct 2025 – Feb 2026',
    source: 'Data Gyan, Bengaluru — Internship Project',
    tools: ['MS SQL Server', 'Power BI', 'DAX', 'Power Query', 'Excel', 'Google Sheets', 'Python/pandas'],
    github: 'https://github.com/bhagabatabrahma0106-dotcom/End-To-End-Data-Management',
    featured: true,
  },
  {
    title: 'EdTech App Market Analysis',
    description:
      "Analysed EdTech mobile app market data (installs, ratings, reviews) through a full analytics pipeline covering data cleaning, exploratory data analysis, SQL insights, and K-Means clustering. Applied K-Means to segment apps into three performance tiers — identifying top performers like Duolingo and BYJU'S. Built an interactive Power BI dashboard visualising installs, scores, content ratings, and release trends.",
    period: 'Project',
    source: 'Personal Project',
    tools: ['Python', 'pandas', 'NumPy', 'SQL Server', 'Power BI', 'K-Means'],
    github: 'https://github.com/bhagabatabrahma0106-dotcom/EdTech-Analysis',
    featured: false,
  },
];

// Skills
export const skillCategories: SkillCategory[] = [
  {
    category: 'SQL Development',
    icon: 'database',
    color: 'cyan',
    items: [
      'SQL & T-SQL',
      'MS SQL Server',
      'DDL / DML / DCL',
      'JOINs & Subqueries',
      'CTEs & Window Functions',
      'Stored Procedures',
      'Query Optimisation',
      'Data Validation Scripts',
    ],
  },
  {
    category: 'Power BI & Visualisation',
    icon: 'chart',
    color: 'purple',
    items: [
      'Power BI Desktop',
      'DAX Measures & Columns',
      'Power Query (M)',
      'Data Modelling',
      'Interactive Dashboards',
      'KPI Reporting & Cards',
      'Slicers & Report Publishing',
    ],
  },
  {
    category: 'Data Governance',
    icon: 'shield',
    color: 'emerald',
    items: [
      'Collibra',
      'DAMA-DMBOK Principles',
      'Data Stewardship',
      'Metadata Management',
      'Data Lineage',
      'Business Glossary',
      'Data Catalogue & Quality',
      'Lifecycle Management',
    ],
  },
  {
    category: 'Data Engineering',
    icon: 'layers',
    color: 'orange',
    items: [
      'ETL (Basic Scripting)',
      'Cleaning & Deduplication',
      'Pre-/Post-Load Validation',
      'Data Modelling',
      'CSV Automation',
      'Microsoft Fabric',
      'Databricks',
    ],
  },
  {
    category: 'Data Analysis',
    icon: 'activity',
    color: 'pink',
    items: [
      'Data Profiling',
      'Exploratory Data Analysis',
      'Financial Data & Process Analysis',
      'Statistical Summarisation',
      'Root-Cause Analysis',
      'Requirements Gathering',
    ],
  },
  {
    category: 'Excel & Google Sheets',
    icon: 'sheets',
    color: 'indigo',
    items: [
      'VLOOKUP / XLOOKUP',
      'SUMIFS',
      'PivotTables & Power Pivot',
      'Conditional Formatting',
      'Google Sheets QUERY',
      'ARRAYFORMULA',
    ],
  },
  {
    category: 'Python & Programming',
    icon: 'python',
    color: 'cyan',
    items: [
      'Python',
      'pandas',
      'NumPy',
      'X++ (D365 F&O)',
      'Git / GitHub',
    ],
  },
  {
    category: 'AI Skills',
    icon: 'sparkles',
    color: 'purple',
    items: [
      'ChatGPT (SQL, DAX, Python)',
      'Claude',
      'Gemini',
      'Copilot in Power BI & Excel',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: 'tools',
    color: 'emerald',
    items: [
      'Collibra',
      'Microsoft Fabric',
      'Databricks',
      'Dynamics 365 F&O',
      'Power BI Desktop & SSMS',
      'Excel & Google Sheets',
      'VS Code & PowerPoint',
      'GitHub',
    ],
  },
];

// Core Competencies
export const coreCompetencies = [
  'SQL Development (T-SQL)',
  'Power BI & DAX',
  'Data Governance (Collibra, DAMA-DMBOK)',
  'Data Engineering & ETL',
  'Data Profiling & Validation',
  'Financial Process Analysis (D365 F&O)',
  'AI-Assisted Analytics (Copilot & GenAI)',
  'Root-Cause Analysis',
];

// Certifications & Professional Development
export const certifications: Certification[] = [
  {
    title: 'Power BI & DAX — Power Query, Data Modelling & KPI Design',
    issuer: 'Applied through project delivery at Data Gyan',
    date: '2025 – 2026',
    color: 'cyan',
  },
  {
    title: 'SQL for Data Analysis',
    issuer: 'JOINs, Window Functions, CTEs, Stored Procedures & Validation — MS SQL Server',
    date: '2024 – 2025',
    color: 'purple',
  },
  {
    title: 'Python for Data Analysis',
    issuer: 'pandas / NumPy, Data Cleaning & CSV Automation',
    date: '2024 – 2025',
    color: 'emerald',
  },
  {
    title: 'Data Governance Fundamentals',
    issuer: 'DAMA-DMBOK, Stewardship, Metadata, Lineage, Lifecycle & Cataloguing — Data Gyan',
    date: '2025 – 2026',
    color: 'orange',
  },
  {
    title: 'Google Sheets Advanced Analytics',
    issuer: 'QUERY, ARRAYFORMULA, Data Validation & Pivot Tables — Self-directed',
    date: 'Ongoing',
    color: 'pink',
  },
  {
    title: 'Database Management Systems — Grade A',
    issuer: 'B.Tech Coursework, BPUT Odisha',
    date: '2024',
    color: 'indigo',
  },
];

// Services
export const services: Service[] = [
  {
    title: 'Data Analytics & Reporting',
    description:
      'End-to-end analytics pipelines — data profiling, cleaning, transformation, and interactive BI dashboards using SQL Server, Python/pandas, and Power BI.',
    icon: 'chart',
    color: 'cyan',
  },
  {
    title: 'Power BI Dashboard Development',
    description:
      'Designing and publishing interactive Power BI reports with DAX measures, Power Query (M) transformations, KPI cards, slicers, and data modelling.',
    icon: 'bar',
    color: 'purple',
  },
  {
    title: 'SQL Development & Query Optimisation',
    description:
      'Authoring T-SQL scripts, CTEs, window functions, stored procedures, and pre-/post-load validation queries against MS SQL Server.',
    icon: 'database',
    color: 'emerald',
  },
  {
    title: 'Data Governance Consulting',
    description:
      'Implementing Collibra and DAMA-DMBOK-aligned governance: data stewardship, metadata management, business glossary, data catalogue, and lineage mapping.',
    icon: 'shield',
    color: 'orange',
  },
  {
    title: 'D365 F&O Development & Analysis',
    description:
      'Microsoft Dynamics 365 Finance & Operations customisation using X++ and AOT metadata — translating finance and treasury requirements into maintainable workflows.',
    icon: 'gear',
    color: 'pink',
  },
  {
    title: 'Data Quality Management',
    description:
      'Profiling, pre-/post-load SQL validation, Python/pandas deduplication, and reconciliation of multi-source datasets to 98%+ master-data accuracy.',
    icon: 'check',
    color: 'indigo',
  },
];

// Statistics
export const statistics: Statistic[] = [
  { value: 5000, suffix: '+', label: 'B2B Records Profiled', icon: 'records' },
  { value: 3, suffix: '', label: 'Power BI Reports Published', icon: 'chart' },
  { value: 20, suffix: '+', label: 'T-SQL Queries Authored', icon: 'database' },
  { value: 98, suffix: '%', label: 'Master Data Accuracy', icon: 'check' },
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    name: 'Mentor — Data Gyan',
    role: 'Senior Data Analyst',
    company: 'Data Gyan, Bengaluru',
    text: 'Bhagabata demonstrated exceptional attention to detail in data validation and T-SQL scripting. His ability to apply data governance principles in a real-world B2B analytics project and achieve 98%+ master-data accuracy was impressive for an intern.',
    avatar: 'DG',
  },
  {
    name: 'Technical Lead',
    role: 'D365 F&O Technical Trainer',
    company: 'Gohra Technologies',
    text: 'Bhagabata showed strong analytical thinking and quickly grasped complex D365 F&O concepts. His SQL skills and understanding of enterprise finance workflows were well above the training cohort average.',
    avatar: 'GT',
  },
];

// Languages
export const languages = [
  { name: 'Odia', proficiency: 'Native' },
  { name: 'English', proficiency: 'Professional Proficiency' },
];

// Achievements
export const achievements = [
  'Validated data across 6 quality-issue categories with pre-/post-load SQL checks, achieving 98%+ final master data accuracy across 5,000+ B2B customer records.',
  'Automated deduplication, null handling and column standardisation with Python/pandas, removing 300+ duplicate records before SQL load.',
  'Built and published 3 Power BI reports using Power Query and DAX to track lead volume, conversion rates and campaign reach at Data Gyan.',
  'Developed a custom Fixed Deposit Treasury Management capability in Dynamics 365 F&O using X++ and AOT tables/forms with approval workflows and audit traceability.',
];

// Professional Interests
export const professionalInterests = [
  'Data storytelling and dashboard design — exploring how visual hierarchy influences business decision-making',
  'Open data projects and SQL query challenges — regularly practising on analytical problem sets',
  'Following developments in data governance standards (DAMA-DMBOK updates, data mesh architecture)',
];
