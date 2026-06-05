import './Sat.modern.css';
import GoalSection from "@/components/Sol-satComp/GoalCard/GoalSection";
import QuickActions from "@/components/Sol-satComp/QuickActions/QuickActions";

export default function TargetExam() {
    return (<>

        <div className="dashboard-wrapper bg-space-blue">


            <main className="dashboard-main">

                {/* 1. पूरा गोल्स सेक्शन (टाइटल + ग्रिड + कार्ड्स) यहाँ लोड होगा */}
                <GoalSection />

                {/* 2. क्विक एक्शन्स सेक्शन */}
                <QuickActions />

            </main>
        </div>
    </>
    );
}