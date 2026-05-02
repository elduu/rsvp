import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 backdrop-blur-glass bg-black/40 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-semibold tracking-wide text-primary">
          InviteYours Admin
        </h1>

        <div className="text-sm text-gray-400">
           Dashboard
        </div>
      </div>
    </motion.div>
  );
}