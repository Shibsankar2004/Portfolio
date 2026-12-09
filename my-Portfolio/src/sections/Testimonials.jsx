import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const feedbacks = [
  {
    name: "Anirban Das",
    role: "Project Partner • B.Tech CSE (Final Year)",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    quote:
      "Handled the frontend architecture and API integration cleanly during our collaborative builds. Dependable problem-solver when shipping features before deadlines.",
  },
  {
    name: "Dr. Subrata Sen",
    role: "Project Guide • Dept. of CSE",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    quote:
      "Demonstrates a solid grasp of full-stack workflows, databases, and structured problem-solving. Consistently turns technical ideas into working prototypes.",
  },
  {
    name: "Rituparna Ghosh",
    role: "Collaborator • Frontend & UI",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    quote:
      "Great attention to layout consistency, responsiveness, and user flow. Easy to team up with on UI polish and feature iterations.",
  },
  {
    name: "Sourav Mukherjee",
    role: "Hackathon Teammate • Full-Stack",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    quote:
      "Adapts quickly to new stacks and debugs issues calmly under pressure. A strong team player for fast-paced engineering sprints.",
  },
];

function TiltFeedbackCard({ item, idx }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 20 });

  // কার্ডের 3D ঢাল ও ছবির সামান্য প্যারালাক্স মুভমেন্ট
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const imgX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="flex flex-col items-center text-center bg-gray-900/80 backdrop-blur hover:bg-gray-900 border border-gray-700/70 hover:border-gray-500/80 rounded-xl p-7 sm:p-8 shadow-lg transition-colors"
    >
      <motion.img
        src={item.avatar}
        alt={item.name}
        style={{ x: imgX, y: imgY, transform: "translateZ(24px)" }}
        className="w-16 h-16 rounded-full object-cover object-top border border-white/20 mb-5 shadow-md"
        loading="lazy"
      />

      <blockquote className="italic text-sm sm:text-base text-gray-200 leading-relaxed max-w-md mb-6">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <div className="mt-auto">
        <h3 className="text-base sm:text-lg font-semibold text-white">
          {item.name}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{item.role}</p>
      </div>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-black text-white py-20 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl font-semibold text-center mb-4 tracking-tight"
        >
          Peer &amp; Mentor Feedback
        </motion.h2>

        <p className="text-sm sm:text-base text-gray-400 text-center max-w-xl mx-auto mb-14">
          Feedback from project teammates, mentors, and peers I&apos;ve built
          alongside during my degree.
        </p>

        <div
          style={{ perspective: 1000 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          {feedbacks.map((item, idx) => (
            <TiltFeedbackCard key={item.name} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}