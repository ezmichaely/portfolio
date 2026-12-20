import type { CSSProperties } from "react"
import { backEnd, frontEnd, toolsTech } from "@/versions/v4/constants"
import styles from "./about.module.css"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/versions/v4/components/ui/tabs"

const categories = [
  { id: "frontend", label: "Frontend", items: frontEnd },
  { id: "backend", label: "Backend", items: backEnd },
  { id: "tools", label: "Tools", items: toolsTech },
]

const total = categories.reduce((n, c) => n + c.items.length, 0)
const allTech = categories.flatMap((c) => c.items.map((i) => i.title))
const pad = (n: number) => String(n).padStart(2, "0")

const Skills = () => (
  <div className={styles.skillContainer}>
    <div className={styles.stackPanel}>
      <div className={styles.stackHead}>
        <div>
          <p className={styles.stackKicker}>{"// loadout"}</p>
          <h3 className={styles.stackTitle}>
            Skills <span>&amp;</span> Technologies
          </h3>
        </div>
        <p className={styles.stackStatus}>
          <span className={styles.stackDot} aria-hidden="true" />
          {pad(total)} modules · {pad(categories.length)} classes
        </p>
      </div>

      <Tabs defaultValue="frontend" className="mt-5">
        <TabsList className={styles.stackTabs} aria-label="Skill categories">
          {categories.map((c, i) => (
            <TabsTrigger key={c.id} value={c.id} className={styles.stackTab}>
              <span className={styles.tabIndex} aria-hidden="true">{pad(i + 1)}</span>
              <span>{c.label}</span>
              <span className={styles.tabCount}>{pad(c.items.length)}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((c) => (
          <TabsContent key={c.id} value={c.id} className={styles.stackContent}>
            <div className={styles.stackGrid}>
              {c.items.map((item, i) => (
                <div
                  key={item.title}
                  className={styles.stackCell}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className={styles.cellIndex} aria-hidden="true">{pad(i + 1)}</span>
                  <div className={styles.cellIcon}>{item.icon}</div>
                  <p className={styles.cellName}>{item.title}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className={styles.stackTicker} aria-hidden="true">
        <div className={styles.stackTrack}>
          {[...allTech, ...allTech].map((tech, i) => (
            <span key={`${tech}-${i}`}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
)

export default Skills
