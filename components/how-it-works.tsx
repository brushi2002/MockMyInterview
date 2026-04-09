const steps = [
  {
    number: "1",
    title: "Upload Your Resume",
    description:
      "Share your resume so our AI can understand your background, skills, and experience to craft the most relevant questions.",
  },
  {
    number: "2",
    title: "Choose Your Role",
    description:
      "Select your target job title and experience level. Our AI tailors a custom set of interview questions just for you.",
  },
  {
    number: "3",
    title: "Record Your Answers",
    description:
      "Hit record and answer each question as if you were in the room. Use your camera and mic for the full experience.",
  },
  {
    number: "4",
    title: "Review AI Feedback",
    description:
      "Get a detailed breakdown of your performance with specific suggestions to improve your answers, delivery, and confidence.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-16">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col gap-3">
              <span className="text-5xl font-bold text-accent">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
