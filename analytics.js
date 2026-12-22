(function () {
    const measurementId = 'G-DXC4G8TN3Z';
    const allowedHosts = ['www.tviy-trener.com', 'tviy-trener.com'];
    if (!allowedHosts.includes(window.location.hostname)) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
})();
