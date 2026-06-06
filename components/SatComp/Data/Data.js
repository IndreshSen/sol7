export const EXAMS = [
    {
        id: "neet",
        label: "NEET",
        full: "NEET Preparation",
        sub: "Medical Entrance Exam",
        color: "#c084fc",
        glow: "rgba(192,132,252,0.22)",
        border: "rgba(192,132,252,0.35)",
    },
    {
        id: "jee",
        label: "JEE",
        full: "JEE Preparation",
        sub: "Engineering Entrance Exam",
        color: "#3A86FF",
        glow: "rgba(58,134,255,0.22)",
        border: "rgba(58,134,255,0.40)",
    },
    {
        id: "sat",
        label: "SAT",
        full: "SAT Preparation",
        sub: "Scholastic Assessment Test",
        color: "#10B981",
        glow: "rgba(16,185,129,0.22)",
        border: "rgba(16,185,129,0.40)",
    },
    {
        id: "cuet",
        label: "CUET",
        full: "CUET Preparation",
        sub: "Common University Entrance Test",
        color: "#F59E0B",
        glow: "rgba(245,158,11,0.22)",
        border: "rgba(245,158,11,0.40)",
    },
    {
        id: "ssc",
        label: "SSC",
        full: "SSC Preparation",
        sub: "Staff Selection Commission",
        color: "#EF4444",
        glow: "rgba(239,68,68,0.22)",
        border: "rgba(239,68,68,0.40)",
    },
    {
        id: "upsc",
        label: "UPSC",
        full: "UPSC Preparation",
        sub: "Civil Services Examination",
        color: "#8B5CF6",
        glow: "rgba(139,92,246,0.22)",
        border: "rgba(139,92,246,0.40)",
    },
    {
        id: "cat",
        label: "CAT",
        full: "CAT Preparation",
        sub: "Management Entrance Exam",
        color: "#06B6D4",
        glow: "rgba(6,182,212,0.22)",
        border: "rgba(6,182,212,0.40)",
    },
    {
        id: "gate",
        label: "GATE",
        full: "GATE Preparation",
        sub: "Graduate Aptitude Test",
        color: "#84CC16",
        glow: "rgba(132,204,22,0.22)",
        border: "rgba(132,204,22,0.40)",
    },
];

export const LANGS = [
    {
        id: "en",
        label: "English Medium",
        sub: "Attempt questions in English",
        icon: "EN",
        color: "#10B981",
        border: "rgba(16,185,129,0.40)",
        glow: "rgba(16,185,129,0.14)",
    },
    {
        id: "hi",
        label: "Hindi Medium",
        sub: "हिन्दी में प्रश्न हल करें",
        icon: "अ",
        color: "#FFD166",
        border: "rgba(255,209,102,0.45)",
        glow: "rgba(255,209,102,0.12)",
    },
];

export const SUBJECTS = [
    {
        id: "pc",
        name: "Physical Chemistry",
        ch: 6,
        color: "#FFD166",
        border: "rgba(255,209,102,0.35)",
        bg: "rgba(255,209,102,0.07)",
        icon: "⚗️",
    },
    {
        id: "oc",
        name: "Organic Chemistry",
        ch: 4,
        color: "#10B981",
        border: "rgba(16,185,129,0.35)",
        bg: "rgba(16,185,129,0.07)",
        icon: "🔥",
    },
    {
        id: "ic",
        name: "Inorganic Chemistry",
        ch: 3,
        color: "#2dd4bf",
        border: "rgba(45,212,191,0.35)",
        bg: "rgba(45,212,191,0.07)",
        icon: "🧪",
    },
    {
        id: "ph",
        name: "Physics",
        ch: 14,
        color: "#a78bfa",
        border: "rgba(167,139,250,0.35)",
        bg: "rgba(167,139,250,0.07)",
        icon: "⚛️",
    },
    {
        id: "bo",
        name: "Botany",
        ch: 10,
        color: "#4ade80",
        border: "rgba(74,222,128,0.35)",
        bg: "rgba(74,222,128,0.07)",
        icon: "🌿",
    },
    {
        id: "zo",
        name: "12th – Zoology",
        ch: 6,
        color: "#60a5fa",
        border: "rgba(96,165,250,0.35)",
        bg: "rgba(96,165,250,0.07)",
        icon: "🦠",
    },
];

export const TOPICS = {
    pc: [
        {
            name: "Thermodynamics",
            cls: "Class 11th",
            t: 3,
        },
        {
            name: "Chemical Equilibrium",
            cls: "Class 11th",
            t: 3,
        },
        {
            name: "Atomic Structure",
            cls: "Class 11th",
            t: 3,
        },
    ],

    oc: [
        {
            name: "Hydrocarbons",
            cls: "Class 11th",
            t: 4,
        },
        {
            name: "Organic Basics",
            cls: "Class 11th",
            t: 3,
        },
    ],

    ic: [
        {
            name: "Periodic Table",
            cls: "Class 11th",
            t: 3,
        },
        {
            name: "Chemical Bonding",
            cls: "Class 11th",
            t: 2,
        },
    ],

    ph: [
        {
            name: "Laws of Motion",
            cls: "Class 11th",
            t: 4,
        },
        {
            name: "Work, Energy & Power",
            cls: "Class 11th",
            t: 3,
        },
    ],

    bo: [
        {
            name: "Cell Biology",
            cls: "Class 11th",
            t: 4,
        },
        {
            name: "Plant Physiology",
            cls: "Class 11th",
            t: 3,
        },
    ],

    zo: [
        {
            name: "Animal Kingdom",
            cls: "Class 11th",
            t: 3,
        },
        {
            name: "Human Physiology",
            cls: "Class 11th",
            t: 4,
        },
    ],
};