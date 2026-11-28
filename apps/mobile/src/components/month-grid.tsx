import { Pressable, StyleSheet, View } from 'react-native';
import { monthGrid, type MonthCell } from '@oremi/shared';
import { t } from '@/i18n';
import { colors, radii, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  year: number;
  month: number; // 1-12
  selected?: string | null;
  marked?: string[];
  onPick?: (iso: string) => void;
}

function Day({
  cell,
  on,
  onPick,
}: {
  cell: NonNullable<MonthCell>;
  on: boolean;
  onPick?: (i: string) => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={cell.iso}
      accessibilityState={{ selected: on }}
      disabled={!onPick}
      onPress={() => onPick?.(cell.iso)}
      style={[styles.day, on ? styles.dayOn : null]}
    >
      <AppText variant="small" inverse={on}>
        {String(cell.day)}
      </AppText>
    </Pressable>
  );
}

export function MonthGrid({ year, month, selected, marked = [], onPick }: Props) {
  const wd = t('cal.wd').split(',');
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {wd.map((d, i) => (
          <View key={i} style={styles.cell}>
            <AppText variant="small" muted>
              {d}
            </AppText>
          </View>
        ))}
      </View>
      {monthGrid(year, month).map((w, i) => (
        <View key={i} style={styles.row}>
          {w.map((c, j) => (
            <View key={j} style={styles.cell}>
              {c ? (
                <Day cell={c} on={c.iso === selected || marked.includes(c.iso)} onPick={onPick} />
              ) : null}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  row: { flexDirection: 'row' },
  cell: { flex: 1, alignItems: 'center' },
  day: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayOn: { backgroundColor: colors.primary },
});
