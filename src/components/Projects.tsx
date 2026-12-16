import { useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import myloCampusImg from "../assets/mylocampus.png";
import bocHackathonImg from "../assets/boc-hackathon.png";
import hackathonImg from "../assets/hackathon.png";
import ossoImg from "../assets/osso.png";
import dash1Img from "../assets/powerbi.png";
import studygroupImg from "../assets/studygroup.png";
import hackathonMeImg from "../assets/hackathonme.jpeg";
import androidImg from "../assets/android.png";
import amazonImg from "../assets/amazon.png";
import portfolioImg from "../assets/profolio.png";
import azureDataImg from "../assets/azuredata.png";

// TypeScript type for a project
interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  website?: string;
  video?: string;
  details: string[];
  image: string;
  modalImage?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
}

// Type for ProjectModal props
interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const projectsData: Project[] = [
  {
    title: 'Mylo Campus (Founding Engineer · 450+ Users)',
    description: 'Student rewards platform connecting university students with local businesses through exclusive deals and promotions.',
    tech: ['Flutter', 'React', 'Next.js', 'Supabase', 'PostgreSQL', 'Cloudflare', 'CI/CD'],
    website: 'https://mylocampus.ca',
    details: [
      'Problem: University students want accessible local discounts while local businesses need a direct way to reach and retain campus customers.',
      'Solution: Architected and built a cross-platform mobile and web student rewards platform using Flutter, React, Next.js, and Supabase.',
      'Key Features:',
      '  - Cross-platform mobile app (Flutter) and web platform (React & Next.js)',
      '  - PostgreSQL database schemas, authentication, backend integrations, and business management functionality on Supabase',
      '  - Development, staging, and production CI/CD pipelines secured with Cloudflare DNS and Zero Trust access controls',
      '  - Unit, integration, and golden file regression testing alongside AI-assisted penetration testing',
      "Impact: Launched in fall 2026 with 450+ registered users and supported partnerships with the Carleton University Students' Association (CUSA) and Chick-fil-A, including a 200 free sandwiches campaign."
    ],
    image: myloCampusImg,
    imageFit: 'contain',
    imageBg: '#0029f2',
  },
  {
    title: 'KellerApp (uOttaHack 7 Hackathon Winner 🥇 850+ participants)',
    description: 'Real-time British Sign Language (BSL) translator web app.',
    tech: ['Python', 'Streamlit', 'MediaPipe', 'Groq AI API', 'REST APIs'],
    github: 'https://github.com/cblankenback/KellerApp',
    video: 'https://dorahacks.io/buidl/21663/',
    details: [
      'Problem: Communication barriers for individuals using British Sign Language.',
      'Solution: Developed an interactive, real-time translator using gesture recognition and AI.',
      'Key Features: Real-time gesture-to-text translation, video demonstrations from SignBSL.com, interactive practice mode.',
      'Impact: Won 1st place and Best Use of Streamlit out of 850+ participants at uOttaHack 7.'
    ],
    image: hackathonMeImg,
    modalImage: hackathonImg,
  },
  {
    title: 'Real-Time Sentiment Analysis Dashboard (Bank of Canada AI Hackathon 🥈 2nd Place)',
    description: 'Interactive real-time sentiment analysis dashboard built in a 5-person team for the Bank of Canada internal AI hackathon (May 2026).',
    tech: ['Python', 'Generative AI', 'HTMX', 'Web Data Extraction', 'Data Visualization'],
    details: [
      'Problem: Analysts needed a fast way to monitor and visualize shifting sentiment signals from live web sources in real time.',
      'Solution: Built an interactive sentiment analysis dashboard combining automated web data extraction, generative AI classification, and dynamic HTMX updates.',
      'Key Features:',
      '  - Automated web data extraction pipeline feeding live unstructured text',
      '  - Generative AI-powered sentiment extraction and signal scoring',
      '  - Interactive, lightweight data visualization UI built with HTMX and Python',
      'Impact: Placed 2nd overall in the May 2026 internal Bank of Canada AI Hackathon as part of a five-person team.'
    ],
    image: bocHackathonImg,
    imageFit: 'contain',
    imageBg: '#074866',
  },
  {
    title: 'Azure Data Engineering Project on COVID-19 Dataset',
    description: 'End-to-end cloud ETL and analytics for COVID-19 data.',
    tech: ['Azure Data Lake', 'Azure Key Vault', 'Python', "PySpark", 'Azure Data Factory', 'Azure Databricks', 'Azure Synapse', 'Power BI'],
    github: 'https://github.com/cblankenback/covid19-canada-azure-pipeline',
    details: [
      'Problem: End-to-end cloud ETL and analytics for COVID-19 data.',
      'Solution: Built a scalable data pipeline using Azure services.',
      'Key Features:',
        'Data Sources (15k+ rows):',
        '  - COVID-19 death data set (Health Canada)',
        '  - COVID-19 vaccine data set (Health Canada)',
        '  - Population data set (Statistics Canada)',
        'Azure Data Lake Gen2: Raw-data landing zone and transformed-data zone.',
        'Azure Data Factory:',
          '  - Ingest raw CSV/JSON into Data Lake',
          '  - Trigger Databricks notebooks for cleaning & transformation',
        'Databricks (PySpark):',
          '  - Clean nulls/blanks and cast types',
          '  - Build snow flake schema: dim_date, dim_province, dim_population, fact_covid, fact_vaccination',
          '  - Write transformed CSV back to Data Lake',
        'Azure Synapse/SQL: Ingest transformed CSV into relational tables.',
        'Power BI Dashboard:',
          '  - Connect to Azure SQL tables',
          '  - KPI cards, time series charts, filled map by province, and % metrics',
      'Impact: Demonstrates scalable, maintainable cloud ETL and analytics for real-world data.'
    ],
    image: azureDataImg,
  },
  {
    title: 'OSSO Automation Project',
    description: 'Script to automate manual data entry for a local organization, saving ~16 hours/month.',
    tech: ['Python', 'Pandas', 'Excel Automation', 'Power Automate'],
    details: [
      'Problem: Manual Excel data entry into accounting software took 2 days/month and required thousands of repetitive clicks.',
      'Solution: Automated the process with a Python script using Pandas.',
      'Key Features:',
      '- Excel parsing and transformation',
      '- Auto-formatting and validation',
      '- Integration with data input system',
      '- Reduced manual effort from thousands of clicks to just a few',
      'Impact: Saved OSSO ~16 hours of manual work monthly; reduced human error; process time dropped from 2 days to only 30 minutes.'
    ],
    image: ossoImg,
  },
  {
    title: 'Power BI and Machine Learning on Video Game Sales',
    description: 'Power BI dashboard and ML model to predict video game genres using sales data.',
    tech: ['Python', 'Pandas', 'Random Forest', 'Power BI', 'Jupyter Notebook'],
    github: 'https://github.com/cblankenback/Database-Power-BI-dashboard-Machine-learning-group-project',
    details: [
      "Problem: Wanted to understand if sales data could predict a game's genre.",
      'Solution: Trained a random forest classifier on a dataset of 35,000+ entries.',
      'Key Features: Exploratory data analysis in Jupyter, Python data preparation, Random forest with ~50% accuracy, Power BI visuals showing key patterns.',
      'Impact: Gained insights into features affecting game genres; supported learning in predictive analytics.'
    ],
    image: dash1Img,
  },
  {
    title: 'Study Group Finder (WebApp + Restful API)',
    description: 'Web app that helps students organize and join study groups.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'Azure', 'Thymeleaf', 'CRUD', 'RestFul APIs'],
    github: 'https://github.com/cblankenback/study.group.finder',
    details: [
      'Problem: Students struggled to find and organize study partners.',
      'Solution: Created a platform where users can join or create groups by course.',
      'Key Features: Group creation/joining system, secure login with Spring Security, deployed on Azure using Docker.',
      'Impact: Helped improve peer collaboration; publicly hosted for student use.'
    ],
    image: studygroupImg,
  },
  {
    title: 'Employee Task Manager (Android + Restful API)',
    description: 'Android app and RESTful backend to manage employee tasks.',
    tech: ['Java', 'Spring Boot', 'Android', 'Spring Security', 'GitHub', 'CRUD', 'RestFul APIs'],
    github: 'https://github.com/cblankenback/TaskManager',
    details: [
      'Problem: Wanted to make a secure, mobile-friendly task management system.',
      'Solution: Built both an Android app and secure API backend.',
      'Key Features: Token-based authentication, CRUD operations for managing tasks, unit testing for backend reliability.',
      'Impact: Delivered a working prototype that could scale for small teams.'
    ],
    image: androidImg,
  },
  {
    title: 'Amazon Delivery Performance Analysis',
    description: 'Tableau dashboard analyzing Canada Post delivery data for Amazon.',
    tech: ['Tableau', 'SQL', 'Data Visualization', 'Delivery KPIs'],
    details: [
      "Problem: We wanted to evaluate Canada Post's delivery performance on Amazon's delivery data.",
      'Solution: As a team, we cleaned and analyzed the data and built a Tableau dashboard.',
      'Key Features: Regional breakdown of delays and on-time deliveries, visual drill-downs for late package trends, SQL-based and python data preparation and filtering.',
      'Impact: Helped identify key regions causing delays; supported discussions on improving logistics.'
    ],
    image: amazonImg,
  },
  {
    title: 'Personal Portfolio Website',
    description: 'Modern, interactive portfolio built with React, TypeScript, Tailwind CSS, and Cursor.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide', 'Cursor'],
    github: 'https://github.com/cblankenback/my-portfolio',
    details: [
      'Problem: Needed a professional, visually appealing way to showcase my projects and skills online.',
      'Solution: Built a custom portfolio using a modern React stack, with a focus on clean design and interactivity.',
      'Key Features:',
      '- Responsive, mobile-friendly layout',
      '- Animated sections and modals (Framer Motion)',
      '- Tailwind CSS for rapid, utility-first styling',
      '- Lucide icons for a modern look',
      '- Project data-driven rendering and modals',
      '- Built and iterated using Cursor for AI-powered coding',
      'Impact: Improved my online presence and made it easy for recruiters and collaborators to view my work.'
    ],
    image: portfolioImg,
  },
 
];

function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  // Helper to extract expanded view sections from details
  const getSection = (label: string) => {
    const found = project.details.find((d) => d.toLowerCase().startsWith(label.toLowerCase() + ':'));
    return found ? found.replace(new RegExp(label + ':', 'i'), '').trim() : '';
  };
  const getKeyFeatures = () => {
    // Find the index of 'Key Features:'
    const startIdx = project.details.findIndex((d) => d.toLowerCase().startsWith('key features:'));
    if (startIdx === -1) return [];
    // Collect all lines after 'Key Features:' until next section or end
    const features: string[] = [];
    for (let i = startIdx + 1; i < project.details.length; i++) {
      const line = project.details[i];
      // Stop if we hit another section
      if (/^(problem|solution|impact):/i.test(line.trim())) break; // Check trimmed line for section start
      features.push(line); // Keep the raw line with indentation
    }
    // If no lines after, try to split the Key Features line itself
    if (features.length === 0) {
      const keyLine = project.details[startIdx];
      const split = keyLine.split(':')[1]?.split(/\n/).map(f => f.trim()).filter(Boolean) || []; // Split only by newline here if needed
      // Decide if we need to process these split lines further for indentation
      return split; // Or process split lines to add back assumed indentation?
    }
    return features;
  };

  const problem = getSection('Problem');
  const solution = getSection('Solution');
  const impact = getSection('Impact');
  const keyFeatures = getKeyFeatures();

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-4 relative min-h-[50vh] max-h-[80vh] overflow-y-auto text-left"
            initial={{ scale: 0.95, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              onClick={onClose}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            {(project.modalImage || project.image) && (
              <div
                className="w-full h-48 rounded-xl mb-4 overflow-hidden flex items-center justify-center"
                style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
              >
                <img
                  src={project.modalImage || project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                />
              </div>
            )}
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{project.title}</h3>
            <p className="text-gray-700 mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech: string, i: number) => (
                <span key={i} className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">{tech}</span>
              ))}
            </div>
            <div className="space-y-4">
              {problem && (
                <div>
                  <h4 className="font-bold text-base mb-1">Problem</h4>
                  <p className="text-gray-900">{problem}</p>
                </div>
              )}
              {solution && (
                <div>
                  <h4 className="font-bold text-base mb-1">Solution</h4>
                  <p className="text-gray-900">{solution}</p>
                </div>
              )}
              {keyFeatures.length > 0 && (
                <div>
                  <h4 className="font-bold text-base mb-1">Key Features</h4>
                  <ul className="list-none pl-0 space-y-1">
                    {keyFeatures.map((feature, i) => (
                      <li key={i} className={`text-gray-900 ${feature.startsWith('  - ') ? 'pl-4' : ''}`}>
                        {feature.startsWith('  - ') ? <span className="inline-block mr-2">•</span> : ''}{feature.replace(/^\s*-?\s*/, '').trim()}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {impact && (
                <div>
                  <h4 className="font-bold text-base mb-1">Impact</h4>
                  <p className="text-gray-900">{impact}</p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-4 mt-10">
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition"
                >
                  <ExternalLink className="w-5 h-5" />
                  Visit Website
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-black text-white font-semibold shadow hover:bg-gray-900 transition"
                >
                  <Github className="w-5 h-5" />
                  Code
                </a>
              )}
              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-orange-500 text-white font-semibold shadow hover:bg-orange-600 transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3A2.25 2.25 0 008.25 5.25V9m7.5 0v10.5A2.25 2.25 0 0113.5 21h-3a2.25 2.25 0 01-2.25-2.25V9m7.5 0h.75A2.25 2.25 0 0121 11.25v1.5A2.25 2.25 0 0118.75 15H17.5m-11-6h-.75A2.25 2.25 0 003 11.25v1.5A2.25 2.25 0 005.25 15H6.5m0-6V5.25A2.25 2.25 0 018.75 3h6.5A2.25 2.25 0 0117.5 5.25V9" /></svg>
                  Submission & Video
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer flex flex-col h-full"
              onClick={() => setSelectedProject(project)}
            >
              <div
                className="aspect-video overflow-hidden bg-gray-100 flex items-center justify-center"
                style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'} transform transition-transform duration-300 group-hover:scale-110`}
                  />
                ) : (
                  <span className="text-gray-400">No image</span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech: string, techIndex: number) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 mt-auto pt-6">
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-3 py-2 whitespace-nowrap rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Visit Website
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-3 py-2 whitespace-nowrap rounded-lg bg-black text-white font-semibold shadow hover:bg-gray-900 transition"
                    >
                      <Github className="w-5 h-5" />
                      Code
                    </a>
                  )}
                  {project.video && (
                    <a
                      href={project.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-3 py-2 whitespace-nowrap rounded-lg bg-orange-500 text-white font-semibold shadow hover:bg-orange-600 transition"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3A2.25 2.25 0 008.25 5.25V9m7.5 0v10.5A2.25 2.25 0 0113.5 21h-3a2.25 2.25 0 01-2.25-2.25V9m7.5 0h.75A2.25 2.25 0 0121 11.25v1.5A2.25 2.25 0 0118.75 15H17.5m-11-6h-.75A2.25 2.25 0 003 11.25v1.5A2.25 2.25 0 005.25 15H6.5m0-6V5.25A2.25 2.25 0 018.75 3h6.5A2.25 2.25 0 0117.5 5.25V9" /></svg>
                      Submission & Video
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-16 text-center">
          <p className="text-gray-700">
            For more projects and code repositories, click{' '}
            <a
              href="https://github.com/cblankenback?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-700 hover:underline"
            >
              here
            </a>.
          </p>
        </div>
      </div>
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
} 