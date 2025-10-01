// Mock service for river flow rates (USGS)
export const getRiverFlowRates = async (location: string) => {
    return Promise.resolve(JSON.stringify({
        location,
        river: "Local River",
        flowRate: "1500 cfs",
        gaugeHeight: "5.2 ft",
        status: "Normal"
    }));
};
