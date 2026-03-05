import { Badge, Button } from '@shared-ui';
import { useCounterStore } from './store/counter.store';

export default function App() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <section className="rounded-lg border border-border p-6">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-lg font-semibold text-foreground">Remote One</h2>
        <Badge variant="secondary">MFE</Badge>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="secondary" size="sm" onClick={decrement}>
          -
        </Button>
        <span className="min-w-[3ch] text-center text-2xl font-bold tabular-nums">{count}</span>
        <Button variant="secondary" size="sm" onClick={increment}>
          +
        </Button>
        <Button variant="ghost" size="sm" onClick={reset}>
          Reset
        </Button>
      </div>
    </section>
  );
}
