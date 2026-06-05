"use client";
import './ReelPage.css';
import { useState } from "react";
import {
    Heart,
    MessageCircle,
    Bookmark,
    Share2,
    Play,
} from "lucide-react";

const quizData = [
    {
        id: 1,
        question:
            "A capacitor with capacitance C is charged to potential V. Energy stored?",
        image:
            "https://images.unsplash.com/photo-1518770660439-4636190af475",
        options: ["½ CV²", "CV²", "2CV²", "Q/V"],
        answer: "½ CV²",
    },
    {
        id: 2,
        question: "What is Newton’s Second Law?",
        image:
            "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
        options: ["F = ma", "E = mc²", "V = IR", "P = IV"],
        answer: "F = ma",
    },
    {
        id: 3,
        question: "SI unit of resistance?",
        image:
            "https://images.unsplash.com/photo-1581092921461-eab62e97a780",
        options: ["Volt", "Ampere", "Ohm", "Tesla"],
        answer: "Ohm",
    },
];

export default function ReelQuizPage() {
    const [selected, setSelected] = useState({});
    const [likes, setLikes] = useState({});

    return (
        <div className="dashboard">
            <main className="main-content reel-main-content">
                <div className="reel-page">
                    {quizData.map((quiz) => (
                        <div className="reel-container" key={quiz.id}>

                            {/* BACKGROUND */}
                            <img
                                src={quiz.image}
                                alt=""
                                className="reel-bg"
                            />

                            {/* OVERLAY */}
                            <div className="overlay"></div>

                            {/* RIGHT ICONS */}
                            <div className="side-icons">

                                <div className="icon-box">
                                    <button className="icon-btn">
                                        <Heart />
                                    </button>
                                    <span className="icon-count">24k</span>
                                </div>

                                <div className="icon-box">
                                    <button className="icon-btn">
                                        <MessageCircle />
                                    </button>
                                    <span className="icon-count">1.2k</span>
                                </div>

                                <div className="icon-box">
                                    <button className="icon-btn">
                                        <Bookmark />
                                    </button>
                                </div>

                                <div className="icon-box">
                                    <button className="icon-btn">
                                        <Share2 />
                                    </button>
                                </div>

                            </div>

                            {/* QUIZ CONTENT */}
                            <div className="quiz-content">

                                <div className="profile-row">
                                    <img
                                        src="https://i.pravatar.cc/100"
                                        alt=""
                                        className="profile-img"
                                    />

                                    <span className="username">
                                        physics.world
                                    </span>

                                    <button className="follow-btn">
                                        Follow
                                    </button>
                                </div>

                                <h1 className="question">
                                    {quiz.question}
                                </h1>

                                {/* OPTIONS */}
                                <div className="options">
                                    {quiz.options.map((option, i) => (
                                        <button className="option" key={i}>

                                            <div className="option-letter">
                                                {String.fromCharCode(65 + i)}
                                            </div>

                                            <span>{option}</span>

                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* MUSIC */}
                            <div className="music-bar">
                                🎵 Physics Quiz • Learn With Reels
                            </div>

                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}