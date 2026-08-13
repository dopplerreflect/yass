import { pointToString, type Point } from "@dopplerreflect/geometry";
import { ObjectTracker } from "$lib/object-tracker";
type PathSegments = (string | number)[];
export function segmentsToPath(segments: PathSegments, ot: ObjectTracker) {
	return segments
		.map((s) => (typeof s === 'string' ? s : pointToString(ot.getIntersectionPoint(s) as Point)))
		.join(' ');
}

export function segmentsToPolygon(segments: number[], ot: ObjectTracker) {
	return segments.map((s) => pointToString(ot.getIntersectionPoint(s) as Point)).join(' ')
}
