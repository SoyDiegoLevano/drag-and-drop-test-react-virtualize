export interface AuthorColors {
    soft: string;
    hard: string;
}

export interface Author {
    id: string;
    name: string;
    url: string;
    avatarUrl: string;
    colors: AuthorColors;
}

export interface Quote {
    id: string;
    content: string;
    author: Author;
}

export interface QuoteMap {
    [key: string]: Quote[];
}

export interface BoardState {
    itemCount: number;
    quoteMap: QuoteMap;
    columnKeys: string[];
}

export type BoardAction =
    | { type: "CHANGE_COUNT"; payload: number }
    | { type: "REORDER"; payload: QuoteMap };

export interface Colors {
    N30: string;
    N0: string;
    N70: string;
    N200: string;
    N400A: string;
    N900: string;
    B200: string;
    R50: string;
    T50: string;
    Y50: string;
    G50: string;
    G100: string;
    G200: string;
    B50: string;
    P50: string;
    P100: string;
}