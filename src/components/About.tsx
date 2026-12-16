import { motion } from "framer-motion";
import christianImg from "../assets/christian.jpeg";
// import { fadeInUp, staggerContainer } from "../utils/animations";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 items-stretch"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Image Container */}
          <motion.div
            className="flex items-stretch"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <img src={christianImg} alt="Christian Blankenback" className="w-full h-full object-cover rounded-2xl shadow-lg" />
          </motion.div>

          {/* Bio Section */}
          <motion.div className="md:col-span-2 flex flex-col justify-between space-y-6" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }}>
            <motion.div className="text-lg text-gray-700 space-y-4 text-left" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}>
              <p>
                I'm <strong>Christian Blankenback</strong>, a <strong>Data Engineer at the Bank of Canada</strong> and{' '}
                <strong>Founding Engineer at{' '}
                  <a
                    href="https://mylocampus.ca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline"
                  >
                    Mylo Campus
                  </a>
                </strong>, based in Ottawa, Canada. I hold a{' '}
                <a
                  href="https://www.algonquincollege.com/sat/program/bachelor-of-technology-in-business-systems-development/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bachelor of Technology (Honours) in Business Systems Development
                </a>{' '}
                from Algonquin College (GPA: <strong>3.77/4</strong>, Dean's Honour List).
              </p>
              <p>
                At the Bank of Canada, I build and maintain production data pipelines that help economists and analysts access financial and economic data. My work includes <strong>distributed data processing</strong>, <strong>data modelling</strong>, <strong>AI integration</strong>, pipeline optimization, shared data engineering frameworks, and AI-powered developer tooling.
              </p>
              <p>
                Outside of the Bank, I'm building{' '}
                <a
                  href="https://mylocampus.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline font-semibold"
                >
                  Mylo Campus
                </a>, a student rewards platform connecting students with local businesses. We launched in fall 2026 and have since gained <strong>450+ registered users</strong>.
              </p>
              <p>
                Previously, I worked at <strong>Transport Canada</strong>, <strong>Natural Resources Canada</strong>, and the <strong>Canada Revenue Agency</strong> across data engineering, software development, and analytics. I also enjoy competing in hackathons—placing <strong>1st overall</strong> (and Best Use of Streamlit) at <strong>uOttaHack 7</strong> and <strong>2nd place</strong> in an internal AI hackathon at the Bank of Canada.
              </p>
            </motion.div>

            {/* Highlights & Stats */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-xl text-gray-900">3.77/4</h3>
                <p className="text-gray-600 text-sm">GPA · Honours</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-xl text-gray-900">450+</h3>
                <p className="text-gray-600 text-sm">Mylo Campus Users</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-xl text-gray-900">1st &amp; 2nd</h3>
                <p className="text-gray-600 text-sm">Hackathon Finishes</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-xl text-gray-900">Ottawa</h3>
                <p className="text-gray-600 text-sm">Based in Canada</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 