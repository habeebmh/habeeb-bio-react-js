import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useInView from './useInView';

const Probe = () => <div ref={useInView()}>probe</div>;

describe('useInView', () => {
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

  it('marks the element seen the first time it intersects, then disconnects', () => {
    render(<Probe />);
    const node = screen.getByText('probe');
    const [observer] = observers;
    expect(observer.options).toEqual({ rootMargin: '0px 0px -15% 0px' });
    expect(observer.observe).toHaveBeenCalledWith(node);

    observer.callback([{ isIntersecting: false }]);
    expect(node).not.toHaveAttribute('data-seen');

    observer.callback([{ isIntersecting: true }]);
    expect(node).toHaveAttribute('data-seen', 'true');
    expect(observer.disconnect).toHaveBeenCalledTimes(1);
  });

  it('disconnects on unmount when the element was never seen', () => {
    const { unmount } = render(<Probe />);
    unmount();
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it('marks the element seen at once without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Probe />);
    expect(screen.getByText('probe')).toHaveAttribute('data-seen', 'true');
  });
});
