"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { BulbOutlined, MoonOutlined } from "@ant-design/icons";
import PwaInstallAction from "@/components/pwa/PwaInstallAction";
import type { SidebarDepartmentSummary, SiteStats } from "@/lib/types";
import { getAgencyData } from "@/lib/utils";
import {
  getDocumentTheme,
  resolveTheme,
  setTheme,
  subscribeToTheme,
  type ThemeMode,
} from "@/lib/theme";
import styles from "./Sidebar.module.scss";

interface SidebarProps {
  departments: SidebarDepartmentSummary[];
  stats: SiteStats;
  activeDepartmentSlug?: string;
}

export default function Sidebar({
  departments,
  stats,
  activeDepartmentSlug,
}: SidebarProps) {
  const pathname = usePathname();
  const theme = useSyncExternalStore(
    subscribeToTheme,
    () => getDocumentTheme() ?? resolveTheme(),
    () => "dark",
  );

  function toggleTheme(): void {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }


  const labels = { command: "Command", engineering: "Engineering", design: "Design", quality: "Quality", security: "Security", knowledge: "Research" };
  const version = getAgencyData().meta.version;

  return (
    <>
      <aside className={styles.sidebar}>
        <div className={styles.controlStack}>
          <button
            type="button"
            className={styles.controlToggle}
            onClick={toggleTheme}
            aria-pressed={theme === "light"}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Light mode active" : "Dark mode active"}
          >
            <span className={styles.controlIcon} suppressHydrationWarning>
              {theme === "light" ? <MoonOutlined aria-hidden /> : <BulbOutlined aria-hidden />}
            </span>
            <span className={styles.controlMeta} suppressHydrationWarning>
              <span className={styles.controlLabel}>Display</span>
              <span className={styles.controlValue}>{theme === "light" ? "Light" : "Dark"}</span>
            </span>
            <span
              className={styles.controlIndicator}
              data-state={theme === "light" ? "light" : "dark"}
              aria-hidden
            />
          </button>
          <PwaInstallAction className={styles.installControl} />
        </div>

        <div className={styles.brandBlock}>
          <p className="label-sm">Agency HQ</p>
          <Link href="/" className={styles.brandLink}>
            <span className={styles.brand}>
              <span className={styles.brandLead}>The</span>
              <span className={styles.brandWord}>Agency</span>
            </span>
          </Link>
          <p className={styles.copy}>
            A directory of public roles and skill packs.
          </p>
        </div>

        <section className={styles.statusCard}>
          <div>
            <p className="label-sm">Demo online</p>
            <strong>{stats.onlineAgents}</strong>
          </div>
          <dl className={styles.statusGrid}>
            <div>
              <dt className="label-sm">Public</dt>
              <dd>{stats.totalAgents}</dd>
            </div>
            <div>
              <dt className="label-sm">Demo busy</dt>
              <dd>{stats.busyAgents}</dd>
            </div>
            <div>
              <dt className="label-sm">Demo idle</dt>
              <dd>{stats.idleAgents}</dd>
            </div>
            <div>
              <dt className="label-sm">Rooms</dt>
              <dd>{stats.totalDepartments}</dd>
            </div>
          </dl>
        </section>

        <nav className={styles.nav} aria-label="Departments">
          {departments.map((department) => {
            const isActive =
              activeDepartmentSlug === department.slug ||
              pathname === `/departments/${department.slug}`;

            return (
              <Link
                key={department.slug}
                className={styles.link}
                href={`/departments/${department.slug}`}
                data-active={isActive}
                data-department={department.id}
              >
                <span className={styles.linkAccent} aria-hidden />
                <span className={styles.linkBody}>
                  <span className={styles.linkTitle}>{department.name}</span>
                  <span className={styles.linkMeta}>
                    {department.onlineCount} demo online
                  </span>
                </span>
                <span className={styles.linkCount}>{department.agentCount}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.versionBlock}>
          <span className="label-sm">Version</span>
          <span>v{version}</span>
        </div>
      </aside>

      <nav className={styles.mobileNav} aria-label="Quick department navigation">
        <Link href="/app" className={styles.mobileHome} data-active={pathname === "/app"} aria-current={pathname === "/app" ? "page" : undefined}>
          Floor
        </Link>
        {departments.map((department) => {
          const isActive =
            activeDepartmentSlug === department.slug ||
            pathname === `/departments/${department.slug}`;

          return (
            <Link
              key={department.slug}
              href={`/departments/${department.slug}`}
              className={styles.mobileLink}
              data-active={isActive}
              aria-current={isActive ? "page" : undefined}
              data-department={department.id}
              aria-label={`Open ${department.name}`}
              title={department.name}
            >
              {labels[department.id] ?? department.name}
            </Link>
          );
        })}
        <button
          type="button"
          className={styles.mobileTheme}
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          aria-pressed={theme === "light"}
        >
          {theme === "light" ? <MoonOutlined aria-hidden /> : <BulbOutlined aria-hidden />}
        </button>
        <PwaInstallAction compact className={styles.mobileInstall} />
      </nav>
    </>
  );
}
