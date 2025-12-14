document.addEventListener('DOMContentLoaded', () => {
    const videoElement = document.getElementById('mirror-video');
    const flipBtn = document.getElementById('flip-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const errorMessage = document.getElementById('error-message');
    const retryBtn = document.getElementById('retry-btn');

    let isMirrored = true;

    async function startCamera() {
        try {
            errorMessage.classList.add('hidden');
            
            // Request the highest possible resolution
            const constraints = {
                audio: false,
                video: {
                    width: { ideal: 4096 },
                    height: { ideal: 2160 },
                    facingMode: "user"
                }
            };

            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            videoElement.srcObject = stream;
            
            // Log actual resolution for debugging (optional)
            const track = stream.getVideoTracks()[0];
            const settings = track.getSettings();
            console.log(`Camera started: ${settings.width}x${settings.height}`);

        } catch (err) {
            console.error("Error accessing camera:", err);
            errorMessage.classList.remove('hidden');
        }
    }

    // Flip functionality
    flipBtn.addEventListener('click', () => {
        isMirrored = !isMirrored;
        if (isMirrored) {
            videoElement.classList.remove('unmirrored');
        } else {
            videoElement.classList.add('unmirrored');
        }
    });

    // Fullscreen functionality
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });

    // Retry button
    retryBtn.addEventListener('click', () => {
        startCamera();
    });

    // Initial start
    startCamera();
});
