import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ScrollReveal from './ScrollReveal';

test('preserves continuous text, links, and their accessible names while staggering words', () => {
  const { container } = render(<p><ScrollReveal>Build software with <a href="https://example.com" target="_blank" rel="noopener noreferrer">real people</a>.</ScrollReveal></p>);
  expect(container.textContent).toBe('Build software with real people.');
  const link = screen.getByRole('link', { name: 'real people' });
  expect(link).toHaveAttribute('href', 'https://example.com');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  expect(link).not.toHaveAttribute('aria-hidden');
  const words = container.querySelectorAll('[style]');
  expect(words.length).toBeGreaterThan(4);
  expect(parseFloat(words[words.length - 1].style.getPropertyValue('--start'))).toBeGreaterThan(parseFloat(words[0].style.getPropertyValue('--start')));
});

test('accepts empty content without invalid animation values', () => {
  const { container } = render(<ScrollReveal>{null}</ScrollReveal>);
  expect(container.textContent).toBe('');
  expect(container.innerHTML).not.toContain('NaN');
});
