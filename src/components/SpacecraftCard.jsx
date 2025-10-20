import { Link } from "react-router-dom";
import SpaceTravelApi from "../services/SpaceTravelApi";
import { useContext } from "react";
import { SpacecraftContext } from "../context/Context";
import styles from "./SpacecraftCard.module.css"
export default function SpacecraftCard({spacecraft}) {
  const {setSpacecrafts, setLoading} = useContext(SpacecraftContext);
  const handleDestroy = async() => {
    setLoading(true);
    await SpaceTravelApi.destroySpacecraftById({id: spacecraft.id});
    setSpacecrafts(prev => prev.filter(s => s.id !== spacecraft.id));
    setLoading(false);
  }
  
  return (
    <>
        <div className={styles.spacecraft}>
            <img className={styles.spacecraft__img}src={spacecraft.pictureUrl}/>
            <div className={styles.spacecraft__name}>{spacecraft.name}</div>
            <div>
              <Link to={spacecraft.name} className={styles.viewLink}>
                View Details
              </Link>
            </div>
            <button className={styles.spacecraft__button}onClick={handleDestroy}>Destroy</button>
        </div>
    </>
  )
}
