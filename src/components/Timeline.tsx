import { Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  companyUrl?: string;
  summary?: string;
  description: string | string[];
  icon: 'work' | 'education';
  skills: string[];
}

const timelineData: TimelineItem[] = [
  {
    year: 'Feb 2026 - Present',
    title: 'Data Engineer',
    company: 'Bank of Canada',
    summary:
      'Supporting Bank of Canada economists and analysts by building data pipelines and internal tools that help them access and use financial and economic data.',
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
    icon: 'work',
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
    summary:
      'Building a student rewards platform that connects students with local businesses through exclusive deals and promotions.',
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
    icon: 'work',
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
    summary:
      "Supported the modernization of Canada's rail safety data infrastructure by migrating legacy Oracle data pipelines to Azure Databricks and improving data processing, reliability, and governance.",
    description: [
      'Migrated legacy Oracle pipelines to Azure Databricks for rail safety data, achieving a 15x performance improvement (reduced runtime from 30 minutes to 2 minutes).',
      'Built 30+ reference and transaction tables (5M+ rows) using PySpark, Delta Lake, and medallion architecture with bronze/silver/gold layers.',
      'Built an automated data quality testing framework to validate null values and referential integrity, preventing errors from reaching production dashboards.',
      'Created comprehensive documentation for migrated pipelines and replaced static mapping tables with dynamic transformations, eliminating monthly manual maintenance.',
      'Managed Unity Catalog permissions across 5+ schemas and collaborated in Agile sprints using Azure DevOps for Git version control, pull requests, code reviews, and bi-weekly sprint planning.',
    ],
    icon: 'work',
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
    summary:
      'Contributed to the development and maintenance of government web applications, focusing on digital services, process automation, and application reliability.',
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
    icon: 'work',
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
    summary:
      'Supported data analytics and reporting initiatives through large-scale data processing, statistical analysis, data quality improvements, and automation.',
    description: [
      "Created a data pipeline and automation script to import and clean third-party vendor data into SQL databases, enabling daily processing of 5K+ records that couldn't be handled manually.",
      'Developed SQL queries and designed Power BI dashboards to visualize data sets of 100M+ rows.',
      'Built 2 reusable Python and R scripts that remain in active use by the team.',
      'Found inconsistencies affecting ~15% of records in large datasets and suggested fixes which were then implemented.',
    ],
    icon: 'work',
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
    description:
      'GPA of 3.77/4. Coursework: Strategic Business Intelligence, Advanced Database Design and SQL, and Business Analytics and Advanced BI.',
    icon: 'education',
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
    description: [
      'Created training documents and videos for future new hires onboarding.',
      'Provided technical assistance and support to customers via phone, email, and online chat.',
      'Troubleshoot and resolve technical issues, answered employee questions, and provided training and guidance as needed.',
      'Documented customer interactions and technical issues in a fast-paced, deadline-driven environment.',
    ],
    icon: 'work',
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
    description: [
      'Worked in a team of 10-15 professionals whose mandate was to provide innovative and strategic technology solutions to City of Ottawa employees.',
      'Responsible for providing technical assistance and support to customers via phone, email, and online chat. Duties included troubleshooting and resolving technical issues, answering employee questions, and providing training and guidance as needed.',
      'Documented customer interactions and technical issues in a detailed/accurate manner in a fast-paced, deadline-driven environment.',
    ],
    icon: 'work',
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
    <section id="timeline" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience & Education
        </motion.h2>

        <div className="relative">
          {/* centre line only on desktop */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gray-200" />

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`
                  flex flex-col items-center
                  md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}
                `}
              >
                {/* content */}
                <div className="w-full md:w-1/2 px-8">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`
                      bg-white p-6 rounded-lg shadow-md
                      text-center
                      ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}
                    `}
                  >
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium mb-2">
                      {item.year}
                    </span>

                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-medium underline-offset-2 hover:underline ${
                          index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        {item.company}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <p className="text-indigo-600 font-medium">{item.company}</p>
                    )}

                    <div className="text-gray-600 mt-3 text-left space-y-2">
                      {item.summary && (
                        <p className="text-gray-700 font-medium">{item.summary}</p>
                      )}
                      {item.icon === 'education' ? (
                        <p>
                          GPA of <strong>3.77/4</strong> (Dean's Honour List). Coursework: Strategic Business Intelligence, Advanced Database Design and SQL, and Business Analytics and Advanced BI.
                          <br />
                          <a
                            href="https://www.algonquincollege.com/sat/program/bachelor-of-technology-in-business-systems-development/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 underline"
                          >
                            Learn more
                          </a>
                        </p>
                      ) : Array.isArray(item.description) ? (
                        <ul className="list-disc list-inside space-y-1 text-left">
                          {item.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>{item.description}</p>
                      )}
                    </div>

                    {item.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                        {item.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center z-10 my-4 md:my-0"
                >
                  {item.icon === 'work' ? (
                    <Briefcase className="w-6 h-6 text-white" />
                  ) : (
                    <GraduationCap className="w-6 h-6 text-white" />
                  )}
                </motion.div>

                {/* placeholder for opposite side (desktop only) */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
