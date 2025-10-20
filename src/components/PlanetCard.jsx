import "./PlanetCard.css";
import { useContext } from "react";
import { SpacecraftContext } from "../context/Context";
export default function PlanetCard(
  {
    planet,
    selectedPlanet,
    selectedSpacecraft,
    onClickPlanet,
    onClickSpacecraft,
  }) {
    const {spacecrafts} = useContext(SpacecraftContext);
    const crafts = spacecrafts.filter(c => c.currentLocation === planet.id);
    
    return (
    <>
        <div>
            <div className="planet" onClick={() => {onClickPlanet(planet.name, planet.id)}}>
                <img src={planet.pictureUrl} alt={planet.name}/>
                <p style={{ color: selectedPlanet === planet.name ? "yellow" : "white" }}>
                  {planet.name}
                </p>
                <p>{planet.population}</p>
            </div>
            {crafts.map(c => {
                return (
                    <div 
                      key={c.id}
                      className="spacecrafts" 
                      onClick={() => {onClickSpacecraft(c.name, c.currentLocation, c.id)}}
                      style={{ color: selectedSpacecraft === c.name ? "yellow" : "white" }}>
                        {c.name}
                    </div>
                )
            })}
        </div>
    </>
  )
}
