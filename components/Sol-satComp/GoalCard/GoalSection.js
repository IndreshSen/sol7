"use client";

import './Goal.modern.css'; // आपकी CSS फाइल का इम्पोर्ट

export default function GoalCard() {
    // NEET और JEE का पूरा डेटा और SVGs अब इसी कॉम्पोनेंट के अंदर फिक्स है
    const examData = [
        {
            title: "NEET PREPARATION",
            subtitle: "Medical Entrance Exam",
            themeClass: "neet-card",
            textColor: "text-pink",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="card-svg-icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2ZM10 3v2h4V3h-4Z" />
                </svg>
            )
        },
        {
            title: "JEE PREPARATION",
            subtitle: "Engineering Entrance Exam",
            themeClass: "jee-card",
            textColor: "text-blue",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="card-svg-icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
            )
        }
    ];

    return (
        <>
            {examData.map((exam, index) => {
                // themeClass के आधार पर सही आइकॉन बैकग्राउंड सेट करना
                const iconBoxClass = exam.themeClass?.includes('neet-card') ? 'neet-icon' : 'jee-icon';

                return (
                    <div key={index} className={`exam-card ${exam.themeClass} cursor-pointer`}>
                        <div className="card-content-left">
                            <div className={`icon-box ${iconBoxClass}`}>
                                {exam.icon}
                            </div>
                            <div className="card-text-block">
                                <h3 className={`exam-title ${exam.textColor}`}>{exam.title}</h3>
                                <p className="exam-subtext">{exam.subtitle}</p>
                            </div>
                        </div>
                        <span className={`arrow-indicator ${exam.textColor}`}>➔</span>
                    </div>
                );
            })}
        </>
    );
}