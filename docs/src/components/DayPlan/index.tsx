import type { ReactNode } from "react";
import styles from "./styles.module.css";

type Lamp = "on" | "off" | "mixed";

export interface DayPlanRow {
  time: string;
  detail?: string;
  sun?: "rise" | "set";
  lamp: Lamp;
  title: string;
  summary: string;
}

function SunIcon({ rising }: { rising: boolean }): ReactNode {
  return (
    <svg className={styles.sun} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={
          rising
            ? "M3 12h4.5m9 0H21M5.6 5.6l2.1 2.1m8.6 0 2.1-2.1M12 3v3M8 12a4 4 0 0 1 8 0M3 16h18M3 20h18M12 9.5V6.8m-2 1.7 2-2 2 2"
            : "M3 12h4.5m9 0H21M5.6 5.6l2.1 2.1m8.6 0 2.1-2.1M12 3v3M8 12a4 4 0 0 1 8 0M3 16h18M3 20h18M12 6.5v2.7m-2-1.7 2 2 2-2"
        }
      />
    </svg>
  );
}

export default function DayPlan({
  rows,
  label,
}: {
  rows: Array<DayPlanRow>;
  label: string;
}): ReactNode {
  return (
    <ol className={styles.plan} aria-label={label}>
      {rows.map((row) => (
        <li className={styles.row} key={`${row.time}-${row.title}`}>
          <span className={styles.time}>
            <span className={styles.timePrimary}>
              {row.sun ? <SunIcon rising={row.sun === "rise"} /> : null}
              {row.time}
            </span>
            {row.detail ? (
              <span className={styles.timeSecondary}>{row.detail}</span>
            ) : null}
          </span>
          <span
            className={styles.lamp}
            data-lamp={row.lamp}
            role="img"
            aria-label={
              row.lamp === "on"
                ? "Turns on"
                : row.lamp === "off"
                  ? "Turns off"
                  : "Turns on, then off"
            }
          />
          <span className={styles.content}>
            <strong>{row.title}</strong>
            <span className={styles.summary}>{row.summary}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
