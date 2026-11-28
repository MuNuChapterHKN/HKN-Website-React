import styles from "@/styles/components/Activities/StudyGroup.module.css";
import RoundButton from "@/components/molecules/RoundButton";
// import Image from "next/image";

export default function StudyGroup({studyGroup, index}: {studyGroup: StudyGroupProps, index: number}) {

    return (
        <div className={styles.card}>
            <div className={styles.top}>
                <h2 className={styles.name}>{studyGroup.name}</h2>
            </div>
            <div className={styles["card-body"]}>

                <div className={styles.center}>
                    <text className={styles.description}>{studyGroup.description}</text>
                </div>
                <div className={styles.right}>
                    <div className={styles.location}>
                        <img className={styles.iconLocation} src="/Activities/StudyGroups/clock.png" alt="Calendar"/>
                        <text className={styles.textLocation}>{studyGroup.date}</text>
                    </div>
                    {studyGroup.location && (
                        <div className={styles.location}>
                            <img className={styles.iconLocation} src="/Activities/StudyGroups/pin.png" alt="Calendar"/>
                            <text className={styles.textLocation}>{studyGroup.location}</text>
                        </div>
                    )}
                    <RoundButton className={`darkButton ${styles.buttonTelegram}`} onClick={() => window.open(studyGroup.link)}>TELEGRAM</RoundButton>
                </div>
            </div>
        </div>
    )
}

export interface StudyGroupProps {
    name: string;
    tutor: string;
    description: string;
    imageSrc: string;
    link: string;
    date: string;
    location: string;
}
