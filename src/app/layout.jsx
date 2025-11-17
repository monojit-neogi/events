import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import Script from "next/script";
import "../styles/color1.css";
import "../../public/vendor/mediaelement/mediaelementplayer.css";
import "../styles/mediaelementplayer.css";
import "../../public/vendor/magnific/magnific-popup.css";
import "../styles/bootstrap-theme.css";
import "../styles/magnific-popup.css";
import "../styles/all.css";
import dynamic from "next/dynamic";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/style.css";
import "../styles/custom.css";
import Header from "../components/Header";
import NavigationBar from "../components/NavigationBar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "NRDN Inc.",
  description: "Created by Quantum Fusion Technologies",
};

const DynamicContextProvider = dynamic(
  () => import("../context/AuthContext").then((mod) => mod.AuthProvider),
  {
    ssr: false,
  }
);

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head suppressHydrationWarning={true}>
        {/* Load jQuery and vendor scripts before the app becomes interactive so plugins that
            expect a global jQuery/ $ are available. Use absolute paths to files in /public. */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.5.1/jquery.min.js"
          strategy="beforeInteractive"
        />

        {/* jQuery plugins and other vendor scripts that depend on jQuery. Keep load order. */}
        <Script src="/js/ajax.min.js" strategy="beforeInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="beforeInteractive" />
        <Script
          src="/vendor/magnific/jquery.magnific-popup.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/js/helper-plugins.js" strategy="beforeInteractive" />
        <Script
          src="/vendor/mediaelement/mediaelement-and-player.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/vendor/flexslider/js/jquery.flexslider.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/vendor/countdown/js/jquery.countdown.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/js/init.js" strategy="beforeInteractive" />
        <Script src="/js/modernizr.js" strategy="beforeInteractive" />
      </head>
      <body
        className={inter.className}
        style={{
          overflowX: "hidden",
        }}
        suppressHydrationWarning={true}
      >
        <AuthProvider>
          <ToastContainer />
          <Header />
          <NavigationBar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
