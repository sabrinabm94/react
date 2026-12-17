function initializeGa() {
    const trackingId = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID;
    if (!trackingId || typeof window === "undefined") return null;

    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag("js", new Date());
    gtag("config", trackingId);

    return gtag;
}

export default initializeGa;
