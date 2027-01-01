import { expect, it } from 'vitest';

// Throwaway: proves the GitHub check goes red. Reverted in the next commit.
it('fails on purpose', () => {
  expect('red').toBe('green');
});
