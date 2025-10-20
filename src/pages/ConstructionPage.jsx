import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import SpaceTravelApi from "../services/SpaceTravelApi";
import { SpacecraftContext } from "../context/Context";
import Loading from "../components/Loading";
import styles from "./ConstructionPage.module.css";
function ConstructionPage() {
    const {setSpacecrafts, loading, setLoading} = useContext(SpacecraftContext);
    const [formData, setFormData] = useState({
        name: "",
        capacity: "",
        description: "",
        pictureUrl: ""
    });

    const [invalidName, setInvalidName] = useState(false);
    const [invalidCapacity, setInvalidCapacity] = useState(false);
    const [invalidDescription, setInvalidDescription] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(data => ({
            ...data,
            [name]: name === "capacity" ? Number(value) : value
        }));
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        if (formData.name === "") {
            setInvalidName(true);
        } else {
            setInvalidName(false);
        };
        if (formData.capacity === "") {
            setInvalidCapacity(true);
        } else {
            setInvalidCapacity(false);
        };
        if (formData.description === "") {
            setInvalidDescription(true);
        } else {
            setInvalidDescription(false);
            setLoading(true);
            await SpaceTravelApi.buildSpacecraft(formData);
            const updatedSpacecrafts = await SpaceTravelApi.getSpacecrafts();
            setSpacecrafts(updatedSpacecrafts.data);
            console.log("Built", formData);
            setFormData({
                name: "",
                capacity: "",
                description: "",
                pictureUrl: ""
            });
            setLoading(false);
        };
    };

    if (loading) {
        return <Loading/>
    }

    return (
        <>
            <div>Build a spacecraft!</div>
            <div id={styles.formWrapper}>
                <Link to="/spacecrafts" id={styles.backButton}>
                Back
            </Link>
            <form id="build" onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="name"
                    placeholder="Name" 
                    value={formData.name}
                    onChange={handleChange}
                />
                <input 
                    type="number" 
                    name="capacity"
                    placeholder="Capacity" 
                    value={formData.capacity}
                    onChange={handleChange}
                />
                <input 
                    type="textarea" 
                    name="description"
                    placeholder="Description" 
                    value={formData.description}
                    onChange={handleChange}
                />
                <input 
                    type="text" 
                    name="pictureUrl"
                    placeholder="Picture URL" 
                    value={formData.pictureUrl}
                    onChange={handleChange}
                />
            </form>
            <button type="submit" form="build" id={styles.submitButton}>Build</button>
            </div>
            
            {invalidName && <p>Name is required!</p>}
            {invalidCapacity && <p>Capacity is required!</p>}
            {invalidDescription && <p>Description is required!</p>}
        </>
    );
};

export default ConstructionPage;