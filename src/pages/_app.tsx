import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Roboto } from '@next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['100','300','400','500','700', '900'], // You can specify different font weights
  style: ['normal', 'italic'], // Optional: choose normal or italic styles
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={roboto.className}>
      <Component {...pageProps} />
    </div>
  );
}