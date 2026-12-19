"use client";

import Link from "next/link";
import DeptCard from "@/components/departments/DeptCard";
import OfficeFloor from "@/components/departments/OfficeFloor";
import MainArea from "@/components/layout/MainArea";
import Sidebar from "@/components/layout/Sidebar";
import { initAudio, playUI } from "@/lib/audio";
import {
  getAgencyDownloadPath,
  getDepartmentSummaries,
  getRoomTiles,
  getSiteStats,
} from "@/lib/utils";
import styles from "@/app/page.module.scss";
import StandaloneVisitorCounter from "@/components/StandaloneVisitorCounter";

export default function HomePageContent() {
  const departments = getDepartmentSummaries();
  const stats = getSiteStats();
  const roomTiles = getRoomTiles();

  function handleEnterHQ(): void {
    void initAudio();
    void playUI("click");
  }

  return (
    <div className={styles.shell}>
      <Sidebar departments={departments} stats={stats} />
      <MainArea
        eyebrow="Command Floor"
        title="The Agency"
        description="Browse public AI specialist profiles and choose a skill pack for your work."
        hideHeader
      >
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Command Floor</p>
            <h1 className={styles.title}>THE AGENCY</h1>
            <p className={styles.subtitle}>
              {stats.totalAgents} public agents. {stats.totalDepartments} departments. One command floor.
            </p>
            <p>
              Find a specialist for planning, building, or reviewing work. Each
              profile explains what the skill does, when to use it, and how to
              try its pack in your own coding assistant.
            </p>
            <div className={styles.heroActions}>
              <Link href="#hq-map" className={styles.primaryAction} onClick={handleEnterHQ}>
                Enter floor
              </Link>
              <a href={getAgencyDownloadPath()} className={styles.secondaryAction} download>
                Download all agents
              </a>
            </div>
          </div>
          <aside className={styles.heroRail}>
            <dl className={styles.statsBar}>
              <div>
                <dt className="label-sm">Total agents</dt>
                <dd>{stats.totalAgents}</dd>
              </div>
              <div>
                <dt className="label-sm">Departments</dt>
                <dd>{stats.totalDepartments}</dd>
              </div>
              <div>
                <dt className="label-sm">Playbooks</dt>
                <dd>{stats.totalPlaybooks}</dd>
              </div>
              <div>
                <dt className="label-sm">Demo online</dt>
                <dd>{stats.onlineAgents}</dd>
              </div>
            </dl>

            <div className={styles.dutyPanel}>
              <div className={styles.dutyHeader}>
                <p className="label-sm">Demo online</p>
                <span className={styles.dutySignal}>Illustration</span>
              </div>
              <div className={styles.dutyCount}>{stats.onlineAgents}</div>
              <p className={styles.dutyCopy}>
                Status examples are part of the demo, not real-time availability.
              </p>
              <p className={styles.dutyMeta}>
                Browse {stats.totalPlaybooks} playbooks to see which kind of
                work each role can help with.
              </p>
            </div>
          </aside>
        </section>

        <section id="hq-map" className={styles.mapSection}>
          <div className={styles.sectionIntro}>
            <div>
              <p className="label-sm">Floor map</p>
              <h2>Explore the teams on the floor.</h2>
            </div>
            <p>
              Choose a room to see its roles. Statuses on the floor map are
              examples, not activity reports.
            </p>
          </div>
          <div className={styles.mapPanel}>
            <OfficeFloor tiles={roomTiles} />
          </div>
        </section>

        <section className={styles.directory}>
          <div className={styles.sectionIntro}>
            <div>
              <p className="label-sm">Department index</p>
              <h2>Find a department by the work it handles.</h2>
            </div>
            <p>
              Compare what each team covers and open the profiles relevant to
              your task.
            </p>
          </div>
          <div className={styles.departmentGrid}>
            {departments.map((department) => (
              <DeptCard key={department.slug} department={department} />
            ))}
          </div>
        </section>
        <StandaloneVisitorCounter />
      </MainArea>
    </div>
  );
}
