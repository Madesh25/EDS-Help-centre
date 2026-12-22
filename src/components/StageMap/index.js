import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

/** Draws the SOP outline (stages and their sections) from the contents tree. */
export default function StageMap() {
  const stages = useDocsSidebar().items.filter(
    (item) => item.type === 'category' && !item.customProps?.guide,
  );
  return (
    <ol className={styles.stages}>
      {stages.map((stage) => (
        <li key={stage.label} className={clsx(styles.stage, 'help-stage')}>
          <Heading as="h3" id={stage.href.split('/').pop()} className={styles.stageTitle}>
            {stage.label}
          </Heading>
          <ul className={styles.sections}>
            {stage.items.map((section) => (
              <li key={section.href} className="help-section">
                <Link to={section.href} className={styles.section}>
                  <strong>{section.label}</strong>
                  <span>{section.customProps?.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
