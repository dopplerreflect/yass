import { calculateDistance, radialPointString, pointToString, type Line, midpoint } from "@dopplerreflect/geometry";
import { lineAngle } from "./lineAngle";
export function petalPathFromLine(line: Line, skipMCommand = false, line2: Line | null = null): string {
	const r = calculateDistance(...line) / 4;
	const a = lineAngle(line);
	let path =
		`A${r} ${r} 0 0 1 ${radialPointString(a - 45, r * Math.sqrt(2), { center: line[0] })}` +
		`A${r} ${r} 0 0 0 ${radialPointString(a - 45, r * Math.sqrt(2) * 2, { center: line[0] })}` +
		`A${r} ${r} 0 0 0 ${radialPointString(a - 135, r * Math.sqrt(2), { center: line[1] })}` +
		`A${r} ${r} 0 0 1 ${pointToString(line[1])}`;
	if (!skipMCommand) path = `M${pointToString(line[0])}` + path;

	if (line2) {
		const d = (calculateDistance(...line) - calculateDistance(...line2)) / 2;
		path += `L${pointToString(line2[1])}` +
			`A${r - d} ${r - d} 0 0 0 ${radialPointString(a - 135, (r - d) * Math.sqrt(2), { center: line2[1] })}` +
			`A${r + d} ${r + d} 0 0 1 ${radialPointString(a - 90, (r - d) * Math.sqrt(3), { center: midpoint(line) })}` +
			`A${r + d} ${r + d} 0 0 1 ${radialPointString(a - 45, (r - d) * Math.sqrt(2), { center: line2[0] })}` +
			`A${r - d} ${r - d} 0 0 0 ${pointToString(line2[0])}` + 'Z'
	}
	return path;
}
