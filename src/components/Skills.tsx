import { useState } from 'react';
import { Code, Database, BrainCircuit, Cloud, BarChart3, Terminal, Layers, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const coreSkills = [
  'Python',
  'SQL',
  'Azure Databricks',
  'PySpark',
  'Delta Lake',
  'TypeScript',
  'React',
  'Next.js',
  'Flutter',
  'Go',
  'PostgreSQL',
  'Supabase',
  'Generative AI',
  'AI Agents',
  'Azure DevOps',
  'CI/CD',
];

const skillCategories = [
  {
    id: 'data-engineering',
    category: 'Data Engineering',
    shortLabel: 'Data Eng',
    icon: Database,
    skills: [
      'Azure Databricks',
      'Apache Spark',
      'PySpark',
      'Delta Lake',
      'Unity Catalog',
      'Lakeflow Jobs',
      'Azure Data Factory',
      'Azure Data Lake Storage (ADLS Gen2)',
      'ETL/ELT',
      'Medallion Architecture',
      'Data Modelling',
      'Data Warehousing',
      'Data Quality',
      'Distributed Computing',
    ],
  },
  {
    id: 'programming-databases',
    category: 'Programming & Databases',
    shortLabel: 'Languages & DBs',
    icon: Terminal,
    skills: [
      'Python',
      'SQL',
      'Java',
      'Kotlin',
      'Go',
      'JavaScript',
      'TypeScript',
      'Dart',
      'R',
      'PostgreSQL',
      'MySQL',
      'SQL Server',
      'BigQuery',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'software-engineering',
    category: 'Software Engineering',
    shortLabel: 'Software Eng',
    icon: Code,
    skills: [
      'React',
      'Next.js',
      'Flutter',
      'Supabase',
      'Spring Boot',
      'Spring Security',
      'REST APIs',
      'Full-Stack Development',
      'Software Architecture',
      'Object-Oriented Programming',
      'Unit Testing',
      'Integration Testing',
      'Regression Testing',
      'Golden File Testing',
      'Automated Code Review',
      'AI-Assisted Development',
    ],
  },
  {
    id: 'ml-ai',
    category: 'Machine Learning & AI',
    shortLabel: 'ML & AI',
    icon: BrainCircuit,
    skills: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'AI Agents',
      'Agentic Workflows',
      'AI Orchestration',
      'Multi-Agent Systems',
      'Tool Calling',
      'Context Engineering',
      'Prompt Engineering',
      'Machine Learning',
      'Predictive Analytics',
      'TensorFlow',
      'PyTorch',
      'MediaPipe',
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud & DevOps',
    shortLabel: 'Cloud & DevOps',
    icon: Cloud,
    skills: [
      'Microsoft Azure',
      'AWS',
      'Azure DevOps',
      'Git',
      'GitHub',
      'Docker',
      'CI/CD',
      'Cloudflare',
      'Vercel',
      'Zero Trust',
      'DNS',
      'Agile',
    ],
  },
  {
    id: 'data-analytics',
    category: 'Data Analytics',
    shortLabel: 'Analytics',
    icon: BarChart3,
    skills: [
      'Power BI',
      'Tableau',
      'SAS Viya',
      'Statistical Analysis',
      'Data Visualization',
      'Exploratory Data Analysis',
    ],
  },
];

type TabId = 'core' | 'all' | (typeof skillCategories)[number]['id'];

export default function Skills() {
  const [activeTab, setActiveTab] = useState<TabId>('core');

  const selectedCategory = skillCategories.find((c) => c.id === activeTab);

  return (
        <section id="skills" className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-2">
            Skills &amp; Expertise
          </h2>
        </motion.div>

            {/* Compact Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('core')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${activeTab === 'core'
                    ? 'bg-accent text-black'
                    : 'bg-line text-slate-300 hover:bg-slate-700'
                  }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Overview
              </button>

              {skillCategories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeTab === cat.id;
                return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-accent text-black'
                    : 'bg-line text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                { cat.shortLabel }
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${activeTab === 'all'
                ? 'bg-accent text-black'
                : 'bg-line text-slate-300 hover:bg-slate-700'
              }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            All
          </button>
      </div>

      {/* Active View */}
      <AnimatePresence mode="wait">
        {activeTab === 'all' ? (
          <motion.div
            key="all"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {skillCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="bg-panel border border-line p-5 rounded-sm flex flex-col text-left"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 bg-line rounded-full flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{category.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-line text-slate-200 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="bg-panel border border-line rounded-sm p-5 md:p-6"
          >
            <div className="flex flex-wrap justify-center gap-2">
              {(selectedCategory ? selectedCategory.skills : coreSkills).map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-line text-slate-200 rounded-full text-sm font-medium shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </section >
  );
}