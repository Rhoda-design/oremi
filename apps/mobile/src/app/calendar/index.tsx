import { Redirect } from 'expo-router';
import { useSession } from '@/state/session';

export default function CalendarEntry() {
  const { state } = useSession();
  return <Redirect href={state.cycle.lastPeriod ? '/calendar/view' : '/calendar/length'} />;
}
