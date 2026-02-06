import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — SkyLab",
  description:
    "Learn about SkyLab — a global community showcasing the best cinematic drone footage.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 pb-20 pt-12 md:px-8">
      <h1 className="mb-10 animate-fade-in text-3xl font-semibold uppercase tracking-[0.3em] text-white">
        About SkyLab
      </h1>

      <div className="flex animate-fade-in flex-col gap-12 animation-delay-100">
        {/* Mission */}
        <div>
          <h2 className="mb-3 text-lg font-semibold uppercase tracking-[0.2em] text-white">
            Our Mission
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            SkyLab is a global community and gallery built for aerial
            creatives. We believe the world looks different from above, and the
            stories that drones can tell are only just beginning. Our mission is
            to provide a clean, cinematic stage for drone pilots to showcase
            their best footage and connect with an audience that appreciates
            the art of aerial filmmaking.
          </p>
        </div>

        {/* What we feature */}
        <div>
          <h2 className="mb-3 text-lg font-semibold uppercase tracking-[0.2em] text-white">
            What We Feature
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            From cinematic landscapes and fast-paced FPV runs to real estate
            tours and historical fly-overs, SkyLab curates diverse categories
            of drone content. Every video featured on the platform is selected
            for quality, composition, and storytelling. We currently showcase
            work across six categories: Cinematic, FPV, Real Estate, Nature,
            Cities, and History.
          </p>
        </div>

        {/* How to submit */}
        <div>
          <h2 className="mb-3 text-lg font-semibold uppercase tracking-[0.2em] text-white">
            How to Submit
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Head to the{" "}
            <Link href="/upload" className="text-white underline underline-offset-2">
              Upload
            </Link>{" "}
            page, fill in the details about your shot — location, drone model,
            tags — and attach your video file. Our team reviews every
            submission for quality and fit before publishing it to the gallery.
            We accept MP4, MOV, and WebM formats up to 2 GB.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-3 text-lg font-semibold uppercase tracking-[0.2em] text-white">
            Get In Touch
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Have questions, partnership ideas, or just want to say hello? Reach
            out to us at{" "}
            <a
              href="mailto:hello@skylab.aero"
              className="text-white underline underline-offset-2"
            >
              hello@skylab.aero
            </a>{" "}
            and we&apos;ll get back to you soon.
          </p>
        </div>
      </div>
    </section>
  );
}
