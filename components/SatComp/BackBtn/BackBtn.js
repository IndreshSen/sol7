"use client";

import "./BackBtn.css";
import { ArrowLeft } from "../Icons/Icons";

export default function BackBtn({ onClick }) {
  return (
    <button
      className="pa-back"
      onClick={onClick}
    >
      <ArrowLeft />
      <span>Back</span>
    </button>
  );
}