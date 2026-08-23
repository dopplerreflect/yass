type Loader = () => Promise<{ default: any }>;

export type Drawing = {
	name: string;
	description?: string;
	tags?: string[];
	archived?: boolean;
}

export type SerializedSvg = {
	name: string;
	body: string;
};

export type GoldenHexCirclePatternTheme = {
	circleStrokeWidth: number;
	hexStrokeWidth: number;
	circle: string | [string, string, string, string];
	hex: string;
	g0: string;
	g1: string;
	g2: string;
	lighting: string;
	diffuseConstant: number;
};
