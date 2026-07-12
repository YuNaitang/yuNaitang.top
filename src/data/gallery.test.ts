import { describe, it, expect } from 'vitest';
import { prettifyTitle } from './gallery';

describe('prettifyTitle', () => {
  it('replaces underscores with spaces', () => {
    expect(prettifyTitle('hello_world')).toBe('hello world');
  });

  it('replaces hyphens with spaces', () => {
    expect(prettifyTitle('my-photo')).toBe('my photo');
  });

  it('collapses multiple spaces', () => {
    expect(prettifyTitle('hello___world')).toBe('hello world');
  });

  it('trims leading/trailing whitespace', () => {
    expect(prettifyTitle('  hello_world  ')).toBe('hello world');
  });

  it('handles mixed separators', () => {
    expect(prettifyTitle('IMG_2024-01-01_001')).toBe('IMG 2024 01 01 001');
  });

  it('handles empty string', () => {
    expect(prettifyTitle('')).toBe('');
  });

  it('handles string with no separators', () => {
    expect(prettifyTitle('photo')).toBe('photo');
  });
});
