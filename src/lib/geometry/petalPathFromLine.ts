import { calculateDistance, radialPointString, pointToString, type Line } from "@dopplerreflect/geometry";
import { lineAngle } from "./lineAngle";
export function petalPathFromLine(line: Line, skipMCommand = false): string {
	const r = calculateDistance(...line) / 4;
	const a = lineAngle(line);
	let path =
		`A${r} ${r} 0 0 1 ${radialPointString(a - 45, r * Math.sqrt(2), { center: line[0] })}` +
		`A${r} ${r} 0 0 0 ${radialPointString(a - 45, r * Math.sqrt(2) * 2, { center: line[0] })}` +
		`A${r} ${r} 0 0 0 ${radialPointString(a - 135, r * Math.sqrt(2), { center: line[1] })}` +
		`A${r} ${r} 0 0 1 ${pointToString(line[1])}`;
	if (!skipMCommand) path = `M${pointToString(line[0])}` + path;
	return path;
}
