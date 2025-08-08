
import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600;700&family=Noto+Sans+JP:wght@400;600;700&display=swap" rel="stylesheet" />
        <title>沖繩 6D5N • 自駕旅行系統</title>
      </Head>
      <header>
        <div className="container nav">
          <div className="brand">沖繩 6D5N • 自駕旅行系統</div>
          <nav className="tabs">
            <a href="/">總覽</a>
            <a href="/itinerary">行程</a>
            <a href="/stay">住宿</a>
            <a href="/dive">潛水</a>
            <a href="/drive">租車</a>
            <a href="/food">美食</a>
            <a href="/packs">行李</a>
            <a href="/budget">預算</a>
          </nav>
        </div>
      </header>
      <main className="container">
        <Component {...pageProps} />
      </main>
    </>
  )
}
