import QuestionCard from "@/components/QuestionComp/QuestionCard/QuestionCard";
import styles from "./QuestionPage.module.css";

export default function Page() {
    return (
        <main className={styles.pageLayout}>
            <QuestionCard />
        </main>
    );
}