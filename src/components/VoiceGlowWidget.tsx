import { useEffect } from 'react';

declare global {
  interface Window {
    VG_CONFIG: {
      ID: string;
      region: string;
      render: string;
      stylesheets: string[];
      forceShow?: boolean;
    };
  }
}

export default function VoiceGlowWidget() {
  useEffect(() => {
    if (!document.getElementById('vg-script')) {
      window.VG_CONFIG = {
        ID: "1b0zg79snne9suax",
        region: 'eu',
        render: 'bottom-right',
        forceShow: true,
        stylesheets: [
          "https://vg-bunny-cdn.b-cdn.net/vg_live_build/styles.css",
        ],
      };

      const script = document.createElement("script");
      script.id = 'vg-script';
      script.src = "https://vg-bunny-cdn.b-cdn.net/vg_live_build/vg_bundle.js";
      script.defer = true;
      document.body.appendChild(script);

      // Add mobile-specific meta tag to ensure proper viewport
      const viewportMeta = document.querySelector('meta[name="viewport"]');
      if (viewportMeta) {
        viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
      }

      // Add style for chatbot cover-up
      const style = document.createElement('style');
      style.textContent = `
        spline-viewer::before {
          content: '';
          position: fixed;
          bottom: 0;
          right: 0;
          width: 150px;
          height: 50px;
          background: #141414;
          z-index: 999999;
        }
      `;
      document.head.appendChild(style);
    }

    return () => {
      // Don't remove the script on component unmount
    };
  }, []);

  return <div style={{ width: 0, height: 0 }} id="VG_OVERLAY_CONTAINER" />;
}