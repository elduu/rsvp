import { motion } from "framer-motion";

export default function StatCard({ title, value }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="
        bg-panel
        border border-stroke
        rounded-2xl
        p-5
        shadow-lg
        hover:shadow-glow
        transition
      "
    >
      <p className="text-soft text-sm">{title}</p>

      <h2 className="text-3xl font-bold mt-2 text-primary">
        {value}
      </h2>
    </motion.div>
  );
}