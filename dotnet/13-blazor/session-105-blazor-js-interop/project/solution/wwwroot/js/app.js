// Custom JavaScript functions for Blazor JS Interop
window.blazorApp = {
    showAlert: function (message) {
        alert(message);
    },
    showConfirm: function (message) {
        return confirm(message);
    },
    getUserAgent: function () {
        return navigator.userAgent;
    },
    getScreenSize: function () {
        return {
            width: window.innerWidth,
            height: window.innerHeight
        };
    },
    scrollToTop: function () {
        window.scrollTo(0, 0);
    },
    setLocalStorage: function (key, value) {
        localStorage.setItem(key, value);
    },
    getLocalStorage: function (key) {
        return localStorage.getItem(key);
    },
    removeLocalStorage: function (key) {
        localStorage.removeItem(key);
    },
    copyToClipboard: function (text) {
        navigator.clipboard.writeText(text);
    },
    getGeoLocation: function () {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                err => reject(err.message)
            );
        });
    },
    playSound: function (frequency = 440, duration = 200) {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = frequency;
        osc.start();
        setTimeout(() => { osc.stop(); ctx.close(); }, duration);
    },
    vibrate: function (pattern = [100]) {
        if (navigator.vibrate) navigator.vibrate(pattern);
    },
    fullscreen: function () {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
};
