import {
	type Point,
	type Line,
	type Circle,
	lineIntersection,
	lineCircleIntersection,
	findCircleIntersections,
} from '@dopplerreflect/geometry';

type IntersectionType = ['circle', 'circle'] | ['circle', 'line'] | ['line', 'line'];

type Intersection = {
	id: number;
	point: Point;
	of: IntersectionType[]
}

export class ObjectTracker {
	_lines = new Set<Line>();
	_circles = new Set<Circle>();
	_intersections = new Map<string, Intersection>();
	_intersectionsMap = new Map<number, string>();
	_filterIntersections: IntersectionType | null = null;

	add(object: Line): void;
	add(object: Circle): void;

	add(object: Point | Line | Circle): void {
		if (Array.isArray(object) && object.length === 2) {
			// console.log('adding line', object);
			[...this._lines]
				.map((l) => lineIntersection(object, l))
				.filter((e) => e !== null)
				.forEach((i) => this.addIntersection(i, ['line', 'line']));
			[...this._circles]
				.map((c) => lineCircleIntersection(object, c))
				.filter((a) => a.length > 0)
				.flat()
				.forEach((e) => this.addIntersection(e, ['circle', 'line']));
			this._lines.add(object);
			return;
		}

		if (!Array.isArray(object) && 'r' in object) {
			// console.log('adding circle', object);
			[...this._lines]
				.map((l) => lineCircleIntersection(l, object))
				.filter((a) => a.length > 0)
				.flat()
				.forEach((e) => this.addIntersection(e, ['circle', 'line']));
			findCircleIntersections([object, ...this._circles]).forEach((c) => this.addIntersection(c, ['circle', 'circle']));
			this._circles.add(object);
			return;
		}
		// console.log("what's this?", object);
	}

	line(a: number, b: number): Line {
		const line = [this.getIntersectionPoint(a)!, this.getIntersectionPoint(b)!] as Line;
		this.add(line)
		return line;
	}

	addIntersection(object: Point, type: IntersectionType): void {
		const existingPoints = Object.values([...this._intersections].map(([_, v]) => v.point))
		const likelyIdenticalPoint = this.findNearbyPoint(object, existingPoints, 1)
		if (likelyIdenticalPoint) {
			const key = JSON.stringify(likelyIdenticalPoint)
			const { id, point, of } = this._intersections.get(key)!
			this._intersections.set(key, { id, point, of: [...of, type] })
		}
		else {
			const id = this._intersections.size;
			this._intersectionsMap.set(id, JSON.stringify(object))
			this._intersections.set(JSON.stringify(object), { id, point: object, of: [type] });
			// console.log('adding point:', object);
		}
	}

	set filter(value: IntersectionType | null) {
		this._filterIntersections = value;
	}
	getIntersection(id: number): Intersection | null {
		const intersection = this._intersections.get(this._intersectionsMap.get(id)!)
		return intersection || null
	}
	getIntersectionPoint(id: number): Point | null {
		const intersection = this._intersections.get(this._intersectionsMap.get(id)!)
		return intersection && intersection.point || null
	}

	get lines(): Line[] {
		return [...this._lines].map((v) => v);
	}

	get circles(): Circle[] {
		return [...this._circles].map((v) => v);
	}

	get intersections(): Record<string, Point> {
		const filterStr = this._filterIntersections?.join(",")
		return Object.fromEntries([...this._intersections].entries()
			.filter((e) => {
				if (!filterStr) return true;

				const matchFound = e[1][1].of.some((subArray) =>
					subArray.join(",") === filterStr
				);

				return matchFound;
			})
			.map(([i, [k, v]]) => [v.id, v.point]))
	}

	get intesectionMap(): Record<string, Intersection> {
		return Object.fromEntries([...this._intersections].entries().map(([i, [k, v]]) => [k, v]))
	}

	private findNearbyPoint(target: Point, existingIntersections: Point[], distance: number): Point | null {
		const maxDistSq = distance * distance;

		for (let i = 0; i < existingIntersections.length; i++) {
			const dx = existingIntersections[i].x - target.x;
			const dy = existingIntersections[i].y - target.y;
			const distSq = dx * dx + dy * dy;

			if (distSq <= maxDistSq) {
				return existingIntersections[i];
			}
		}
		return null;
	}
}
