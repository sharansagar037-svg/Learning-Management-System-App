import { useEffect, useRef } from 'react';

function loadScript() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }

    const existing = document.getElementById('youtube-iframe-api');
    if (!existing) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
    }

    const oldReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof oldReady === 'function') oldReady();
      resolve(window.YT);
    };
  });
}

export default function YouTubePlayer({ videoId, onEnded }) {
  const elementIdRef = useRef(`yt-player-${Math.random().toString(36).slice(2)}`);
  const playerRef = useRef(null);

  useEffect(() => {
    let active = true;

    loadScript().then((YT) => {
      if (!active || !videoId) return;

      if (playerRef.current) {
        playerRef.current.loadVideoById(videoId);
        return;
      }

      playerRef.current = new YT.Player(elementIdRef.current, {
        videoId,
        width: '100%',
        playerVars: {
          rel: 0,
          modestbranding: 1
        },
        events: {
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.ENDED && onEnded) {
              onEnded();
            }
          }
        }
      });
    });

    return () => {
      active = false;
    };
  }, [videoId, onEnded]);

  return <div id={elementIdRef.current} className="aspect-video w-full rounded-lg border bg-black" />;
}
