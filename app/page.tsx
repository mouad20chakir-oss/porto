"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  type MotionStyle,
} from "framer-motion";

type Filter = "all" | "websites" | "video";

type WebsiteProject = {
  type: "websites";
  name: string;
  description: string;
  image: string;
  liveDemo: string;
  codeUrl: string;
};

type VideoProject = {
  type: "video";
  id: string;
  title: string;
  description: string;
  mode: "embed" | "html5";
  videoUrl: string;
  embedUrl?: string;
  thumbnail: string;
  poster?: string;
  liveDemo: string;
  codeUrl: string;
};

type Project = WebsiteProject | VideoProject;

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Websites", value: "websites" },
  { label: "Video Editing", value: "video" },
];

const projects: Project[] = [
  {
    type: "websites",
    name: "Aurelia Atelier",
    description:
      "Luxury fashion e-commerce with elevated product storytelling and seamless checkout.",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1600&q=80",
    liveDemo: "https://aurelia-atelier.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/Watch-store",
  },
  {
    type: "video",
    id: "brand-film",
    title: "Brand Film - Motion Reel",
    description:
      "A premium visual narrative crafted for social campaigns and launch teasers.",
    mode: "embed",
    videoUrl: "https://www.youtube.com/watch?v=gG4QJjL1N04",
    embedUrl: "https://www.youtube.com/embed/gG4QJjL1N04?rel=0&modestbranding=1",
    thumbnail:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80",
    liveDemo: "https://video-reel-one.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/res-testi",
  },
  {
    type: "websites",
    name: "Lumen Interiors",
    description:
      "High-ticket home decor store featuring immersive visuals and editorial category pages.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    liveDemo: "https://lumen-interiors.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/Ecom-store",
  },
  {
    type: "video",
    id: "product-showcase",
    title: "Product Showcase Edit",
    description:
      "Polished promo edit with custom transitions, pacing, and cinematic color grading.",
    mode: "html5",
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    poster:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    liveDemo: "https://video-reel-two.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/dashboard",
  },
  {
    type: "websites",
    name: "Noir Timepieces",
    description:
      "Performance-focused storefront for collectible watches with bespoke cart experience.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1600&q=80",
    liveDemo: "https://noir-timepieces.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/Salat-Timer",
  },
  {
    type: "video",
    id: "event-highlight",
    title: "Event Highlight Reel",
    description:
      "Fast-cut event recap designed for paid ads, shorts, and premium social posting.",
    mode: "embed",
    videoUrl: "https://vimeo.com/76979871",
    embedUrl:
      "https://player.vimeo.com/video/76979871?h=8272103f6e&title=0&byline=0&portrait=0",
    thumbnail:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1400&q=80",
    liveDemo: "https://video-reel-three.vercel.app",
    codeUrl: "https://github.com/mouad20chakir-oss/JeuDuPendu",
  },
];

const heroPhotoPath = "/profile-photo.jpg";

function Magnetic({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 14, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 200, damping: 14, mass: 0.25 });
  const style: MotionStyle = {
    x: springX,
    y: springY,
  };

  return (
    <motion.div
      className={className}
      style={style}
      onMouseMove={(event) => {
        const target = event.currentTarget.getBoundingClientRect();
        const offsetX = event.clientX - (target.left + target.width / 2);
        const offsetY = event.clientY - (target.top + target.height / 2);
        x.set(offsetX * 0.18);
        y.set(offsetY * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 240, damping: 16 }}
    >
      {children}
    </motion.div>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function ActionButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "inline-flex rounded-full border border-emerald-500 bg-emerald-500 px-4 py-1.5 text-sm text-white transition hover:bg-emerald-600"
      : "inline-flex rounded-full border border-[#D1D5DB] bg-white px-4 py-1.5 text-sm text-[#1F2937] transition hover:border-emerald-500 hover:text-emerald-700";
  return (
    <Magnetic className="inline-flex">
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    </Magnetic>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Magnetic className="inline-flex">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50"
      >
        {children}
      </a>
    </Magnetic>
  );
}

function PremiumVideoCard({
  project,
  onOpen,
}: {
  project: VideoProject;
  onOpen: (video: VideoProject) => void;
}) {
  return (
    <article className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group relative block w-full overflow-hidden rounded-2xl border border-[#E5E7EB]"
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} thumbnail`}
          className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-emerald-600 shadow-sm">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l10.29-6.86a1 1 0 0 0 0-1.72L9.52 4.28A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-xs text-[#1F2937]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Showreel
        </span>
      </button>
      <div className="pt-4">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6B7280]">
          Video Editing
        </p>
        <h3 className="mt-2 text-lg font-semibold text-[#1F2937]">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#4B5563]">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <ActionButton href={project.liveDemo}>Live Demo</ActionButton>
          <ActionButton href={project.codeUrl} variant="secondary">
            View Code
          </ActionButton>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  });
  const progressGlow = useMotionTemplate`0 0 10px rgba(16, 185, 129, ${progressScale})`;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.type === activeFilter);
  }, [activeFilter]);

  const websiteProjects = filteredProjects.filter(
    (project): project is WebsiteProject => project.type === "websites",
  );
  const videoProjects = filteredProjects.filter(
    (project): project is VideoProject => project.type === "video",
  );

  const handleSendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSending(true);
    setToast(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to send message.");
      }
      setToast("Success! Your message has been sent.");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setToast(null), 3400);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send message.";
      setToast(message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1F2937]">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-emerald-500"
        style={{ scaleX: progressScale, width: "100%", boxShadow: progressGlow }}
      />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(16,185,129,0.08),transparent_28%),radial-gradient(circle_at_88%_14%,rgba(16,185,129,0.07),transparent_24%)]" />

      <main className="relative mx-auto w-full max-w-7xl px-6 py-10 md:px-10 md:py-14">
        <Reveal>
          <header className="mb-10 grid items-center gap-8 rounded-2xl border border-[#E5E7EB] bg-white/85 px-6 py-8 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-[20px] md:grid-cols-[1.35fr_0.8fr] md:px-10 md:py-10">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#6B7280]">
              Portfolio Hub
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#1F2937] md:text-5xl">
              White glassmorphism, premium digital execution.
            </h1>
            <p className="mt-4 max-w-3xl text-[#4B5563]">
              A refined hybrid portfolio of e-commerce websites and advanced video
              editing work presented in one clean, unified bento system.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-48 w-48 rounded-full border border-[#E5E7EB] bg-white p-1.5 shadow-[0_8px_20px_rgba(15,23,42,0.08)] md:h-56 md:w-56">
              <div className="h-full w-full overflow-hidden rounded-full border border-[#E5E7EB] bg-white">
                <img
                  src={heroPhotoPath}
                  alt="Portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          </header>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="mb-8 flex flex-wrap gap-3">
          {filters.map((filter) => {
            const selected = activeFilter === filter.value;
            return (
              <Magnetic key={filter.value} className="inline-flex">
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full border px-5 py-2 text-sm tracking-wide transition ${
                    selected
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-emerald-500 hover:text-emerald-700"
                  }`}
                >
                  {filter.label}
                </button>
              </Magnetic>
            );
          })}
          </section>
        </Reveal>

        <section className="grid gap-6 lg:grid-cols-2">
          {websiteProjects.length > 0 ? (
            <Reveal delay={0.1}>
            <article className="rounded-2xl border border-[#E5E7EB] bg-white/90 p-5 shadow-[0_10px_24px_rgba(15,23,42,0.05)] backdrop-blur-[20px]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#1F2937]">Website Projects</h2>
              <span className="rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-emerald-700">
                E-commerce
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {websiteProjects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
                >
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                    <img
                      src={project.image}
                      alt={`${project.name} website preview`}
                      className="h-44 w-full object-cover transition duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="pt-3">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
                      Websites
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-[#1F2937]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <ActionButton href={project.liveDemo}>Live Demo</ActionButton>
                      <ActionButton href={project.codeUrl} variant="secondary">
                        View Code
                      </ActionButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            </article>
            </Reveal>
          ) : null}

          {videoProjects.length > 0 ? (
            <Reveal delay={0.16}>
            <article className="rounded-2xl border border-[#E5E7EB] bg-white/90 p-5 shadow-[0_10px_24px_rgba(15,23,42,0.05)] backdrop-blur-[20px]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#1F2937]">Video Editing Work</h2>
              <span className="rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-emerald-700">
                Showreels
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {videoProjects.map((project) => (
                <PremiumVideoCard
                  key={project.title}
                  project={project}
                  onOpen={setActiveVideo}
                />
              ))}
            </div>
            </article>
            </Reveal>
          ) : null}
        </section>

        <Reveal delay={0.18}>
          <section className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white/85 p-6 shadow-[0_10px_24px_rgba(15,23,42,0.05)] backdrop-blur-[20px] md:p-8">
          <div className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#6B7280]">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#1F2937]">
                Let&apos;s Work Together
              </h2>
              <p className="mt-3 max-w-lg text-[#4B5563]">
                Tell us about your next website or video project. We focus on
                premium execution, clean aesthetics, and measurable business impact.
              </p>
              <div className="mt-6 flex gap-3">
                <SocialIcon
                  href="https://www.linkedin.com/in/chakir-mouad-82049733b/"
                  label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M5 3.5A1.5 1.5 0 1 1 5 6.5 1.5 1.5 0 0 1 5 3.5ZM3.75 8h2.5v12h-2.5V8Zm6 0h2.4v1.64h.03c.33-.63 1.14-1.64 2.86-1.64 3.06 0 3.62 2.01 3.62 4.62V20h-2.5v-6.55c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.52 1.7-2.52 3.46V20h-2.5V8Z" />
                  </svg>
                </SocialIcon>
                <SocialIcon href="https://github.com/mouad20chakir-oss" label="GitHub">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.21.68-.47v-1.82c-2.78.61-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.61.07-.61 1 .07 1.52 1.02 1.52 1.02.88 1.53 2.32 1.08 2.88.83.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.96 0-1.1.39-2 .02-2.71 0 0 .84-.27 2.75 1.03a9.4 9.4 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.39.71.15 1.61.08 2.71 0 3.86-2.34 4.71-4.57 4.96.36.3.68.9.68 1.82v2.7c0 .27.18.58.69.47A10 10 0 0 0 12 2Z" />
                  </svg>
                </SocialIcon>
                <SocialIcon href="https://wa.me/0688078160" label="WhatsApp">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.73a1 1 0 0 0 1.22 1.22L8 21.66A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-3.93-1.03l-.35-.2-2.48.68.68-2.48-.2-.35A8 8 0 1 1 12 20Zm4.16-5.78c-.23-.12-1.37-.68-1.58-.76-.21-.08-.36-.12-.51.12-.15.23-.58.76-.71.91-.13.16-.26.18-.49.06-.23-.12-.97-.36-1.85-1.14-.69-.62-1.15-1.38-1.28-1.61-.13-.23-.01-.35.1-.46.1-.1.23-.26.35-.39.12-.13.16-.23.23-.39.08-.16.04-.29-.02-.41-.06-.12-.51-1.23-.7-1.69-.19-.46-.38-.39-.51-.39h-.43c-.15 0-.39.06-.59.29-.2.23-.77.75-.77 1.83 0 1.08.79 2.12.9 2.26.12.15 1.56 2.39 3.77 3.35 2.22.95 2.22.63 2.62.59.4-.04 1.27-.52 1.45-1.03.18-.51.18-.94.13-1.03-.05-.09-.2-.14-.43-.26Z" />
                  </svg>
                </SocialIcon>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSendMessage}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(event) =>
                  setFormData((previous) => ({ ...previous, name: event.target.value }))
                }
                className="w-full rounded-xl border border-white/85 bg-white/60 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-emerald-300 focus:bg-white"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(event) =>
                  setFormData((previous) => ({ ...previous, email: event.target.value }))
                }
                className="w-full rounded-xl border border-white/85 bg-white/60 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-emerald-300 focus:bg-white"
              />
              <textarea
                rows={5}
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    message: event.target.value,
                  }))
                }
                className="w-full rounded-xl border border-white/85 bg-white/60 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-emerald-300 focus:bg-white"
              />
              <Magnetic className="inline-flex">
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex rounded-full border border-emerald-500 bg-emerald-500 px-6 py-2.5 text-sm text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </Magnetic>
            </form>
          </div>
          </section>
        </Reveal>
      </main>

      <Magnetic className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/0688078160"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="inline-flex h-14 w-14 animate-[pulse_2s_ease-in-out_infinite] items-center justify-center rounded-full border border-emerald-300 bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.55)] transition hover:bg-emerald-600"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current">
            <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.73a1 1 0 0 0 1.22 1.22L8 21.66A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-3.93-1.03l-.35-.2-2.48.68.68-2.48-.2-.35A8 8 0 1 1 12 20Zm4.16-5.78c-.23-.12-1.37-.68-1.58-.76-.21-.08-.36-.12-.51.12-.15.23-.58.76-.71.91-.13.16-.26.18-.49.06-.23-.12-.97-.36-1.85-1.14-.69-.62-1.15-1.38-1.28-1.61-.13-.23-.01-.35.1-.46.1-.1.23-.26.35-.39.12-.13.16-.23.23-.39.08-.16.04-.29-.02-.41-.06-.12-.51-1.23-.7-1.69-.19-.46-.38-.39-.51-.39h-.43c-.15 0-.39.06-.59.29-.2.23-.77.75-.77 1.83 0 1.08.79 2.12.9 2.26.12.15 1.56 2.39 3.77 3.35 2.22.95 2.22.63 2.62.59.4-.04 1.27-.52 1.45-1.03.18-.51.18-.94.13-1.03-.05-.09-.2-.14-.43-.26Z" />
          </svg>
        </a>
      </Magnetic>

      {toast ? (
        <div className="fixed right-6 top-6 z-50 rounded-xl border border-[#D1FAE5] bg-white px-4 py-3 text-sm text-emerald-700 shadow-sm">
          {toast}
        </div>
      ) : null}

      {activeVideo ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl border border-[#374151] bg-[#111827] p-3 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-sm font-medium text-white">{activeVideo.title}</h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded-full border border-white/25 px-3 py-1 text-xs text-white transition hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl">
              {activeVideo.mode === "embed" ? (
                <iframe
                  className="h-full w-full"
                  src={activeVideo.embedUrl ?? activeVideo.videoUrl}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.poster}
                  className="h-full w-full object-cover"
                  controls
                  autoPlay
                />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
