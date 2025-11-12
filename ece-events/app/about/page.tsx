export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-purple/10 via-black to-black"></div>
      
      <div className="relative">
        <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-cyber-purple/5 via-transparent to-black"></div>
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-64 h-64 bg-cyber-purple/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold font-orbitron mb-6">
              <span className="text-cyber-cyan">ABOUT</span> <span className="text-white">US</span>
            </h1>
            <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-cyber-purple to-transparent"></div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
        </section>

        <section className="relative px-4 py-16 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-cyan/30 p-8 rounded-lg">
                <h2 className="text-3xl font-bold font-orbitron text-cyber-cyan mb-4">
                  Our Department
                </h2>
                <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                  The Department of Electronics and Communication Engineering (ECE) is dedicated to 
                  fostering innovation, research, and excellence in the field of electronics and 
                  communication technologies. We strive to create future-ready engineers equipped 
                  with cutting-edge knowledge and practical skills.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-purple/30 p-8 rounded-lg">
                <h2 className="text-3xl font-bold font-orbitron text-cyber-purple mb-4">
                  Our Vision
                </h2>
                <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                  To be a center of excellence in electronics and communication engineering education, 
                  research, and innovation, producing globally competitive professionals who contribute 
                  to technological advancement and societal development.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-cyan/30 p-8 rounded-lg mb-16">
            <h2 className="text-3xl font-bold font-orbitron text-white mb-6 text-center">
              <span className="text-cyber-cyan">Our</span> Mission
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-black/50 rounded-lg border border-cyber-cyan/20">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold font-rajdhani text-cyber-cyan mb-2">Excellence in Education</h3>
                <p className="text-gray-400 font-rajdhani">
                  Provide quality education with industry-relevant curriculum and hands-on training
                </p>
              </div>
              <div className="text-center p-6 bg-black/50 rounded-lg border border-cyber-purple/20">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-xl font-bold font-rajdhani text-cyber-purple mb-2">Research & Innovation</h3>
                <p className="text-gray-400 font-rajdhani">
                  Foster research culture and encourage innovative solutions to real-world problems
                </p>
              </div>
              <div className="text-center p-6 bg-black/50 rounded-lg border border-cyber-pink/20">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold font-rajdhani text-cyber-pink mb-2">Industry Collaboration</h3>
                <p className="text-gray-400 font-rajdhani">
                  Build strong partnerships with industry leaders for internships and placements
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-purple/30 p-8 rounded-lg mb-16">
            <h2 className="text-3xl font-bold font-orbitron text-white mb-6 text-center">
              <span className="text-cyber-purple">Key</span> Highlights
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <span className="text-cyber-cyan text-2xl">✓</span>
                <div>
                  <h3 className="text-xl font-bold font-rajdhani text-white mb-2">State-of-the-Art Labs</h3>
                  <p className="text-gray-400 font-rajdhani">
                    Well-equipped laboratories with latest equipment for practical learning
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-cyber-cyan text-2xl">✓</span>
                <div>
                  <h3 className="text-xl font-bold font-rajdhani text-white mb-2">Expert Faculty</h3>
                  <p className="text-gray-400 font-rajdhani">
                    Highly qualified and experienced faculty members with industry expertise
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-cyber-purple text-2xl">✓</span>
                <div>
                  <h3 className="text-xl font-bold font-rajdhani text-white mb-2">Technical Events</h3>
                  <p className="text-gray-400 font-rajdhani">
                    Regular workshops, seminars, and competitions to enhance technical skills
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-cyber-purple text-2xl">✓</span>
                <div>
                  <h3 className="text-xl font-bold font-rajdhani text-white mb-2">Placement Support</h3>
                  <p className="text-gray-400 font-rajdhani">
                    Dedicated placement cell with excellent track record in top companies
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-cyan/30 p-8 rounded-lg">
            <h2 className="text-3xl font-bold font-orbitron text-white mb-6 text-center">
              <span className="text-cyber-cyan">Contact</span> Information
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-cyber-cyan text-xl">📍</span>
                  <div>
                    <h3 className="text-lg font-bold font-rajdhani text-white mb-1">Address</h3>
                    <p className="text-gray-400 font-rajdhani">
                      Department of ECE<br />
                      [Your College Name]<br />
                      [City, State - PIN Code]
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-cyber-cyan text-xl">📧</span>
                  <div>
                    <h3 className="text-lg font-bold font-rajdhani text-white mb-1">Email</h3>
                    <p className="text-gray-400 font-rajdhani">ece@college.edu</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-cyber-purple text-xl">📞</span>
                  <div>
                    <h3 className="text-lg font-bold font-rajdhani text-white mb-1">Phone</h3>
                    <p className="text-gray-400 font-rajdhani">+91 XXXXX XXXXX</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-cyber-purple text-xl">🌐</span>
                  <div>
                    <h3 className="text-lg font-bold font-rajdhani text-white mb-1">Website</h3>
                    <p className="text-gray-400 font-rajdhani">www.college.edu/ece</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
