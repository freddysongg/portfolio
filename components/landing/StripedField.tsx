import styles from '@/components/sections/Landing.module.css';

type StripedFieldVariant = 'stage' | 'work';

interface StripedFieldProps {
  activeIndex: number;
  layerCount: number;
  variant?: StripedFieldVariant;
}

export function StripedField({
  activeIndex,
  layerCount,
  variant = 'stage',
}: StripedFieldProps): React.ReactElement {
  const fieldClassName: string =
    variant === 'work'
      ? `${styles.stripedField} ${styles.workStripedField}`
      : `${styles.stripedField} ${styles.stageStripedField}`;

  return (
    <div className={fieldClassName} aria-hidden='true'>
      {Array.from(
        { length: layerCount },
        (_unused: unknown, layerIndex: number): React.ReactElement => (
          <div
            className={styles.stripeLayer}
            data-active={layerIndex === activeIndex}
            key={layerIndex}
          />
        )
      )}
    </div>
  );
}
