export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl">
            Hi, I'm <span className="text-blue-600 dark:text-blue-500">Sergio</span>
          </h1>
          <p className="mb-8 text-2xl text-zinc-600 dark:text-zinc-400 sm:text-3xl">
            Full Stack Developer
          </p>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            I build modern web applications with React, Node.js, and other cutting-edge technologies.
            Passionate about creating clean, efficient, and user-friendly solutions.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Get in Touch
            </a>
            <a
              href="#about"
              className="rounded-lg border border-zinc-300 px-8 py-3 font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-zinc-50 px-6 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            About Me
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              I'm a Full Stack Developer with a passion for building web applications that make a difference.
              I love working with modern technologies and constantly learning new tools to improve my craft.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects,
              and sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {[
              'React',
              'Next.js',
              'TypeScript',
              'Node.js',
              'Express',
              'MongoDB',
              'Tailwind CSS',
              'Git',
              'JavaScript',
              'HTML/CSS',
              'RESTful APIs',
              'PostgreSQL'
            ].map((skill) => (
              <div
                key={skill}
                className="rounded-lg border border-zinc-200 bg-white p-4 text-center font-medium text-zinc-900 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-zinc-50 px-6 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Get in Touch
          </h2>
          <p className="mb-12 text-lg text-zinc-600 dark:text-zinc-400">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:your.email@example.com"
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Email Me
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-300 px-8 py-3 font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-300 px-8 py-3 font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 px-6 py-8 dark:border-zinc-800">
        <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} Sergio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
