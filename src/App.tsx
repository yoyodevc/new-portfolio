import { useEffect } from 'react';
import Layout from './components/Layout.tsx';
import CaseStudy from './pages/CaseStudy.tsx';
import Home from './pages/Home.tsx';
import NotFound from './pages/NotFound.tsx';
import Now from './pages/Now.tsx';
import { route } from './lib/route.ts';

export default function App({ pathname }: { pathname: string }) {
  const { path, title, view, study } = route(pathname);
  useEffect(() => {
    document.title = title;
    // In dev the page is still empty when the browser first looks for the #anchor.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [title]);
  return (
    <Layout path={path}>
      {study ? <CaseStudy study={study} /> : view === 'home' ? <Home /> : view === 'now' ? <Now /> : <NotFound />}
    </Layout>
  );
}
