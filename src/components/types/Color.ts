// Color object sub-part defined in jsonAnnotations of paintings
type Color = {
    red: number;
    blue: number;
    green: number;
}

// DominantColor object sub-part defined in jsonAnnotations of paintings
type DominantColor = {
    web: string;
    shapeName: string | null;
    color: Color;
}

// SafeSearchAnnotation object sub-part defined in jsonAnnotations of paintings
type SafeSearchAnnotation = {
    racy: number;
    violence: number;
}

// Complete color object for data paintings as defined by their JSON (jsonAnnotations). 
type JSONAnnotations = {
    dominantColors: DominantColor[];
    safeSearchAnnotation: SafeSearchAnnotation;
}

export type { Color, DominantColor, SafeSearchAnnotation, JSONAnnotations }