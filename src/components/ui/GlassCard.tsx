import React from "react";
import styles from "./GlassCard.module.css";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "success" | "danger" | "none";
}

export function GlassCard({ children, className = "", glowColor = "none" }: GlassCardProps) {
  return (
    <div className={`${styles.card} ${styles[glowColor]} ${className}`}>
      {children}
    </div>
  );
}
