import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import SpacecraftCard from "../components/SpacecraftCard";
import { useContext } from "react";
import { SpacecraftContext } from "../context/Context";
import styles from "./SpacecraftsPage.module.css";
function SpacecraftsPage() {
    const {spacecrafts, loading} = useContext(SpacecraftContext);

    if (loading) {
        return <Loading/>
    }

    return (
        <>
            <h1>Spacecrafts</h1>
            <Link to="construction" id={styles.constructionButton}>
                Build Spacecraft
            </Link>
            <div id={styles.spacecrafts}>
                {spacecrafts.map(s => {
                    return (
                        <SpacecraftCard key={s.id} spacecraft={s}/>
                    )
                })}
            </div>
        </>
    );
};

export default SpacecraftsPage;