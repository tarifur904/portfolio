export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/tarifur/',
  github: 'https://github.com/tarifur904',
  resume: './tarifur-rahman-resume.pdf',
  certificate: 'https://www.udacity.com/certificate/e/8f2832b4-c3cf-472a-bdc7-85d13b9ee8d7',
} as const;

export const employers = ['Best Buy', 'UPS', 'Charter Communications', 'Tipico North America', 'LeoVegas Group'];

export const experience = [
  { company: 'LeoVegas Group (previously Tipico North America)', title: 'Senior Analytics Engineer', date: 'Mar 2024 – Present', summary: 'Own analytics engineering roadmaps, source-of-truth data products, scalable models, and cross-functional delivery.' },
  { company: 'Tipico North America / LeoVegas Group', title: 'Analytics Engineer', date: 'Mar 2022 – Mar 2024', summary: 'Built governed transformations, reporting datasets, KPI logic, and reliable analytics pipelines.' },
  { company: 'Charter Communications', title: 'Business Intelligence Analyst', date: 'Sep 2021 – Mar 2022', summary: 'Designed operational reporting datasets and automated Tableau reports, partnering on KPIs and data quality.' },
  { company: 'UPS', title: 'Business Intelligence Analyst', date: 'Nov 2019 – Aug 2021', summary: 'Developed SQL and Tableau solutions for operational performance and reporting accuracy.' },
  { company: 'Best Buy', title: 'Business Intelligence Analyst', date: 'Jul 2018 – Nov 2019', summary: 'Built marketing and campaign dashboards, validated reporting and translated business requirements into metrics.' },
];

export const capabilities = [
  { title: 'Building trusted data products', text: 'Dimensional models, incremental ELT, metric definitions, testing, lineage and reliable consumption.', tags: 'SQL · dbt · BigQuery · Airflow' },
  { title: 'Connecting data to decisions', text: 'Turn ambiguous business needs into product, finance and marketing insights and scalable analytics solutions.', tags: 'Product analytics · Finance · Experimentation' },
  { title: 'Leading engineering initiatives', text: 'Own roadmaps, align technical and business stakeholders, improve standards and mentor engineers.', tags: 'Architecture · Governance · Mentorship' },
  { title: 'Accelerating with AI', text: 'Create reusable AI workflows and governed self-service analytics with human validation.', tags: 'Python · MCP · Agentic AI · Sigma' },
];

export const cases = [
  {
    id: 'platform',
    type: 'Data platform',
    title: 'An enterprise analytics ecosystem',
    summary: 'Owned source-of-truth KPI datasets and transformation pipelines across multiple products and markets, supporting 500M+ records.',
    takeaway: '500M+ records',
    label: 'Scale of governed analytics data',
    stack: ['dbt', 'BigQuery', 'Airflow', 'SQL'],
    problem: 'Multiple products and markets needed consistent metrics and reliable, scalable consumption of analytics data.',
    approach: 'Designed transformations and warehouse schemas around defined grains, stable identifiers and incremental processing. Standardized KPI definitions and validation, and partnered with engineering and business teams to deliver reusable data products.',
    outcome: 'A trusted analytics foundation with improved query performance. Partitioning and clustering reduced BigQuery scan volume from 188 GB to 13 GB (approximately 93%) for the optimized workload.',
  },
  {
    id: 'semantic',
    type: 'BI modernization',
    title: 'Trusted metrics and self-service analytics',
    summary: 'Modernized BI workflows through reusable models, consistent metric definitions and governed AI-powered self-service analytics in Sigma.',
    takeaway: 'One metric layer',
    label: 'Consistent definitions across reporting',
    stack: ['Sigma', 'Domo', 'dbt', 'Semantic layers'],
    problem: 'Self-service analytics works only when users and tools agree on metric definitions and data can be trusted.',
    approach: 'Supported BI modernization with curated datasets and standardized business definitions. Grounded Sigma AI workflows in approved data and retained human validation for analytical outputs.',
    outcome: 'A more reusable analytics layer and a clearer path for stakeholders to access consistent metrics without reinventing business logic.',
  },
  {
    id: 'business',
    type: 'Product & finance',
    title: 'From ambiguous signals to better decisions',
    summary: 'Investigated discrepancies in registration journeys, customer behavior and financial reporting, working across business and engineering teams.',
    takeaway: 'Business-first',
    label: 'Reliable evidence for decisions',
    stack: ['SQL', 'Product analytics', 'Finance', 'QA'],
    problem: 'Inconsistent metrics can make genuine customer behavior look like a tracking problem—or conceal real operational issues.',
    approach: 'Compared tracked events and reported metrics with source records, isolated discrepancies, and aligned stakeholders on fixes at the source rather than fragile reporting workarounds.',
    outcome: 'More reliable reporting and clearer visibility into the drivers of business KPIs; validated changes against customer and source records.',
  },
  {
    id: 'ai',
    type: 'Engineering productivity',
    title: 'AI-enabled engineering workflows',
    summary: 'Created reusable AI-assisted workflows for SQL and dbt development, validation and troubleshooting with engineering conventions and business context.',
    takeaway: '10+ hours/week',
    label: 'Manual effort saved through AI workflows',
    stack: ['Claude Code', 'MCP', 'Python', 'Automation'],
    problem: 'Repeating context-heavy engineering tasks slows delivery, while unvalidated AI output can introduce errors.',
    approach: 'Made engineering conventions and domain context reusable in AI skills, broke complex work into smaller steps, and emphasized review, data validation and human accountability.',
    outcome: 'Reduced my manual engineering effort by over 10 hours each week and made reusable practices more accessible to the team.',
  },
];
