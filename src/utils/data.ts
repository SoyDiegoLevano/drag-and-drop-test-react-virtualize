import { colors } from "./constants";
import type { Author, Quote, QuoteMap } from "./types";

// Importar imágenes reales desde assets
// import finnImg from "../assets/finn-min.png";
// import bmoImg from "../assets/bmo-min.png";
// import princessImg from "../assets/princess-min.png";
// import jakeImg from "../assets/jake-min.png";

// Placeholders - reemplaza con las rutas reales de las imágenes
const finnImg = "https://via.placeholder.com/40/0088FF/FFFFFF?text=F";
const bmoImg = "https://via.placeholder.com/40/00AA00/FFFFFF?text=B";
const princessImg = "https://via.placeholder.com/40/FF00AA/FFFFFF?text=P";
const jakeImg = "https://via.placeholder.com/40/FFAA00/FFFFFF?text=J";

const jake: Author = {
    id: "1",
    name: "Jake",
    url: "http://adventuretime.wikia.com/wiki/Jake",
    avatarUrl: jakeImg,
    colors: {
        soft: colors.Y50,
        hard: colors.N400A
    }
};

const BMO: Author = {
    id: "2",
    name: "BMO",
    url: "http://adventuretime.wikia.com/wiki/BMO",
    avatarUrl: bmoImg,
    colors: {
        soft: colors.G50,
        hard: colors.N400A
    }
};

const finn: Author = {
    id: "3",
    name: "Finn",
    url: "http://adventuretime.wikia.com/wiki/Finn",
    avatarUrl: finnImg,
    colors: {
        soft: colors.B50,
        hard: colors.N400A
    }
};

const princess: Author = {
    id: "4",
    name: "Princess bubblegum",
    url: "http://adventuretime.wikia.com/wiki/Princess_Bubblegum",
    avatarUrl: princessImg,
    colors: {
        soft: colors.P50,
        hard: colors.N400A
    }
};

export const authors: Author[] = [jake, BMO, finn, princess];

export const quotes: Quote[] = [
    {
        id: "1",
        content: "Sometimes life is scary and dark",
        author: BMO
    },
    {
        id: "2",
        content: "Sucking at something is the first step towards being sorta good at something.",
        author: jake
    },
    {
        id: "3",
        content: "You got to focus on what's real, man",
        author: jake
    },
    {
        id: "4",
        content: "Is that where creativity comes from? From sad biz?",
        author: finn
    },
    {
        id: "5",
        content: "Homies help homies. Always",
        author: finn
    },
    {
        id: "6",
        content: "Responsibility demands sacrifice",
        author: princess
    },
    {
        id: "7",
        content: "That's it! The answer was so simple, I was too smart to see it!",
        author: princess
    },
    {
        id: "8",
        content: "People make mistakes. It's all a part of growing up and you never really stop growing",
        author: finn
    },
    {
        id: "9",
        content: "Don't you always call sweatpants 'give up on life pants,' Jake?",
        author: finn
    },
    {
        id: "10",
        content: "I should not have drunk that much tea!",
        author: princess
    },
    {
        id: "11",
        content: "Please! I need the real you!",
        author: princess
    },
    {
        id: "12",
        content: "Haven't slept for a solid 83 hours, but, yeah, I'm good.",
        author: princess
    }
];

// Counter for generating unique IDs
let idCount = quotes.length + 1;

export const getQuotes = (count: number): Quote[] =>
    Array.from({ length: count }, () => {
        const random = quotes[Math.floor(Math.random() * quotes.length)];

        const custom: Quote = {
            ...random,
            id: `G${idCount++}`
        };

        return custom;
    });

export const generateQuoteMap = (quoteCount: number): QuoteMap =>
    authors.reduce(
        (previous, author) => ({
            ...previous,
            [author.name]: getQuotes(Math.floor(quoteCount / authors.length))
        }),
        {}
    );