import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import {
  achievements,
  certifications,
  competencies,
  education,
  experiences,
  profile,
  project,
} from "./data/resume.js";

const navigation = [
  ["Profile", "#summary"],
  ["Experience", "#experience"],
  ["Projects", "#project"],
  ["Education", "#education"],
  ["Achievements", "#achievements"],
];

function SectionHeading({ label, title }) {
  return (
    <div className="section-heading">
      <span>{label}</span>
      <h2>{title}</h2>
    </div>
  );
}

function Header() {
  return (
    <header className="page-header">
      <div className="page-header-inner">
        <a className="page-brand" href="#top" aria-label={`${profile.name} résumé home`}>
          <span className="brand-monogram">SR</span>
          <span>{profile.name}<small>Resume</small></span>
        </a>
        <nav className="page-nav" aria-label="Résumé sections">
          {navigation.map(([label, href]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
        <button className="print-button" type="button" onClick={() => window.print()}>
          <Printer size={16} />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="resume-sidebar" aria-label="Contact and core competencies">
      <div className="identity">
        <img className="profile-photo" src="/img3.jpeg" alt={`Portrait of ${profile.name}`} />
        <p className="sidebar-eyebrow">CURRICULUM VITAE</p>
        <h1>{profile.name}</h1>
        <p className="sidebar-role">{profile.role}</p>
      </div>

      <section className="sidebar-section" aria-labelledby="contact-heading">
        <h2 className="sidebar-heading" id="contact-heading">Contact</h2>
        <ul className="contact-list">
          <li><Phone size={15} /><a href={`tel:+91${profile.phone}`}>{profile.phone}</a></li>
          <li><Mail size={15} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li>
            <Link2 size={15} />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={12} />
            </a>
          </li>
          <li><MapPin size={15} /><span>{profile.address}</span></li>
        </ul>
      </section>

      <section className="sidebar-section" id="competencies" aria-labelledby="competencies-heading">
        <h2 className="sidebar-heading" id="competencies-heading">Core Competencies</h2>
        <ul className="competency-list">
          {competencies.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="sidebar-section personal-section" aria-labelledby="personal-heading">
        <h2 className="sidebar-heading" id="personal-heading">Personal Details</h2>
        <p><span>Date of Birth</span>{profile.dateOfBirth}</p>
        <p><span>Languages</span>{profile.languages.join(", ")}</p>
      </section>

      <div className="sidebar-note">
        <BriefcaseBusiness size={15} />
        <span>Recruitment · Relationships · Results</span>
      </div>
    </aside>
  );
}

function Experience() {
  return (
    <section className="resume-section" id="experience">
      <SectionHeading label="CAREER" title="Professional Experience" />
      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-item" key={item.role}>
            <div className="experience-heading">
              <div>
                <h3>{item.role}</h3>
                <p className="experience-org">{item.organization}</p>
              </div>
              <span className="experience-date">{item.dates}</span>
            </div>
            {item.current && <span className="current-role"><i /> CURRENT ROLE</span>}
            <ul className="detail-list">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Project() {
  return (
    <section className="resume-section" id="project">
      <SectionHeading label="PROJECT EXPERIENCE" title={project.title} />
      <ul className="detail-list project-list">
        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
    </section>
  );
}

function Education() {
  return (
    <section className="resume-section" id="education">
      <SectionHeading label="ACADEMIC BACKGROUND" title="Education" />
      <div className="education-list">
        {education.map((item) => (
          <article className="education-item" key={item.degree}>
            {item.year && <span className="education-year">{item.year}</span>}
            <div>
              <h3>{item.degree}</h3>
              {item.institution && <p>{item.institution}</p>}
            </div>
            <span className="education-result">{item.result}</span>
            <GraduationCap className="education-icon" size={18} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="resume-section" id="achievements">
      <SectionHeading label="RECOGNITION" title="Achievements" />
      <ul className="highlight-list">
        {achievements.map((item) => (
          <li key={item}><Award size={15} />{item}</li>
        ))}
      </ul>
    </section>
  );
}

function Certifications() {
  return (
    <section className="resume-section" id="certifications">
      <SectionHeading label="PROFESSIONAL DEVELOPMENT" title="Certifications" />
      <ul className="detail-list certification-list">
        {certifications.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

function ResumeContent() {
  return (
    <div className="resume-content">
      <section className="resume-section summary-section" id="summary">
        <SectionHeading label="PROFILE" title="Professional Summary" />
        <p className="summary-copy">
          Results-driven HR and recruitment professional with hands-on experience in end-to-end
          hiring, campus placements, and onboarding processes. Adept at building strong corporate
          relationships and enhancing recruitment efficiency. Possesses strong analytical,
          communication, and problem-solving skills with a focus on achieving organizational
          hiring goals.
        </p>
      </section>
      <Experience />
      <Project />
      <Education />
      <Achievements />
      <Certifications />
    </div>
  );
}

export default function App() {
  return (
    <div className="resume-app" id="top">
      <Header />
      <main className="resume-page">
        <Sidebar />
        <ResumeContent />
      </main>
      <footer className="page-footer">
        <span>{profile.name}</span>
        <span>Curriculum Vitae</span>
      </footer>
    </div>
  );
}
