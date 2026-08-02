"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/data/site";

export default function WhatsAppButton() {
  const link = buildWhatsAppLink("Hi Khaam Siraa Resort! I'd like to know more about a stay.");

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      className="group fixed bottom-6 right-6 z-40"
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-14 w-14 rounded-full bg-[#25D366]/60 [animation:whatsapp-pulse_3s_ease-out_infinite] group-hover:opacity-0"
      />
      <span
        className="relative flex h-14 items-center rounded-full border border-white/25 bg-[#25D366]/85 pl-[15px] pr-[15px] text-white shadow-[0_8px_28px_rgba(37,211,102,0.4)] backdrop-blur-md transition-all duration-300 ease-out group-hover:pr-5 group-hover:shadow-[0_10px_34px_rgba(37,211,102,0.55)]"
      >
        <MessageCircle className="h-[26px] w-[26px] shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:max-w-[140px] group-hover:opacity-100">
          Chat with Us
        </span>
      </span>
    </motion.a>
  );
}
