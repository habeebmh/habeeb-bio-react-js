import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Story from '../components/Story';

const states = () => screen.getAllByRole('listitem').map(row => row.getAttribute('data-active'));
const digits = () => [...document.querySelectorAll('[data-year] [style]')].map(digit => digit.style.getPropertyValue('--d')).join('');

describe('useActiveRow', () => {
  let observers;

  beforeEach(() => {
    observers = [];
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback, options) {
        this.callback = callback;
        this.options = options;
        this.observe = vi.fn();
        this.disconnect = vi.fn();
        observers.push(this);
      }
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('leaves every row fully lit until one is reached', () => {
    render(<Story />);
    expect(observers[0].options).toEqual({ rootMargin: '-50% 0px -50% 0px' });
    expect(states()).toEqual(Array(7).fill(null));
    expect(digits()).toBe('2019');
  });

  it('lights the row being read and rolls the year to it, in both directions', () => {
    render(<Story />);
    const rows = screen.getAllByRole('listitem');
    for (const [index, year] of [[5, '2024'], [1, '2020']]) {
      act(() => observers[0].callback([{ isIntersecting: true, target: rows[index] }]));
      expect(states()).toEqual(rows.map((_, row) => String(row === index)));
      expect(digits()).toBe(year);
    }
  });

  it('lights the row entering as another leaves, whatever the entry order', () => {
    render(<Story />);
    const rows = screen.getAllByRole('listitem');
    const swap = [{ isIntersecting: false, target: rows[1] }, { isIntersecting: true, target: rows[0] }];
    for (const entries of [swap, swap.toReversed()]) {
      act(() => observers[0].callback([{ isIntersecting: true, target: rows[0] }]));
      act(() => observers[0].callback([{ isIntersecting: true, target: rows[1] }]));
      act(() => observers[0].callback(entries));
      expect(states()).toEqual(rows.map((_, row) => String(row === 0)));
    }
  });

  it('keeps the last row when none is in the middle', () => {
    render(<Story />);
    const rows = screen.getAllByRole('listitem');
    act(() => observers[0].callback([{ isIntersecting: true, target: rows[6] }]));
    act(() => observers[0].callback([{ isIntersecting: false, target: rows[6] }]));
    expect(digits()).toBe('2026');
  });

  it('hides the giant year from screen readers and disconnects on unmount', () => {
    const { unmount } = render(<Story />);
    expect(document.querySelector('[data-year]')).toHaveAttribute('aria-hidden', 'true');
    unmount();
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  const stubScreen = (matches) => {
    const query = { matches, addEventListener: vi.fn(), removeEventListener: vi.fn() };
    vi.stubGlobal('matchMedia', vi.fn(() => query));
    return query;
  };

  it('reads a quarter of the way down below 1024px', () => {
    stubScreen(false);
    render(<Story />);
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1024px)');
    expect(observers[0].options).toEqual({ rootMargin: '-25% 0px -75% 0px' });
  });

  it('rebuilds the observer once when the screen crosses 1024px, and cleans up both', () => {
    const query = stubScreen(false);
    const { unmount } = render(<Story />);
    const [event, change] = query.addEventListener.mock.calls[0];
    expect(event).toBe('change');
    query.matches = true;
    act(() => change());
    expect(observers).toHaveLength(2);
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
    expect(observers[1].options).toEqual({ rootMargin: '-50% 0px -50% 0px' });
    expect(observers[1].observe).toHaveBeenCalledTimes(7);
    unmount();
    expect(observers[1].disconnect).toHaveBeenCalledTimes(1);
    expect(query.removeEventListener).toHaveBeenCalledWith('change', change);
  });

  it('shows a complete list without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Story />);
    expect(states()).toEqual(Array(7).fill(null));
  });
});
