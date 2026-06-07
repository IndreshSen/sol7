"use client";

import { useState } from "react";
import "./PrepArena.css";

import BackBtn from "../BackBtn/BackBtn";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import SelectionCard from "../SelectionCard/SelectionCard";
import SubjectCard from "../SubjectCard/SubjectCard";
import TopicCard from "../TopicCard/TopicCard";
import CombatArenaModal from "../ChooseCombatArena/CombatArenaModal";

import {
    EXAMS,
    LANGS,
    SUBJECTS,
    TOPICS,
} from "../Data/Data";

import {
    EXAM_ICONS,
    SchoolIcon,
} from "../Icons/Icons";

export default function PrepArena() {
    const [screen, setScreen] = useState("s1");

    const [sel, setSel] = useState({
        exam: null,
        lang: null,
        subj: null,
    });

    const [animKey, setAnimKey] = useState(0);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTopic, setActiveTopic] = useState(null);

    function nav(to, payload) {
        if (to === "s1") {
            setSel({
                exam: null,
                lang: null,
                subj: null,
            });
        } else if (to === "s2" && payload) {
            setSel((s) => ({
                ...s,
                exam: payload,
                lang: null,
                subj: null,
            }));
        } else if (to === "s3" && payload) {
            setSel((s) => ({
                ...s,
                lang: payload,
                subj: null,
            }));
        } else if (to === "s4" && payload) {
            setSel((s) => ({
                ...s,
                subj: payload,
            }));
        }

        setScreen(to);
        setAnimKey((k) => k + 1);
    }

    const topics =
        sel.subj ? TOPICS[sel.subj.id] || [] : [];

    const accent =
        sel.subj?.color || "var(--accent)";

    return (
        <div className="pa-root">
            {/* HEADER */}
            <header className="pa-header">
                <div className="pa-logo-box">
                    <SchoolIcon />
                </div>

                <div className="pa-brand">
                    <span>SOL SAT</span>
                </div>

                {(sel.exam || sel.lang || sel.subj) && (
                    <>
                        <div className="pa-divider" />

                        <Breadcrumb
                            exam={sel.exam}
                            lang={sel.lang}
                            subj={sel.subj}
                            onNav={nav}
                        />
                    </>
                )}
            </header>

            {/* CONTENT */}
            <main
                className="pa-content"
                key={animKey}
            >
                {/* STEP 1 */}
                {screen === "s1" && (
                    <>
                        <div className="pa-page-heading">
                            <h1 className="pa-title">
                                Choose Your{" "}
                                <span className="pa-title-accent">
                                    Target Exam
                                </span>
                            </h1>

                            <p className="pa-sub">
                                Select the exam you are
                                preparing for
                            </p>
                        </div>

                        {EXAMS.map((ex, i) => (
                            <SelectionCard
                                key={ex.id}
                                {...ex}
                                icon={EXAM_ICONS[ex.id]}
                                stagger={i}
                                onClick={() =>
                                    nav("s2", ex)
                                }
                            />
                        ))}
                    </>
                )}

                {/* STEP 2 */}
                {screen === "s2" && (
                    <>
                        <BackBtn
                            onClick={() => nav("s1")}
                        />

                        <div className="pa-page-heading">
                            <h1 className="pa-title">
                                Select{" "}
                                <span className="pa-title-accent">
                                    Language Medium
                                </span>
                            </h1>

                            <p className="pa-sub">
                                Choose your preferred
                                language
                            </p>
                        </div>

                        {LANGS.map((lg, i) => (
                            <SelectionCard
                                key={lg.id}
                                {...lg}
                                iconText={lg.icon}
                                stagger={i}
                                onClick={() =>
                                    nav("s3", lg)
                                }
                            />
                        ))}
                    </>
                )}

                {/* STEP 3 */}
                {screen === "s3" && (
                    <>
                        <BackBtn
                            onClick={() => nav("s2")}
                        />

                        <div className="pa-page-heading">
                            <h1 className="pa-title">
                                Select{" "}
                                <span className="pa-title-accent">
                                    Subject
                                </span>
                            </h1>

                            <p className="pa-sub">
                                Which subject do you want
                                to master today?
                            </p>
                        </div>

                        <div className="pa-subj-grid">
                            {SUBJECTS.map((s, i) => (
                                <SubjectCard
                                    key={s.id}
                                    s={s}
                                    stagger={i}
                                    onClick={() =>
                                        nav("s4", s)
                                    }
                                />
                            ))}
                        </div>
                    </>
                )}

                {/* STEP 4 */}
                {screen === "s4" && (
                    <>
                        <BackBtn
                            onClick={() => nav("s3")}
                        />

                        <div className="pa-page-heading">
                            <h1 className="pa-title">
                                {sel.subj?.name}
                            </h1>

                            <p className="pa-sub">
                                Select a chapter or topic
                                to begin
                            </p>
                        </div>

                        {topics.map((topic, i) => (
                            <TopicCard
                                key={i}
                                topic={topic}
                                accentColor={accent}
                                stagger={i}
                                onPlay={() => {
                                    setActiveTopic(topic);
                                    setIsModalOpen(true);
                                }}
                            />
                        ))}
                    </>
                )}
            </main>

            <CombatArenaModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                subjectName={sel.subj?.name}
                topicName={activeTopic?.name}
            />
        </div>
    );
}