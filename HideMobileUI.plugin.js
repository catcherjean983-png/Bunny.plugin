module.exports = class HideMobileUI {
    start() {
        this.style = document.createElement("style");
        this.style.id = "hide-mobile-ui";
        this.style.innerHTML = `
            [aria-label="Start Voice Call"],
            [aria-label="Start Video Call"],
            [aria-label="Send a gift"],
            [class*="giftIcon-"],
            [aria-label="Voice Settings"],
            [aria-label="Mute"],
            [class*="micIcon-"],
            [class*="button-"][aria-label*="Controller"],
            [class*="gameIcon-"],
            [class*="activityPanel-"],
            [class*="nowPlayingColumn-"],
            [aria-label="Activity"],
            [class*="activity-"] {
                display: none !important;
            }
        `;
        document.head.appendChild(this.style);
    }

    stop() {
        const el = document.getElementById("hide-mobile-ui");
        if (el) el.remove();
    }
};
