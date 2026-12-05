import { readFileSync } from 'node:fs';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import ThemeToggle from './ThemeToggle';

let media;
let onSystemChange;

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  media = { matches: false, addEventListener: vi.fn((event, listener) => { onSystemChange = listener; }), removeEventListener: vi.fn() };
  vi.stubGlobal('matchMedia', vi.fn(() => media));
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test('follows system changes until the reader chooses a theme', async () => {
  const user = userEvent.setup();
  media.matches = true;
  render(<ThemeToggle />);
  const toggle = screen.getByRole('button', { name: 'Dark theme' });
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  act(() => onSystemChange({ matches: false }));
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await user.click(toggle);
  expect(localStorage.getItem('theme')).toBe('dark');
  act(() => onSystemChange({ matches: false }));
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('keeps a saved light choice over a dark system preference and supports keyboard toggling', async () => {
  const user = userEvent.setup();
  localStorage.setItem('theme', 'light');
  media.matches = true;
  render(<ThemeToggle />);
  const toggle = screen.getByRole('button', { name: 'Dark theme' });
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await user.tab();
  expect(toggle).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(localStorage.getItem('theme')).toBe('dark');
});

test('can change theme when storage is unavailable', async () => {
  const user = userEvent.setup();
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage disabled'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage disabled'); });
  media.matches = true;
  render(<ThemeToggle />);
  await user.click(screen.getByRole('button', { name: 'Dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

test('ignores invalid saved choices and removes its system listener on unmount', () => {
  localStorage.setItem('theme', 'invalid');
  media.matches = true;
  const { unmount } = render(<ThemeToggle />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  unmount();
  expect(media.removeEventListener).toHaveBeenCalledWith('change', onSystemChange);
});

test('initial HTML selects the theme before React runs', () => {
  const html = readFileSync('index.html', 'utf8');
  const bootstrap = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const themeColor = document.createElement('meta');
  themeColor.name = 'theme-color';
  document.head.append(themeColor);
  try {
    localStorage.setItem('theme', 'dark');
    new Function(bootstrap)();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(themeColor.content).toBe('#141c1e');
    localStorage.setItem('theme', 'invalid');
    new Function(bootstrap)();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage disabled'); });
    media.matches = true;
    new Function(bootstrap)();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  } finally {
    themeColor.remove();
  }
});
