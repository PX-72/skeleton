import { describe, expect, it } from 'vitest';
import { useCounterStore } from './counter.store';

describe('counter store', () => {
  it('should start at 0', () => {
    const state = useCounterStore.getState();
    expect(state.count).toBe(0);
  });

  it('should increment', () => {
    useCounterStore.getState().increment();
    expect(useCounterStore.getState().count).toBe(1);
  });

  it('should decrement', () => {
    useCounterStore.getState().decrement();
    expect(useCounterStore.getState().count).toBe(0);
  });

  it('should reset', () => {
    useCounterStore.getState().increment();
    useCounterStore.getState().increment();
    useCounterStore.getState().reset();
    expect(useCounterStore.getState().count).toBe(0);
  });
});
