export const trackEvent = (eventName: string, data?: any) => {
    if (typeof window !== "undefined") {
        console.log(`[ANALYTICS] Event: ${eventName}`, data);
        // In real app, send to Segment/Mixpanel/Google Analytics
    }
};
