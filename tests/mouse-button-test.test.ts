import { describe, expect, it } from 'vitest';
import { buttonFor, CHECKS, holdTime, progress, wheelDirection } from '../src/tools/mouse-button-test/logic';

describe('buttonFor', () => {
  it('maps MouseEvent.button codes as MDN describes', () => {
    expect(buttonFor(0)).toBe('left');
    expect(buttonFor(1)).toBe('middle');
    expect(buttonFor(2)).toBe('right');
    expect(buttonFor(3)).toBe('back');
    expect(buttonFor(4)).toBe('forward');
    expect(buttonFor(7)).toBeNull();
  });
});

describe('wheelDirection', () => {
  it('treats negative deltaY as scrolling up', () => {
    expect(wheelDirection(-100)).toBe('wheel-up');
    expect(wheelDirection(53)).toBe('wheel-down');
    expect(wheelDirection(0)).toBeNull();
  });
});

describe('progress', () => {
  it('counts the seven checks and lists what is missing', () => {
    expect(CHECKS).toHaveLength(7);
    const p = progress({ left: 3, right: 1, 'wheel-up': 2 });
    expect(p.done).toBe(3);
    expect(p.total).toBe(7);
    expect(p.missing).toEqual(['middle', 'back', 'forward', 'wheel-down']);
    expect(progress({}).done).toBe(0);
  });
});

describe('holdTime', () => {
  it('returns the time between press and release', () => {
    expect(holdTime(1000, 1085)).toBe(85);
    expect(holdTime(undefined, 1085)).toBeNull();
    expect(holdTime(2000, 1000)).toBeNull();
  });
});
