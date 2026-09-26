
import type { Point, Line } from '@dopplerreflect/geometry'
type Placement = -1 | 0 | 1;

/**
 * Shortens a line by either:
 * - a fraction of its length when `shortenBy < 1`
 * - an absolute distance when `shortenBy >= 1`
 *
 * placement:
 * - -1: preserve the first point
 * -  0: preserve the line's center
 * -  1: preserve the last point
 */
export function shortenLine(
  line: Line,
  shortenBy: number,
  placement: Placement = 0,
): Line {
  const [a, b] = line;

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);

  // A zero-length line cannot be shortened meaningfully.
  if (length === 0) {
    return [{ ...a }, { ...b }];
  }

  // Values below 1 are interpreted as the fraction to remove.
  const amount = shortenBy < 1
    ? length * shortenBy
    : shortenBy;

  // Do not invert the line when shortening by its full length or more.
  const finalLength = Math.max(0, length - amount);
  const ux = dx / length;
  const uy = dy / length;

  switch (placement) {
    case -1:
      return [
        { ...a },
        {
          x: a.x + ux * finalLength,
          y: a.y + uy * finalLength,
        },
      ];

    case 1:
      return [
        {
          x: b.x - ux * finalLength,
          y: b.y - uy * finalLength,
        },
        { ...b },
      ];

    case 0:
    default: {
      const center = {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
      };
      const halfLength = finalLength / 2;

      return [
        {
          x: center.x - ux * halfLength,
          y: center.y - uy * halfLength,
        },
        {
          x: center.x + ux * halfLength,
          y: center.y + uy * halfLength,
        },
      ];
    }
  }
}
