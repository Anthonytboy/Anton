export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 md:px-20">
      {/* Hero Section */}
      <section className="py-20">
        <h1 className="text-4xl md:text-6xl font-bold">Hi, I&#39;m Anthony</h1>
        <p className="mt-6 text-gray-400 max-w-xl">
          Junior Web Developer specializing in React, Next.js and modern
          frontend development. I build clean and responsive web applications.
        </p>
      </section>

      {/*About Section*/}
      <section className="py-16">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-gray-400 max-w-2xl">
          {' '}
          I&#39;m a passionate about building user-friendly web applications. I
          have experience working with React, REST APIs and CRUD systems.
          Currently learning Next.js and improving my backend skills with
          PHP.{' '}
        </p>
      </section>

      {/*Skills Section*/}
      <section className="py-16">
        <h2 className="text-3xl font-semibold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-4">
          {[
            'HTML',
            'CSS',
            'React',
            'Next.js',
            'JavaScript',
            'Git',
            'GitHub',
            'PHP',
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-gray-800 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="py-16">
        <h2 className="text-3xl font-semibold mb-10"> Projects </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition duration-300 hover:shadow-2xl hover:shadow-white/10 ">
            <h3 className="text-xl font-semibold">Movie Browser App</h3>
            <p className="text-gray-400 mt-2">
              React app that fetches movie data from a public API with search
              functionality
            </p>
            <a
              href="https://github.com/Anthonytboy/MovieReact"
              className="text-blue-400 mt-4 inline-block"
            >
              View Code
            </a>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition duration-300 hover:shadow-2xl hover:shadow-white/10"> 
            <h3 className="text-xl font-semibold">Job Listing CRUD</h3>
            <p className="text-gray-400 mt-2">Full CRUD job listing web application built with React. </p>
            <a href="https://github.com/Anthonytboy/project-01" className="text-blue-400 mt-4 inline-block">
              View Code
            </a>
          </div>
        </div>
      </section>

      {/*Contact Section*/}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-6">Contact Me</h2>
        <p className="text-gray-400 max-w-2xl">
          Email: <a href="mailto:anthonthankgod@gmail.com" className="text-blue-400">Anthonthankgod@gmail.com</a>
        </p>
        
      </section>

      <footer className="py-10 border-t border-gray-800 text-center text-gray-500 mt-20">
        &copy; {new Date().getFullYear()} Anthony. Built with Next.js & Tailwind.
      </footer>
    </main>
  );
}
