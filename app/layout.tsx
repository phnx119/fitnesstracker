import type { Metadata, Viewport } from 'next';
import ThemeRegistry from './_helpers/ThemeRegistry';
import './globals.css';

export const viewport: Viewport = {
    themeColor: '#121212',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
};

export const metadata: Metadata = {
    title: 'Fitness Tracker',
    description: 'maus',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'The Deep',
    },
    icons: {
        apple: '/agentpatrick.png',
    },
};

const THEME_INIT_SCRIPT = `(function(){try{var r=document.documentElement;var sRaw=localStorage.getItem('ft-settings-cache');if(sRaw){var s=JSON.parse(sRaw);if(s&&typeof s==='object'&&(s.language==='de'||s.language==='en')){r.lang=s.language;}}var raw=localStorage.getItem('ft-theme-paint');if(!raw)return;var p=JSON.parse(raw);if(!p||typeof p!=='object')return;if(p.mode)r.style.colorScheme=p.mode;if(p.bg){r.style.backgroundColor=p.bg;r.style.setProperty('--app-bg',p.bg);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',p.bg);}if(p.paper)r.style.setProperty('--app-paper',p.paper);if(p.text){r.style.color=p.text;r.style.setProperty('--app-text',p.text);}if(p.primary)r.style.setProperty('--app-primary',p.primary);}catch(e){}})();`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de" className="h-full w-full" suppressHydrationWarning>
            <head>
                <meta name="color-scheme" content="dark light" />
                <script
                    dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
                />
            </head>
            <body className="h-[100dvh] w-full flex flex-col m-0 p-0 overflow-hidden bg-[var(--app-bg,#121212)] text-[var(--app-text,#ffffff)]">
                <div
                    className="shrink-0"
                    style={{ height: 'env(safe-area-inset-top, 0px)' }}
                />
                <div className="flex flex-col flex-1 min-h-0">
                    <ThemeRegistry>{children}</ThemeRegistry>
                </div>
            </body>
        </html>
    );
}
