import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    "Altium PCD Designer",
    "LTSpice/PSpice",
    "Cadence",
    "MATLAB",
    "Simulink",
    "Solidworks",
    "Arduino",
    "Raspberry Pi",
  ];

  const backendSkills = ["C", "C++", "Python", "Java", "Verilog", "VHDL"];

  const labTestSkills = [
    "Soldering",
    "Oscilloscopes",
    "Multimeters",
    "Function Generators",
    "Breadboard Circuit Design",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              Passionate electrical and computer engineering student...
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Design Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Programming</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Laboratory/Testing</h3>
                <div className="flex flex-wrap gap-2">
                  {labTestSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 🏫 Education </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong> B.S. in Electrical Engineering </strong>
                </li>
                <li>
                  <strong> B.S. in Computer Engineering </strong>
                </li>
                <li>
                  <strong>Relevant Coursework</strong> : Analog IC Design,
                  Digital Integrated Circuits, Semiconductor Design, Embedded
                  Systems, VLSI, Machine Learning Models, Power Electronics
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 💼 Work Experience </h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">
                    {" "}
                    Northrop Grumman | Ground Systems Electronics Intern (June
                    2025 - Sept. 2025){" "}
                  </h4>
                  <p>
                    Designed FPGA-based data integrity systems in VHDL,
                    automated network validation with Python, and performed
                    signal testing to ensure reliable communication and mission
                    compliance in ground antenna systems.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold">
                    {" "}
                    AEi Systems | Electrical Engineering Intern (Sept. 2024 -
                    Jan. 2025){" "}
                  </h4>
                  <p>
                    Simulated and analyzed analog circuits in SPICE to ensure
                    aerospace-grade reliability and created custom component
                    models from datasheet specifications for accurate circuit
                    performance.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold">
                    {" "}
                    UCI BurkeLab Nanotechnology Group | Research Intern (June
                    2024 - Mar. 2025){" "}
                  </h4>
                  <p>
                    Designed a high-frequency pulsed current source PCB in Altium
                    and developed data analysis scripts in Igor Pro to
                    characterize amplifier and antenna performance using network
                    analyzer measurements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
