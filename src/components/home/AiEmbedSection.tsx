import { useLanguage } from '@/contexts/LanguageContext';
import React, { useState } from 'react';

const AiEmbedSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const { t } = useLanguage();

  // Optional: allow configuring the embed URL via Vite env
  const EMBED_URL = (import.meta.env.VITE_AI_EMBED_URL as string) || '';

  const toggle = () => {
    if (!loaded) {
      setTimeout(() => loadBotpress('MewiAssistant'), 0);
    }
    setLoaded((s) => !s);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-custom">
        {/* Decorative blurred shapes (orange & blue) */}
        <div
          aria-hidden="true"
          className="absolute top-37 left-20 w-[480px] h-[480px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(255,130,0,0.45), rgba(255,130,0,0.18) 40%, transparent 60%)',
            filter: 'blur(80px)',
            transform: 'translate3d(0,0,0)',
            animation: 'mewiMoveX 18s ease-in-out infinite alternate, mewiFade 6s ease-in-out infinite',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute bottom-20 right-20 w-[520px] h-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 70% 70%, rgba(0,130,255,0.45), rgba(0,130,255,0.18) 40%, transparent 60%)',
            filter: 'blur(80px)',
            transform: 'translate3d(0,0,0)',
            animation: 'mewiMoveY 20s ease-in-out infinite alternate, mewiFade 8s ease-in-out infinite',
          }}
        />

        <style>{`
          @keyframes mewiMoveX {
            0% { transform: translate3d(-10px, 0, 0) rotate(0deg); }
            100% { transform: translate3d(30px, 0, 0) rotate(20deg); }
          }
          @keyframes mewiMoveY {
            0% { transform: translate3d(0, 10px, 0) rotate(0deg); }
            100% { transform: translate3d(0, -30px, 0) rotate(-20deg); }
          }
            @keyframes mewiFade {
              0% { opacity: 0.25; }
              50% { opacity: 0.95; }
              100% { opacity: 0.25; }
            }
        `}</style>
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('ai_embed.title')}
          </h3>
          <p className="text-lg text-muted-foreground">{t('ai_embed.subtitle')}</p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="p-3 border rounded-2xl overflow-hidden shadow-sm bg-white/30 backdrop-blur">
            
            <div style={{ minHeight: 550 }} className="" id='bp-embedded-webchat'>
              <div id="MewiAssistant" style={{ width: '100%', height: 550 }} aria-live="polite">
                {!loaded && (
                  <div className="p-6 text-center text-sm text-muted-foreground">AI embed not loaded</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiEmbedSection;

const CLIENT_ID = (import.meta.env.VITE_BOTPRESS_CLIENT_ID as string) || '';
const SCRIPT_URL = (import.meta.env.VITE_BOTPRESS_SCRIPT as string) || 'https://cdn.botpress.cloud/webchat/v3.5/inject.js';
const HOST = (import.meta.env.VITE_BOTPRESS_HOST as string) || '';

function loadBotpress(containerId = 'MewiAssistant') {
  const win = window as any;
  if (win.__bp_webchat_injected) return;

  win.botpressWebChat = win.botpressWebChat || {};
  if (HOST) win.botpressWebChat.host = HOST;
  if (CLIENT_ID) win.botpressWebChat.clientId = CLIENT_ID;
  win.botpressWebChat.container = `#${containerId}`;
  win.botpressWebChat.element = `#${containerId}`;

  const s = document.createElement('script');
  s.src = SCRIPT_URL;
  s.async = true;
  s.onload = () => {
    win.__bp_webchat_injected = true;
    console.info('Botpress inject script loaded:', SCRIPT_URL);
  };
  s.onerror = () => console.error('Failed to load Botpress inject script:', SCRIPT_URL);
  document.body.appendChild(s);
}

