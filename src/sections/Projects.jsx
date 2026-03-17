import { useState } from "react";
import { Eye, ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "ConnectED: IMPLEMENTATION OF AN INTERACTIVE WEB-BASED TRACKING SYSTEM FOR CLSU ALUMNI GRADUATES ",
    description:
      "ConnectED is an implementation of an interactive web-based tracking system for CLSU alumni graduates. It is designed to streamline the management and monitoring of alumni data through a centralized platform.",
    images: [
      "/projects/Con-1.png",
      "/projects/project1-2.png",
      "/projects/project1-3.png",
    ],
    tags: ["Laravel", "Tailwind CSS", "JavaScript", "MySQL", "Bootstrap"],
    view: "#",
    link: "https://alumni-hub.clsu.edu.ph/login",
  },
  {
    title: "POS System (DejaBrew)",
    description:
      "A full-stack Point of Sale (POS) system developed for DejaBrew, a coffee shop. Built with a robust backend to handle order processing, real-time sales tracking, inventory management, and receipt generation, paired with a modern frontend interface to streamline transactions for cashiers and enhance overall operational efficiency.",
    images: ["/projects/dej1.png"],
    tags: ["PHP", "JavaScript", "CSS", "Bootstrap", "MySQL"],
    view: "#",
   
  },
  {
    title: "SparklePay",
    description:
      "SparklePay is a full-stack e-commerce platform where businesses can explore, compare, and purchase POS and Self-Checkout Machines. The website includes detailed product features, pricing information, a functional contact page, and an About section, providing users with a seamless, informative, and secure shopping experience.",
    images: ["/projects/spar1.png"],
    tags: ["React.js", "CSS", "JavaScript", "Bootstrap"],
    view: "#",
    link: "https://sparklepay.vercel.app/",
  },
  {
    title: "Ondago: E-Commerce Platform",
    description:
      "A full-stack e-commerce platform for shoes, featuring a user-facing storefront and an admin panel for managing products, tracking orders and shipping, monitoring customers and subscribers, and analyzing category performance, delivering a seamless experience for both users and administrators.",
    images: ["/projects/ond1.png"],
    tags: ["PHP", "Bootstrap", "CSS", "JavaScript", "MySQL"],
    view: "#",
   
  },
];


// 🔥 MODAL COMPONENT
const ProjectModal = ({ project, onClose }) => {
  const [current, setCurrent] = useState(0);

  if (!project) return null;

  const next = () =>
    setCurrent((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );

  const prev = () =>
    setCurrent((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 transition-opacity duration-300">

      {/* Modal */}
      <div className="relative w-full max-w-6xl bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-white/20 text-white text-xl shadow-md transition-all duration-300"
        >
          ✕
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">

          {/* Image Carousel */}
          <div className="flex justify-center pt-8 pb-3 relative group">
            <div className="relative rounded-2xl shadow-xl overflow-hidden border border-white/20 bg-white/10 p-2">
              <img
                src={project.images[current]}
                className="max-w-full max-h-[450px] rounded-xl object-contain transition-transform duration-500 hover:scale-105"
                alt=""
              />
            </div>

            {/* Prev Button */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-primary/70 text-white w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-primary/70 text-white w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
            >
              ›
            </button>

            {/* Counter */}
            <div className="absolute bottom-3 right-6 bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
              {current + 1} / {project.images.length}
            </div>
          </div>

          {/* Text Content */}
          <div className="px-8 pb-6 text-center">
            <h2 className="text-2xl md:text-2xl font-bold text-white leading-snug drop-shadow-md">
              {project.title}
            </h2>
            
          </div>

        </div>
      </div>
    </div>
  );
};
// 🔥 MAIN COMPONENT
export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-12 relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}make an impact.
            </span>
          </h2>

          <p className="text-muted-foreground">
            A selection of my recent work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden"
            >
              
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                {/* Overlay Buttons */}
<div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">

  {/* OPEN MODAL */}
  <button
    onClick={() => setSelectedProject(project)}
    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
  >
    <Eye className="w-5 h-5" />
  </button>

  {/* CONDITIONAL LINK BUTTON */}
  {project.link && project.link !== "" && (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
    >
      <ArrowUpRight className="w-5 h-5" />
    </a>
  )}

</div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <AnimatedBorderButton>
            View All Projects
            <Eye className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>

      {/* 🔥 MODAL RENDER */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};