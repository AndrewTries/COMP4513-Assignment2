type Color = {
    red: number;
    blue: number;
    green: number;
}

type DominantColor = {
    web: string;
    shapeName: string | null;
    color: Color;
}

type SafeSearchAnnotation = {
    racy: number;
    violence: number;
}

type JSONAnnotations = {
    dominantColors: DominantColor[];
    safeSearchAnnotation: SafeSearchAnnotation;
}

export type { Color, DominantColor, SafeSearchAnnotation, JSONAnnotations }