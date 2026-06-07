"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./BattleModes.module.css";

import {
  FaChevronLeft,
  FaChevronRight,
  FaCrosshairs,
  FaUsers,
  FaTrophy,
} from "react-icons/fa";

import { GiPodiumWinner } from "react-icons/gi";

export default function BattleModes() {
  const router = useRouter();

  const modes = [
    {
      title: "DIRECT COMBAT",
      desc: "Match instantly with online rivals.",
      route: "/solwar/direct-combat",
      icon: <FaCrosshairs />,
      status: "live",
    },
    {
      title: "PLAY WITH FRIEND",
      desc: "Create private room and challenge friends.",
      route: "/solwar/play-with-friend",
      icon: <FaUsers />,
      status: "live",
    },
    {
      title: "RANKED ARENA",
      desc: "Competitive ranked battles.",
      icon: <FaTrophy />,
      status: "soon",
    },
    {
      title: "TOURNAMENT",
      desc: "Scheduled championship events.",
      icon: <GiPodiumWinner />,
      status: "soon",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextMode = () => {
    setCurrent((prev) =>
      prev === modes.length - 1 ? 0 : prev + 1
    );
  };

  const prevMode = () => {
    setCurrent((prev) =>
      prev === 0 ? modes.length - 1 : prev - 1
    );
  };

  const selectedMode = modes[current];

  return (
    <section className={styles.battleModes}>
      <h2 className={styles.title}>
        CHOOSE BATTLE MODE
      </h2>

      <div className={styles.sliderBox}>

        <button
          className={styles.arrowBtn}
          onClick={prevMode}
        >
          <FaChevronLeft />
        </button>

        <div className={styles.modeCard}>
          <div className={styles.icon}>
            {selectedMode.icon}
          </div>

          <h3>{selectedMode.title}</h3>

          <p>{selectedMode.desc}</p>

          {selectedMode.status === "soon" && (
            <span className={styles.comingSoon}>
              COMING SOON
            </span>
          )}
        </div>

        <button
          className={styles.arrowBtn}
          onClick={nextMode}
        >
          <FaChevronRight />
        </button>

      </div>

      <div className={styles.dots}>
        {modes.map((_, index) => (
          <span
            key={index}
            className={
              index === current
                ? styles.activeDot
                : ""
            }
          />
        ))}
      </div>

      <button
        disabled={
          selectedMode.status === "soon"
        }
        className={styles.startBtn}
        onClick={() =>
          selectedMode.route &&
          router.push(selectedMode.route)
        }
      >
        START BATTLE
      </button>
    </section>
  );
}