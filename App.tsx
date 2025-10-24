
import React from 'react';
import type { ResumeData, Education, Publication, Conference, Certification, Reference } from './types';

// Data extracted from the CV
const resumeData: ResumeData = {
  personalInfo: {
    name: "Ishfaq Ali",
    dob: "24th October 1992",
    email: "ishfaqalimalik@gmail.com",
    mobile: "+923016125364",
    permanentAddress: "Ismail Town Street No. 8 House No 433, Jhang Road Faisalabad.",
    mailingAddress: "Irshad Ali Malik Advocate, Chamebr No. 78 Allama Iqbal Law Building District Courts, Faisalabad, Pakistan.",
    title: "Doctoral Researcher in Computer Science",
    profilePicture: "data:image/jpeg;base64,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",
  },
  summary: "A dedicated and detail-oriented Doctoral Researcher with a robust background in Computer Science and Information Technology, complemented by advanced degrees in Science Education. Proven expertise in data analysis, machine learning, and software requirements engineering, demonstrated through multiple peer-reviewed publications. Seeking to leverage a unique blend of technical skills and educational theory to contribute to innovative research and development projects.",
  professionalAffiliations: [
    "Doctoral Researcher at National Textile University Faisalabad"
  ],
  education: [
    { years: "2021 - 2022", institution: "Allama Iqbal Open University", degree: "M.Ed", major: "Science Education", status: "Completed with 74% Marks" },
    { years: "2016 - 2019", institution: "National Textile University", degree: "MS", major: "Computer Science", advisor: "Dr. Muhammad Asif, Ph.D. Associate Professor", status: "Completed with 3.55/4.00 CGPA" },
    { years: "2015 - 2016", institution: "University of Education Lahore", degree: "B.Ed", major: "Science Education", status: "Completed with 835/1250 Marks" },
    { years: "2010 - 2014", institution: "Govt. College University Fsd", degree: "BS(HONS)", major: "Information Technology", status: "Completed with 3.44/4.00 CGPA" },
    { years: "2008 - 2010", institution: "B.I.S.E Faisalabad", degree: "Intermediate", major: "FSc (Pre-Engineering)", status: "Completed with 795/1100 Marks" },
    { years: "2008", institution: "B.I.S.E Faisalabad", degree: "Matriculation", major: "Science", status: "Completed with 656/850 Marks" },
  ],
  publications: [
    { authors: ["Ali, Ishfaq", "Muhammad Asif", "Muhammad Shahbaz", "Adnan Khalid", "Mariam Rehman", "Aziz Guergachi"], title: "Text categorization approach for secure design pattern selection using software requirement specification.", journal: "IEEE Access 6", year: 2018, details: "73928-73939." },
    { authors: ["Asif, Muhammad", "Ishfaq Ali", "Muhamad Sheraz Arshed Malik", "Muhammad Hasanain Chaudary", "Shahzadi Tayyaba", "Muhammad Tariq Mahmood"], title: "Annotation of Software Requirements Specification (SRS), Extractions of Nonfunctional Requirements, and Measurement of Their Tradeoff.", journal: "IEEE Access 7", year: 2019, details: "36164-36176." },
    { authors: ["Asif, M.", "Ali, I.", "Ahmad, S.", "Irshad, A.", "Gardezi, A. A.", "Alassery, F.", "Hamam, H.", "Shafiq, M."], title: "Industrial Automation Information Analogy for Smart Grid Security.", journal: "", year: 2022, details: "", doi: "https://doi.org/10.32604/cmc.2022.023010" },
    { authors: ["Ali, I.", "Asif, M.", "Hamid, I.", "Sarwar, M. U.", "Khan, F. A.", "Ghadi, Y."], title: "A word embedding technique for sentiment analysis of social media to understand the relationship between Islamophobic incidents and media portrayal of Muslim communities.", journal: "PeerJ Computer Science, 8", year: 2022, details: "", doi: "https://doi.org/10.7717/PEERJ-CS.838" },
  ],
  conference: [
    { authors: ["Ali, Ishfaq", "Muhammad Asif"], title: "Applying security patterns for authorization of users in IoT based applications.", conference: "2018 International Conference on Engineering and Emerging Technologies (ICEET)", year: 2018, details: "pp. 1-5. IEEE, 201" }
  ],
  certifications: [
    { name: "Google Certified Data Analyst", issuer: "Coursera" },
    { name: "Google Advanced Data Analytics", issuer: "Coursera" },
    { name: "Advanced Machine Learning on Google Cloud Specialization", issuer: "Coursera" },
    { name: "Computational Social Science Methods", issuer: "University of California, Davis and offered through Coursera" },
    { name: "How to Write and Publish a Scientific Paper (Project-Centered Course)", issuer: "École Polytechnique and offered through Coursera" },
  ],
  references: [
    { name: "Dr. Muhammad Asif", title: "Associate Professor (Computer Science)", institution: "National Textile University Faisalabad", phone: "+92-41-9230081-85 Ext: 289", mobile: "03336444457", email: "asif@ntu.edu.pk" },
    { name: "Dr. Muhammad Shehbaz", title: "Assistant Professor (BioTechnology)", institution: "Khwaja Fareed University of Engineering and Information Technology (KFUEIT)", mobile: "923337477407", email: "shehbaz205@gmail.com" },
  ],
};

const Section: React.FC<{ title: string; children: React.ReactNode; icon: string; }> = ({ title, children, icon }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-cyan-500 pb-2 mb-4 flex items-center">
      <i className={`fas ${icon} mr-3 text-cyan-600`}></i>
      {title}
    </h2>
    {children}
  </section>
);

const EducationItem: React.FC<{ item: Education }> = ({ item }) => (
  <div className="mb-4 relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-cyan-500 before:rounded-full">
    <div className="flex justify-between items-baseline">
      <h3 className="font-semibold text-lg text-gray-700">{item.degree} in {item.major}</h3>
      <p className="text-sm text-gray-500">{item.years}</p>
    </div>
    <p className="text-md text-gray-600">{item.institution}</p>
    <p className="text-sm text-gray-500 italic">{item.status}</p>
    {item.advisor && <p className="text-sm text-gray-500">Advisor: {item.advisor}</p>}
  </div>
);

const PublicationItem: React.FC<{ item: Publication }> = ({ item }) => (
    <div className="mb-4 text-gray-700 relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-2 before:h-2 before:bg-cyan-500 before:rounded-full">
        <p><span className="font-semibold">{item.authors.join(', ')}.</span> ({item.year}). {item.title} {item.journal && <span className="italic">{item.journal}</span>} {item.details}</p>
        {item.doi && <a href={item.doi} target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:underline break-all text-sm">{item.doi}</a>}
    </div>
);

const ConferenceItem: React.FC<{ item: Conference }> = ({ item }) => (
    <div className="mb-4 text-gray-700 relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-2 before:h-2 before:bg-cyan-500 before:rounded-full">
        <p><span className="font-semibold">{item.authors.join(', ')}.</span> ({item.year}). "{item.title}" In <span className="italic">{item.conference}</span>, {item.details}.</p>
    </div>
);

const CertificationItem: React.FC<{ item: Certification }> = ({ item }) => (
  <li className="mb-2 flex items-start">
    <i className="fas fa-medal text-cyan-500 mt-1 mr-3"></i>
    <div>
        <p className="font-semibold text-gray-700">{item.name}</p>
        <p className="text-sm text-gray-500">{item.issuer}</p>
    </div>
  </li>
);

const ReferenceItem: React.FC<{ item: Reference }> = ({ item }) => (
    <div className="mb-4 p-4 border border-gray-200 rounded-lg bg-white">
        <h4 className="font-bold text-gray-800">{item.name}</h4>
        <p className="text-sm text-gray-600">{item.title}</p>
        <p className="text-sm text-gray-600 italic">{item.institution}</p>
        <div className="mt-2 text-sm text-gray-500">
            {item.phone && <p>Phone: {item.phone}</p>}
            {item.mobile && <p>Mobile: {item.mobile}</p>}
            <p>Email: <a href={`mailto:${item.email}`} className="text-cyan-600 hover:underline">{item.email}</a></p>
        </div>
    </div>
);

const App: React.FC = () => {
  const { personalInfo, summary, professionalAffiliations, education, publications, conference, certifications, references } = resumeData;

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <main className="container mx-auto p-4 md:p-8 lg:p-12">
        <div className="bg-white shadow-2xl rounded-lg overflow-hidden md:flex">
          {/* Left Sidebar */}
          <aside className="w-full md:w-1/3 p-8 bg-gradient-to-br from-gray-700 to-gray-900 text-white">
            <div className="text-center">
              <img 
                src={personalInfo.profilePicture}
                alt="Ishfaq Ali"
                className="w-40 h-40 rounded-full mx-auto mb-4 border-4 border-cyan-400 object-cover"
              />
              <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
              <h2 className="text-lg font-light text-cyan-300 mt-1">{personalInfo.title}</h2>
            </div>
            
            <div className="mt-8">
              <h3 className="text-xl font-semibold border-b-2 border-cyan-400 pb-2 mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center"><i className="fas fa-envelope w-6 text-cyan-400"></i><a href={`mailto:${personalInfo.email}`} className="hover:text-cyan-300">{personalInfo.email}</a></li>
                <li className="flex items-center"><i className="fas fa-phone w-6 text-cyan-400"></i>{personalInfo.mobile}</li>
                <li className="flex items-start"><i className="fas fa-map-marker-alt w-6 text-cyan-400 mt-1"></i><span>{personalInfo.permanentAddress}</span></li>
              </ul>
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-semibold border-b-2 border-cyan-400 pb-2 mb-4">Summary</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{summary}</p>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="w-full md:w-2/3 p-8 bg-slate-50">
            <Section title="Professional Affiliations" icon="fa-sitemap">
              {professionalAffiliations.map((affiliation, index) => (
                <p key={index} className="text-gray-700">{affiliation}</p>
              ))}
            </Section>

            <Section title="Education" icon="fa-graduation-cap">
              {education.map((item, index) => (
                <EducationItem key={index} item={item} />
              ))}
            </Section>

            <Section title="Publications" icon="fa-book-open">
                {publications.map((item, index) => (
                    <PublicationItem key={index} item={item} />
                ))}
            </Section>

            <Section title="Conference Attended" icon="fa-users">
                {conference.map((item, index) => (
                    <ConferenceItem key={index} item={item} />
                ))}
            </Section>

            <Section title="Online Certifications" icon="fa-certificate">
              <ul className="list-none">
                  {certifications.map((item, index) => (
                      <CertificationItem key={index} item={item} />
                  ))}
              </ul>
            </Section>

            <Section title="References" icon="fa-address-book">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {references.map((item, index) => (
                  <ReferenceItem key={index} item={item} />
                ))}
              </div>
            </Section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
