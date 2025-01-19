import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Poppins } from '@next/font/google';
import Head from "next/head";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100','300','400','500','700', '900'], // You can specify different font weights
  style: ['normal', 'italic'], // Optional: choose normal or italic styles
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
    <Head>
      <title>CSO PLATFORM | Supporting Malaria free community</title>
      <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
    </Head>
    <div className={poppins.className}>
      <Component {...pageProps} />
    </div>
    </>
  );
}