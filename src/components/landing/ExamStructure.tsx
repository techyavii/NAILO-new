
import {
  ClipboardList,
  Laptop2,
  MonitorCheck,
  BarChart3,
} from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const steps = [
  {
    icon: ClipboardList,
    title: "Registration",
    desc: "Students sign up online with school details.",
  },
  {
    icon: Laptop2,
    title: "Access to Resources",
    desc: "Dedicated Study Material, Question Banks and AI Basics Guide on the NAILO platform.",
  },
  {
    icon: MonitorCheck,
    title: "Online Examination",
    desc: "Secure, proctored, AI-assisted.",
  },
  {
    icon: BarChart3,
    title: "Result Declaration",
    desc: "Results announced with detailed individual performance reports.",
  },
];

export function ExamStructure() {
  const stepColors = [
    { bg: "bg-blue-50", border: "border-blue-300", icon: "from-blue-500 to-blue-600" },
    { bg: "bg-green-50", border: "border-green-300", icon: "from-green-500 to-green-600" },
    { bg: "bg-purple-50", border: "border-purple-300", icon: "from-purple-500 to-purple-600" },
    { bg: "bg-yellow-50", border: "border-yellow-300", icon: "from-yellow-500 to-yellow-600" },
  ];

  return (
    <section id="exam" className="relative px-5 py-5 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">

        <SectionHeader
          eyebrow="Examination structure"
          title={
            <>
              From sign-up to{" "}
              <span className="bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
                Stagewise
              </span>{" "}
              steps
            </>
          }
          description="A transparent four-stage journey designed for clarity, fairness and a memorable finale."
        />

        <div className="relative mx-auto mt-16 w-full max-w-6xl">
          <div className="grid grid-cols-1 items-stretch justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => {
              const col = stepColors[i];

              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div
                    className={`h-full w-full rounded-3xl border-2 p-7 text-center transition-all hover:-translate-y-2 hover:shadow-lg ${col.bg} ${col.border}`}
                  >
                    <div
                      className={`mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${col.icon} shadow-lg`}
                    >
                      <s.icon className="h-8 w-8 text-white" />
                    </div>

                    <div className="mb-2 text-center text-sm font-bold uppercase tracking-widest text-foreground/70">
                      Step {String(i + 1).padStart(2, "0")}
                    </div>

                    <div className="mb-3 text-center text-xl font-bold text-foreground">
                      {s.title}
                    </div>

                    <p className="text-center text-sm font-medium leading-relaxed text-foreground/80">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
