// Mock service for terrain data
export const getTerrainData = async (location: string) => {
    return Promise.resolve(JSON.stringify({
        location,
        elevation: "120m",
        slope: "3%",
        landUse: "Urban"
    }));
};
