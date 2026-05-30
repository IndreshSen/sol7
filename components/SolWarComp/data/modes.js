import {
    Shield,
    Users,
    Swords,
    Flame,
} from "lucide-react";

export const modes = [
    {
        title: "Solo 1v1",
        icon: <Users size={26} />,
        desc: "Fast head-to-head battle",
    },
    {
        title: "Duo 2v2",
        icon: <Shield size={26} />,
        desc: "Team up with a friend",
    },
    {
        title: "Squad 4v4",
        icon: <Swords size={26} />,
        desc: "Group challenge",
    },
    {
        title: "Mega 8v8",
        icon: <Flame size={26} />,
        desc: "Large room battle",
    },
];