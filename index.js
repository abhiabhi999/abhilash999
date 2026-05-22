function AEMPortfolio() {
  const [clickedSkill, setClickedSkill] = React.useState('');

  const skills = [
    { title: 'AEM', label: 'AEM' },
    { title: 'Java', label: 'Java' },
    { title: 'Sling Models', label: 'Sling Models' },
    { title: 'HTL', label: 'HTL' },
    { title: 'Servlets', label: 'Servlets' },
    { title: 'OSGi', label: 'OSGi' },
    { title: 'Dialog XML', label: 'Dialog XML' },
    { title: 'Clientlibs', label: 'Clientlibs' },
    { title: 'CRX/DE', label: 'CRX/DE' },
    { title: 'Maven', label: 'Maven' },
    { title: 'Git', label: 'Git' }
  ];

  const contactEmail = 'abhipakam9999@gmail.com';
  const phoneNumber = '+91 93925 01966';
  const linkedInUrl = 'https://www.linkedin.com/in/abhilash-pakam-836a21242/';
  const profileImage = './abhilash.png';
  const fallbackImage = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80';

  const aboutDetails = [
    { label: 'Name', value: 'Pakam Abhilash' },
    { label: 'Role', value: 'AEM Backend Developer' },
    { label: 'Experience', value: 'Fresher' },
    { label: 'Location', value: 'India' },
    { label: 'Email', value: contactEmail },
    { label: 'Availability', value: 'Open to Work' }
  ];

  const projects = [
    
    {
      title: 'CRUD Operations',
      desc: 'Developed a CRUD application in AEM using Sling Models, Servlets, and CRX/DE for efficient data management.',
      tags: ['AEM', 'Servlets', 'CRX/DE']
    },
    {
      title: 'Header Component',
      desc: 'Built a reusable Header Component with dynamic navigation and configurable properties.',
      tags: ['AEM', 'HTL', 'Clientlibs']
    }
  
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white scroll-smooth">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-xl shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-300/30">A</div>
            <span className="text-white font-semibold tracking-[0.2em] uppercase">Pakam Abhilash</span>
          </div>

          <nav className="hidden xl:flex items-center gap-10 text-slate-300 text-sm font-medium">
            <a href="#home" className="hover:text-cyan-300 transition-colors">Home</a>
            <a href="#about" className="hover:text-cyan-300 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-300 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-300 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact</a>
          </nav>

          <a
            href="./resume%20abhi%20(1).pdf"
            download="resume abhi (1).pdf"
            //className="hidden md:inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-5 py-2 text-sm text-cyan-200 hover:bg-cyan-500/10 transition"
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105"
          >
            Download Resume
            
          </a>

          <a
            href={linkedInUrl}
            target="_blank"
            rel="noreferrer"
            //className="hidden md:inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-5 py-2 text-sm text-cyan-200 hover:bg-cyan-500/10 transition"
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105"
          >
            LinkedIn URL
          </a>
        </div>
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden px-6 pt-32 pb-20 hero-gradient">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute left-10 top-24 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-10 top-32 h-28 w-28 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/20 bg-slate-900/70 px-4 py-2 text-sm text-cyan-200 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
              AEM Backend Developer
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-[0.3em] mb-3">Hi, I'm</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
                  Pakam <span className="text-cyan-400">Abhilash</span>
                </h1>
                <p className="mt-4 max-w-2xl text-slate-300 text-lg leading-8">
                  A passionate AEM Backend Developer with hands-on experience in Sling Models, HTL, Servlets, OSGi, and CRX/DE. Focused on building reusable components and scalable backend solutions in Adobe Experience Manager.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105"
                >
                  View Projects
                </a>

                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noreferrer"
                  //className="inline-flex items-center justify-center rounded-full border border-cyan-500/40 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                   className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105"
                >
                  LinkedIn
                </a>

                <a
                  href="#contact"
                  //href={"mailto:" + contactEmail}
                  //className="inline-flex items-center justify-center rounded-full border border-cyan-500/40 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                   className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15 cursor-pointer">
                <p className="text-sm text-slate-400">Experience</p>
                <p className="mt-3 text-2xl font-semibold text-white">Fresher</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15 cursor-pointer">
                <p className="text-sm text-slate-400">Projects</p>
                <p className="mt-3 text-2xl font-semibold text-white">2+ Completed</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15 cursor-pointer">
                <p className="text-sm text-slate-400">Availability</p>
                <p className="mt-3 text-2xl font-semibold text-white">Open to Work</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="group relative h-[380px] w-[380px] overflow-hidden rounded-full border border-cyan-500/20 bg-slate-950 shadow-2xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_32px_90px_rgba(34,211,238,0.28)]">
              <div className="absolute inset-0 rounded-full border border-cyan-500/10 bg-slate-950/90 transition duration-300 ease-out group-hover:border-cyan-400/40 group-hover:bg-cyan-500/15" />
              <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-950 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={profileImage}
                  alt="Profile photo"
                  className="h-full w-full object-cover object-top"
                  onError={(event) => { event.currentTarget.src = fallbackImage; }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 md:px-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.35fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 text-cyan-400 text-sm uppercase tracking-[0.3em]">
              About Me
            </div>
            <h2 className="text-4xl font-bold text-white">AEM Developer with Backend Focus</h2>
            <p className="max-w-2xl text-slate-300 text-lg leading-8">
              I am an AEM Backend Developer passionate about creating reusable and scalable AEM solutions. I have experience working with Sling Models, HTL, Servlets, Dialog XML, OSGi, and CRX/DE to build efficient backend components and improve content management experiences. I enjoy working with Sling Models, HTL, Servlets, Dialog XML, OSGi, and CRX/DE to create production-ready components.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15">
                <p className="text-sm text-slate-400">Core Strength</p>
                <p className="mt-4 text-lg font-semibold text-white">AEM component development, Sling Models, HTL implementation, backend logic, and reusable component design.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15">
                <p className="text-sm text-slate-400">Goal</p>
                <p className="mt-4 text-lg font-semibold text-white">To strengthen my expertise in AEM backend development and contribute to enterprise-level digital experience solutions.</p>
              </div>
            </div>
          </div>

          <div className="group rounded-[2rem] border border-slate-800/80 bg-slate-900/90 p-8 shadow-2xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_70px_rgba(34,211,238,0.22)] hover:bg-slate-900/100">
            <div className="mb-6 text-slate-300 text-sm uppercase tracking-[0.3em]">Profile</div>
            <div className="space-y-4">
              {aboutDetails.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_20px_50px_rgba(34,211,238,0.18)] hover:bg-slate-950/100">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-cyan-400 text-sm uppercase tracking-[0.3em] mb-3">My Skills</p>
              <h2 className="text-4xl font-bold text-white">AEM Backend Skills</h2>
            </div>
            <p className="max-w-xl text-slate-400"> AEM backend technologies including Java, Sling Models, HTL, Servlets, OSGi, Dialog XML, Clientlibs, CRX/DE, Maven, and Git.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.title}
                onClick={() => {
                  setClickedSkill(skill.title);
                  window.setTimeout(() => setClickedSkill(''), 300);
                }}
                className={`rounded-3xl border border-slate-800 bg-slate-950/90 p-6 text-center shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15 active:scale-95 cursor-pointer ${clickedSkill === skill.title ? 'animate-pulse border-cyan-400/50 bg-cyan-500/10' : ''}`}
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 text-xl font-semibold">
                  {skill.title.charAt(0)}
                </div>
                <p className="text-lg font-semibold text-white">{skill.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-cyan-400 text-sm uppercase tracking-[0.3em] mb-3">Projects</p>
              <h2 className="text-4xl font-bold text-white">Recent AEM work</h2>
            </div>
            <a href="#projects"
             //className="inline-flex items-center rounded-full border border-cyan-500/30 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/10"
             className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105">
              View All Projects
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => (
              <div key={project.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-2xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-cyan-500/15 active:scale-95 cursor-pointer">
                <div className="mb-4 h-10 w-10 rounded-2xl bg-cyan-500/10 text-cyan-300 flex items-center justify-center">●</div>
                <h3 className="text-2xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 leading-7 mb-5">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 md:px-20 bg-slate-900">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-cyan-400 text-sm uppercase tracking-[0.3em]">Contact</p>
            <h2 className="text-4xl font-bold text-white">Let's Connect</h2>
            <p className="text-slate-400 max-w-xl leading-8">
              Open to AEM Backend opportunities, collaborations, and professional networking. Feel free to connect with me.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-2xl transition duration-300 ease-out hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-[0_24px_60px_rgba(34,211,238,0.26)] hover:bg-slate-950/100">
            <div className="space-y-5">
              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <p className="mt-2 text-lg font-semibold text-white">{phoneNumber}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="mt-2 text-lg font-semibold text-cyan-300">
                  <a href={"mailto:" + contactEmail}>{contactEmail}</a>
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="mt-2 text-lg font-semibold text-white">India</p>
              </div>
              <a
                href={"mailto:" + contactEmail}
                className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-105"
              >
                Email Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AEMPortfolio />);
