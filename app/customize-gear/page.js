import CustomizeGear from "@/components/customize-gearComp/CustomizeGear";
import styles from "./CustomizeGear.module.css";

export default function Page() {
    return (
        <div className={styles.pageWrapper}>
            <CustomizeGear />
        </div>
    );
}