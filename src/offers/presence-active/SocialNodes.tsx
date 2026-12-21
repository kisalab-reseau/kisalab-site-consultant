import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Twitch,
  MessageCircle,
  Pin,
  Ghost,
  Search,
  Hash,
  MessageSquare,
  Rss,
  Share2,
  Music,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const NETWORKS = {
  facebook: { icon: Facebook, color: "#1877F2", label: "Facebook" },
  instagram: { icon: Instagram, color: "#E4405F", label: "Instagram" },
  linkedin: { icon: Linkedin, color: "#0A66C2", label: "LinkedIn" },
  tiktok: { icon: Music, color: "#00f2fe", label: "TikTok" },
  youtube: { icon: Youtube, color: "#FF0000", label: "YouTube" },
  x: { icon: Twitter, color: "#FFFFFF", label: "X" },
  snapchat: { icon: Ghost, color: "#FFFC00", label: "Snapchat" },
  pinterest: { icon: Pin, color: "#BD081C", label: "Pinterest" },
  threads: { icon: Hash, color: "#FFFFFF", label: "Threads" },
  google: { icon: Search, color: "#4285F4", label: "Google" },
  whatsapp: { icon: MessageCircle, color: "#25D366", label: "WhatsApp" },
  messenger: { icon: MessageCircle, color: "#00B2FF", label: "Messenger" },
  telegram: { icon: Share2, color: "#0088cc", label: "Telegram" },
  discord: { icon: MessageSquare, color: "#5865F2", label: "Discord" },
  reddit: { icon: Rss, color: "#FF4500", label: "Reddit" },
  twitch: { icon: Twitch, color: "#9146FF", label: "Twitch" },
  bereal: { text: "BR.", color: "#FFFFFF", label: "BeReal" },
  bluesky: { text: "BSky", color: "#0085ff", label: "Bluesky" },
};

export const SocialNode = ({
  networkId,
  size = "md",
  className,
  delay = 0,
  blur = false,
  glowOpacity = 0.3,
}: {
  networkId: keyof typeof NETWORKS;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  delay?: number;
  blur?: boolean;
  glowOpacity?: number;
}) => {
  const net = NETWORKS[networkId];
  if (!net) return null;

  const sizeClasses = {
    sm: "w-12 h-12 text-sm",
    md: "w-16 h-16 text-base",
    lg: "w-24 h-24 text-xl",
    xl: "w-32 h-32 text-3xl",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
    xl: 56,
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{
        opacity: blur ? 0.4 : 1,
        scale: 1,
      }}
      viewport={{ once: true, margin: "100px" }}
      animate={{
        y: [0, -15, 0],
        rotate: [-2, 2, -2],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        y: {
          duration: 4 + (delay % 2),
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
        rotate: {
          duration: 5 + (delay % 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      whileHover={{
        scale: 1.1,
        opacity: 1,
        rotate: 0,
        transition: { duration: 0.2 },
      }}
      className={cn(
        "absolute glass-orb group cursor-pointer pointer-events-auto z-0",
        sizeClasses[size],
        blur && "blur-[3px] hover:blur-none",
        className,
      )}
      style={{
        boxShadow: `inset 0 0 20px ${net.color}${Math.floor(glowOpacity * 255)
          .toString(16)
          .padStart(2, "0")}, 0 8px 32px rgba(0,0,0,0.3)`,
      }}
    >
      <div
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ backgroundColor: net.color, opacity: glowOpacity }}
      />
      {"icon" in net ? (
        <net.icon
          size={iconSizes[size]}
          color={net.color}
          className="relative z-10 drop-shadow-lg transition-transform group-hover:scale-110 duration-300"
        />
      ) : (
        <span
          className="relative z-10 font-bold font-heading drop-shadow-lg transition-transform group-hover:scale-110 duration-300"
          style={{ color: net.color }}
        >
          {"text" in net ? net.text : ""}
        </span>
      )}
    </motion.div>
  );
};

export const SocialCluster = ({
  className,
  children,
  lines = [],
}: {
  className?: string;
  children: React.ReactNode;
  lines?: Array<{
    x1: string;
    y1: string;
    x2: string;
    y2: string;
    color: string;
  }>;
}) => {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-visible hidden md:block",
        className,
      )}
    >
      <svg className="absolute inset-0 w-full h-full overflow-visible z-0">
        {lines.map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.color}
            strokeWidth="1.5"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 2, delay: i * 0.2 }}
            className="drop-shadow-[0_0_8px_currentColor]"
          />
        ))}
      </svg>
      {children}
    </div>
  );
};
