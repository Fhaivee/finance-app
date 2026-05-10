"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Wallet, Target, TrendingUp, Settings, LogOut, Hexagon } from "lucide-react";
import styles from "./DashboardLayout.module.css";
import { useSession, signOut } from "next-auth/react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Portfolio", href: "/portfolio", icon: Wallet },
    { name: "Expenses", href: "/expenses", icon: TrendingUp },
    { name: "Goals", href: "/goals", icon: Target },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Hexagon className={styles.logoIcon} size={28} />
          Aether
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={item.name}>
                <div className={`${styles.navItem} ${isActive ? styles.active : ""}`}>
                  <Icon />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: "auto" }}>
          <div className={styles.navItem} onClick={() => signOut()}>
            <LogOut />
            Sign Out
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div>
            <h2>Welcome back, {session?.user?.name?.split(' ')[0] || "Explorer"}</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "0.25rem" }}>
              Here's your financial overview for today.
            </p>
          </div>
          <div className={styles.userProfile}>
            <div className={styles.userInfo} style={{ alignItems: "flex-end" }}>
              <span className={styles.userName}>{session?.user?.name || "Guest User"}</span>
              <span className={styles.userLevel}>Lv. 1 <span className={styles.levelBadge}>Novice</span></span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={session?.user?.image || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} 
              alt="User Avatar" 
              className={styles.avatar} 
            />
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
