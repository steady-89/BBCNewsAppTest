import { formatDate } from './formatDate';

describe('util: formatDate', () => {
  it('formats a standard ISO date string correctly', () => {
    expect(formatDate('2026-05-16T09:30:00Z')).toBe('16 May 2026');
  });
});
