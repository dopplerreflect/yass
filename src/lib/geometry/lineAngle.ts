import type { Line } from "@dopplerreflect/geometry";
export function lineAngle(line: Line): number {
	return Math.atan2(line[1].y - line[0].y, line[1].x - line[0].x) * (180 / Math.PI);
}
