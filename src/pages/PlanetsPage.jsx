import { useEffect, useState, useContext } from "react";
import SpaceTravelApi from "../services/SpaceTravelApi";
import { SpacecraftContext } from "../context/Context";
import Loading from "../components/Loading";
import styles from "./PlanetsPage.module.css";
import PlanetCard from "../components/PlanetCard";

function PlanetsPage() {
    const [planets, setPlanets] = useState([]);
    const [selectedPlanet, setSelectedPlanet] = useState("");
    const [selectedSpacecraft, setSelectedSpacecraft] = useState("");
    const {spacecrafts, setSpacecrafts, loading, setLoading} = useContext(SpacecraftContext);
    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const planet = await SpaceTravelApi.getPlanets();
                setPlanets(planet.data);
            } catch (err) {
                console.error("Error fetching planets", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    async function handleClickPlanet(name, id) {
        console.log(name)
        setSelectedPlanet(name);

        if (selectedSpacecraft.length > 0) {
            const craft = spacecrafts.find(s => s.name === selectedSpacecraft);
            if (craft.id !== id) {
                SpaceTravelApi.sendSpacecraftToPlanet({spacecraftId: craft.id, targetPlanetId: id});
                const res = await SpaceTravelApi.getSpacecrafts();
                setSpacecrafts(res.data);
                setSelectedPlanet("");
                setSelectedSpacecraft("");
            }
        }
    }

    async function handleClickSpacecraft(name, location, id) {
        console.log(name);
        setSelectedSpacecraft(name);
        if (selectedPlanet.length > 0) {
            const planet = planets.find(p => p.name === selectedPlanet);
            if (planet.id !== location) {
                SpaceTravelApi.sendSpacecraftToPlanet({spacecraftId: id, targetPlanetId: planet.id})
                const res = await SpaceTravelApi.getSpacecrafts();
                setSpacecrafts(res.data);
                setSelectedPlanet("");
                setSelectedSpacecraft("");
            }
        }
    }

    if (loading) {
        return <Loading/>
    }

    return (
        <>
            <h1>Planets Page</h1>
            {planets.map(p => {
                return <PlanetCard
                    key={p.id}
                    planet={p}
                    planets={planets}
                    selectedPlanet={selectedPlanet}
                    selectedSpacecraft={selectedSpacecraft}
                    onClickPlanet={handleClickPlanet}
                    onClickSpacecraft={handleClickSpacecraft}
                            />
            })}
        </>
    );
};

export default PlanetsPage;