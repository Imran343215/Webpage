import "./globals.css";
import "./components.css";
import "./themes.css";
import "./showcase.css";
import "./sections.css";
import "./chatbot.css";
import "./contact.css";
import "./work.css";
import "./trust.css";
import "./effects.css";
import "./mobile.css";
import { Inter, Space_Grotesk, JetBrains_Mono, Syne } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import EmailProvider from "@/components/EmailProvider";
import AnimationProvider from "@/components/AnimationProvider";
import SiteEffects from "@/components/SiteEffects";
import { DEFAULT_ANIM } from "@/lib/animations";
import { DEFAULT_THEME, THEME_IDS } from "@/lib/themes";
import { getSharedTheme, getSharedAnimations } from "@/lib/site-settings";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["600", "700", "800"] });

// Apply explicit preview links before paint; the shared theme is rendered by the server.
const themeScript = `(function(){try{var ids=${JSON.stringify(THEME_IDS)};var d=document.documentElement;var q=new URLSearchParams(location.search).get('theme');if(q&&ids.indexOf(q)>-1)d.dataset.theme=q;var qa=new URLSearchParams(location.search);if(qa.has('hero')){d.dataset.herofx=qa.get('hero')}if(qa.has('anim')){var av=qa.get('anim');d.dataset.anim=av==='none'?'':av.split(',').join(' ')}var an=' '+(d.dataset.anim||'')+' ';if(an.indexOf(' intro ')>-1){var seen=false;try{seen=sessionStorage.getItem('ws-intro')==='1'}catch(e){}if(!seen||qa.has('embed')){d.classList.add('intro-pending');setTimeout(function(){d.classList.remove('intro-pending')},4500)}}var fx=localStorage.getItem('ws-fx');if(fx)d.dataset.fx=fx;var c=localStorage.getItem('ws-cursor');if(c)d.dataset.cursor=c;var g=localStorage.getItem('ws-grain');if(g)d.dataset.grain=g;}catch(e){}})();`;

export const metadata = {
  title: "Webscape — Custom Software, AI & Web Products",
  description:
    "Webscape is a design and development studio that creates high-end websites for businesses of every kind — corporate, e-commerce, B2B, SaaS, and more.",
  openGraph: {
    title: "Webscape Studio — Websites That Help Brands Stand Out",
    description:
      "Strategy, motion, and engineering under one roof. We design and build exceptional websites for ambitious brands.",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  let initialTheme = DEFAULT_THEME;
  let initialThemeError = false;
  let initialAnim = DEFAULT_ANIM;
  try {
    initialAnim = await getSharedAnimations();
  } catch (error) {
    console.error("Unable to load the shared animations for server rendering:", error);
  }
  try {
    initialTheme = await getSharedTheme();
  } catch (error) {
    initialThemeError = true;
    console.error("Unable to load the shared theme for server rendering:", error);
  }

  return (
    <html
      lang="en"
      data-theme={initialTheme}
      data-herofx={initialAnim.hero}
      data-anim={initialAnim.effects.join(" ")}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${mono.variable} ${syne.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider initialTheme={initialTheme} initialThemeError={initialThemeError}>
          <AnimationProvider initial={initialAnim}>
            <EmailProvider>{children}</EmailProvider>
            <SiteEffects />
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}