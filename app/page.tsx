import Link from "next/link";
import { Suspense } from "react";
import WelcomeToast from "./components/WelcomeToast";

const features = [
  {
    title: "Write in Markdown",
    text: "Keep each skill's instructions in a format agents and people can read.",
  },
  {
    title: "Share publicly",
    text: "Publish skills to the gallery, or keep them private while you work.",
  },
  {
    title: "Stay in control",
    text: "Edit or delete your skills at any time from your dashboard.",
  },
];

export default function Home() {
  return (
    <>
      <Suspense>
        <WelcomeToast />
      </Suspense>
      <section className="hero py-24 px-4">
        <div className="hero-content text-center">
          <div className="max-w-xl flex flex-col items-center gap-6">
            <h1 className="text-5xl font-bold">Build &amp; Share Agent Skills</h1>
            <p className="text-lg">
              Create, manage and share reusable skills for your AI agents.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/skills" className="btn btn-primary">
                Browse Skills
              </Link>
              <Link href="/dashboard" className="btn btn-outline">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4 pb-16">
        {features.map((feature) => (
          <div key={feature.title} className="card bg-base-200">
            <div className="card-body">
              <h2 className="card-title">{feature.title}</h2>
              <p>{feature.text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
