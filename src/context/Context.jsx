import { useState, createContext, useEffect } from 'react'
import SpaceTravelApi from '../services/SpaceTravelApi';
export const SpacecraftContext = createContext();

export default function Context({ children }) {
    const [spacecrafts, setSpacecrafts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSpacecrafts() {
            try {
                setLoading(true);
                const res = await SpaceTravelApi.getSpacecrafts();
                setSpacecrafts(res.data);
            } catch (err) {
                console.error("Error fetching spacecrafts:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchSpacecrafts();
    }, []);
    
    const contextValues = {
        spacecrafts,
        setSpacecrafts,
        loading,
        setLoading,
    }

    return (
        <SpacecraftContext.Provider value={contextValues}>
            {children}
        </SpacecraftContext.Provider>
    );
}
