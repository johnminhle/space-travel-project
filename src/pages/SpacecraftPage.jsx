import { useParams, Navigate } from "react-router-dom";
import SpaceTravelApi from "../services/SpaceTravelApi";
import { useState, useEffect, useContext } from "react";
import Loading from "../components/Loading";
import {SpacecraftContext} from "../context/Context";
import styles from "./SpacecraftPage.module.css";
function SpacecraftPage() {
    const { name } = useParams();
    const {spacecrafts, loading} = useContext(SpacecraftContext);
    const spacecraft = spacecrafts.find(s => s.name === name);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (loading) return;
        setNotFound(!spacecraft);
    }, [spacecrafts, loading, name]);


    if (loading) return <Loading/>
    if (notFound) return <Navigate to="/" replace />

    return (
        <div className={styles.spacecraftPage}>
            <img src={spacecraft.picutreUrl}/>
            <p>Name: {spacecraft.name}</p>
            <p>Capacity: {spacecraft.capacity}</p>
            <p>Description: {spacecraft.description}</p>
        </div>
    );
};

export default SpacecraftPage;