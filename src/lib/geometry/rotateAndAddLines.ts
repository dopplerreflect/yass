import { type Line } from "@dopplerreflect/geometry";
import { rotateLineAroundOrigin } from "./rotateLineAroundOrigin";
import type { ObjectTracker } from "$lib/object-tracker";
type PseudoLine = [number, number];

export function rotateAndAddLines(lines: (Line | PseudoLine)[], angles: number[], ot: ObjectTracker) {
	lines.forEach((input) => {
		let line: Line | null = null;
		if (typeof input[0] === 'object' && typeof input[1] === 'object') line = input as Line;
		else line = input.map((n) => ot.getIntersectionPoint(n as number)) as Line;
		return angles.forEach((angle) => ot.add(rotateLineAroundOrigin(line, angle - 0)));
	});
}
