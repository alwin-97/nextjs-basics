import Link from 'next/link';

export default async function ArticlePage({ params, searchParams }) {
  const { articleid } = await params;
  const { lang = "en" } = await searchParams;

  return (
    <div>
      <h1>Article ID: {articleid}</h1>
      <p>Read the Article in: {lang} </p>
      <ul>
        <li><Link href={`/article/${articleid}?lang=en`}>English</Link></li>
        <li><Link href={`/article/${articleid}?lang=sp`}>Spanish</Link></li>
        <li><Link href={`/article/${articleid}?lang=fr`}>French</Link></li>
      </ul>
    </div>
  );
}