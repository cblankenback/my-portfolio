import { ChevronDown, ExternalLink } from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  companyUrl?: string;
  summary: string;
  description: string | string[];
  type: 'work' | 'education';
  skills: string[];
}

const timelineData: TimelineItem[] = [
  {
    year: 'Feb 2026 - Present',
    title: 'Data Engineer',
    company: 'Bank of Canada',
    summary: 'I maintain four pipelines that process millions of financial and economic records for economists and analysts.',
    description: [
      'Develop and maintain 4 production data pipelines using Azure Databricks, Python, PySpark, SQL, and Delta Lake, processing millions of records.',
      'Integrate AI models into data pipelines to extract information from unstructured data and generate structured columns for downstream analytics.',
      'Developed an on-demand AI-powered pull request review pipeline with tool calling capabilities to retrieve code changes, query Databricks tables, and post review comments.',
      'Designed context engineering workflows for automated code reviews, providing relevant information upfront to reduce unnecessary tool calls.',
      'Migrated pipeline orchestration from Azure Data Factory (ADF) to Databricks Lakeflow Jobs.',
      'Improved a shared data engineering framework by building reusable view management utilities used across pipelines to retain access permissions during deployments.',
      'Reduced daily pipeline runtime by 5 minutes by replacing unnecessary Parquet reads and writes with DataFrame transformations.',
      'Build ingestion and transformation workflows using REST APIs, incremental processing, dimensional modelling, and a layered data architecture (Raw, Standardized, and Curated).',
      'Contributed to an internal data management application using React, Go, and Databricks REST APIs.',
      'Maintain and troubleshoot CI/CD pipelines using Azure DevOps to deploy code across development, staging, and production environments.',
      'Manage production releases, resolve incidents and data discrepancies, and work closely with testers and stakeholders.',
      'Placed 2nd in an internal AI hackathon as part of a five-person team, developing a real-time sentiment analysis dashboard using generative AI, web data extraction, and HTMX.',
    ],
    type: 'work',
    skills: [
      'Azure Databricks',
      'PySpark',
      'Python',
      'SQL',
      'Delta Lake',
      'Lakeflow Jobs',
      'Unity Catalog',
      'REST APIs',
      'React',
      'Go',
      'Generative AI',
      'Tool Calling',
      'Context Engineering',
      'HTMX',
      'Azure DevOps',
      'CI/CD',
      'Agile',
    ],
  },
  {
    year: 'Sep 2025 - Present',
    title: 'Founding Engineer',
    company: 'Mylo Campus',
    companyUrl: 'https://mylocampus.ca',
    summary: 'I built the mobile and web apps for a student rewards platform with 450+ registered users.',
    description: [
      'Architected and developed a mobile and web platform using Flutter, React, Next.js, and Supabase.',
      'Designed PostgreSQL database schemas, authentication, backend integrations, and business management functionality.',
      'Set up development, staging, and production environments with CI/CD pipelines to manage deployments between environments.',
      'Configured Cloudflare DNS and Zero Trust access controls to secure development and staging environments.',
      'Implemented unit, integration, and golden file regression tests to maintain application reliability.',
      'Use multi-agent AI development workflows to coordinate planning, implementation, and code reviews.',
      'Conducted AI-assisted penetration testing to identify application security vulnerabilities.',
      'Launched in fall 2026, gaining 450+ registered users.',
      "Supported partnerships with the Carleton University Students' Association (CUSA) and Chick-fil-A, including a promotional campaign offering 200 free sandwiches.",
    ],
    type: 'work',
    skills: [
      'Flutter',
      'Dart',
      'React',
      'Next.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Cloudflare',
      'Zero Trust',
      'CI/CD',
      'GitHub',
      'Full-Stack Development',
      'Multi-Agent Systems',
      'Unit & Integration Testing',
      'Golden File Testing',
    ],
  },
  {
    year: 'Sep 2025 - Feb 2026',
    title: 'Data Engineer',
    company: 'Transport Canada',
    summary: 'I migrated rail safety pipelines from Oracle to Azure Databricks, cutting runtime from 30 minutes to 2.',
    description: [
      'Migrated legacy Oracle pipelines to Azure Databricks for rail safety data, achieving a 15x performance improvement (reduced runtime from 30 minutes to 2 minutes).',
      'Built 30+ reference and transaction tables (5M+ rows) using PySpark, Delta Lake, and medallion architecture with bronze/silver/gold layers.',
      'Built an automated data quality testing framework to validate null values and referential integrity, preventing errors from reaching production dashboards.',
      'Created comprehensive documentation for migrated pipelines and replaced static mapping tables with dynamic transformations, eliminating monthly manual maintenance.',
      'Managed Unity Catalog permissions across 5+ schemas and collaborated in Agile sprints using Azure DevOps for Git version control, pull requests, code reviews, and bi-weekly sprint planning.',
    ],
    type: 'work',
    skills: [
      'Azure Databricks',
      'PySpark',
      'Delta Lake',
      'Unity Catalog',
      'Azure Data Factory',
      'Data Pipelines',
      'Data Engineering',
      'Python',
      'Oracle',
      'SQL',
      'Data Quality',
      'Azure DevOps',
      'Git',
      'Medallion Architecture',
      'ETL/ELT',
      'Pipeline Migration',
      'Agile',
    ],
  },
  {
    year: 'May 2025 - Sep 2025',
    title: 'Software Developer (Co-op)',
    company: 'Natural Resources Canada (NRCan)',
    summary: 'I helped build three public web apps and added autosave so people could keep their progress on long forms.',
    description: [
      'Helped develop 3 full-stack public-facing web applications using Power Pages for front-end interfaces and Power Automate/Dynamics 365 for backend CRM workflows.',
      'Built auto-save functionality using REST APIs to prevent data loss on lengthy government forms, automatically saving user progress after typing inactivity.',
      'Assisted in creating internal tools and documentation to extract CRM data for reporting purposes.',
      'Participated in Agile Scrums over 4 months, contributing to user story management and task tracking through Azure DevOps.',
      'Customized user interfaces and business logic using Power Apps / Power Automate to improve usability for government staff.',
      'Contributed to writing user stories and technical requirements in Azure DevOps to support sprint development.',
      'Performed comprehensive regression testing across multiple applications to ensure system reliability.',
      'Researched Playwright implementation for automated testing and created documentation and demo for potential team adoption.',
      'Supported UAT issue resolution by collaborating with senior developers to identify and implement fixes.',
      'Documented technical procedures including Playwright setup guides and auto-save implementation steps.',
    ],
    type: 'work',
    skills: [
      'Agile Methodologies',
      'Microsoft Power Apps',
      'Microsoft Power Automate',
      'Power Pages',
      'Dynamics 365',
      'Microsoft Power BI',
      'Azure DevOps',
      'SQL',
      'User Story Development',
      'Unit Testing',
      'Quality Assurance (QA)',
      'User Acceptance Testing (UAT)',
      'Technical Writing',
      'JavaScript',
    ],
  },
  {
    year: 'May 2024 - Aug 2024',
    title: 'Data Analyst (Co-op)',
    company: 'Canada Revenue Agency',
    summary: 'I automated daily imports of 5,000+ records and built Power BI dashboards for datasets with over 100 million rows.',
    description: [
      "Created a data pipeline and automation script to import and clean third-party vendor data into SQL databases, enabling daily processing of 5K+ records that couldn't be handled manually.",
      'Developed SQL queries and designed Power BI dashboards to visualize data sets of 100M+ rows.',
      'Built 2 reusable Python and R scripts that remain in active use by the team.',
      'Found inconsistencies affecting ~15% of records in large datasets and suggested fixes which were then implemented.',
    ],
    type: 'work',
    skills: [
      'SQL',
      'Power BI',
      'Python',
      'R',
      'Data Pipelines',
      'Data Cleaning',
      'Large Dataset Analysis',
      'Machine Learning',
      'Business Intelligence',
      'Agile Methodologies',
      'Pandas',
      'Jupyter',
      'SAS Viya',
    ],
  },
  {
    year: 'Sep 2021 - Dec 2025',
    title: 'Bachelor of Technology (Honours), Business Systems Development',
    company: 'Algonquin College of Applied Arts and Technology',
    summary: "Dean’s Honour List · GPA 3.77/4",
    description:
      'Coursework: Strategic Business Intelligence, Advanced Database Design and SQL, and Business Analytics and Advanced BI.',
    type: 'education',
    skills: [
      'Data Analytics & BI',
      'Advanced SQL',
      'Software Development (Java, Spring Boot)',
      'Data Structures & Algorithms',
      'Database Design',
      'Enterprise Application Development',
      'Strategic Business Intelligence',
      'Project Management & Agile',
    ],
  },
  {
    year: 'May 2023 - Aug 2023',
    title: 'Info Tech User Support Assistant (Internship)',
    company: 'City of Ottawa',
    summary: 'I created onboarding guides and videos and helped staff troubleshoot technical issues.',
    description: [
      'Created training documents and videos for future new hires onboarding.',
      'Provided technical assistance and support to customers via phone, email, and online chat.',
      'Troubleshoot and resolve technical issues, answered employee questions, and provided training and guidance as needed.',
      'Documented customer interactions and technical issues in a fast-paced, deadline-driven environment.',
    ],
    type: 'work',
    skills: [
      'User Support',
      'Troubleshooting',
      'Documentation',
      'Communication',
      'Time Management',
      'Self-Motivation',
      'Remote Tools',
      'Project Management',
    ],
  },
  {
    year: 'May 2022 - Aug 2022',
    title: 'Info Tech User Support Assistant (Internship)',
    company: 'City of Ottawa',
    summary: 'I provided technical support to city employees by phone, email and chat.',
    description: [
      'Worked in a team of 10-15 professionals whose mandate was to provide innovative and strategic technology solutions to City of Ottawa employees.',
      'Responsible for providing technical assistance and support to customers via phone, email, and online chat. Duties included troubleshooting and resolving technical issues, answering employee questions, and providing training and guidance as needed.',
      'Documented customer interactions and technical issues in a detailed/accurate manner in a fast-paced, deadline-driven environment.',
    ],
    type: 'work',
    skills: [
      'User Support',
      'Teamwork',
      'Troubleshooting',
      'Documentation',
      'Communication',
    ],
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center leading-tight mb-8 md:mb-12">Experience & Education</h2>
        <div className="divide-y divide-line">
          {timelineData.map(item => (
            <article key={item.year} className="grid md:grid-cols-[14rem_1fr] gap-2 py-5 md:py-7">
              <p className="font-mono text-sm text-muted md:pt-1">{item.year}</p>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-tight">{item.title}</h3>
                <p className="text-accent mt-1">
                  {item.companyUrl ? (
                    <a href={item.companyUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline">
                      {item.company}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ) : item.company}
                </p>
                <p className="mt-2 text-slate-300">{item.summary}</p>
                <details className="group text-muted">
                  <summary className="inline-flex min-h-11 items-center gap-2 cursor-pointer text-sm font-medium text-accent list-none [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Read more</span>
                    <span className="hidden group-open:inline">Show less</span>
                    <span className="sr-only"> about {item.title} at {item.company}, {item.year}</span>
                    <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
                  </summary>
                  {Array.isArray(item.description) ? (
                    <ul className="list-disc pl-5 space-y-2 marker:text-accent">
                      {item.description.map(point => <li key={point}>{point}</li>)}
                    </ul>
                  ) : (
                    <p>{item.description}</p>
                  )}
                  {item.type === 'education' && (
                    <a href="https://www.algonquincollege.com/sat/program/bachelor-of-technology-in-business-systems-development/"
                      target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      Program details
                    </a>
                  )}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-line text-slate-200 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
