import type { AgentPlaybook } from "@/lib/types";
import styles from "./PlaybookWall.module.scss";

interface PlaybookWallProps {
  playbooks: AgentPlaybook[];
  departmentId: string;
}

export default function PlaybookWall({
  playbooks,
  departmentId,
}: PlaybookWallProps) {
  return (
    <section className={styles.wall} data-department={departmentId}>
      <div className={styles.header}>
        <div>
          <p className="label-sm">Related playbooks</p>
          <h3>Playbooks associated with this role.</h3>
        </div>
        <span className={styles.count}>{playbooks.length} loaded</span>
      </div>
      <div className={styles.grid}>
        {playbooks.map((playbook, index) => (
          <article key={playbook.id} className={styles.card}>
            <span className={styles.icon} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className={styles.label}>PLAYBOOK</p>
              <h4>{playbook.name}</h4>
              <p className={styles.description}>{playbook.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
