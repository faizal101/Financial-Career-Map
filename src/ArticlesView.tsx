import { useState } from 'react';
import { ARTICLES } from './data';
import type { Article } from './data';

interface DetailProps { article: Article; onBack: () => void; }

function ArticleDetail({ article, onBack }: DetailProps) {
  return (
    <div className="placeholder-view full show">
      <button className="article-back" onClick={onBack}>← Back to Articles</button>
      <div className="article-detail-body">
        <div className="ad-tag" style={{ color: article.accent }}>{article.tag}</div>
        <h2>{article.title}</h2>
        <p>This is a placeholder article page. Once real write-ups exist, the full text — guidance on hiring, desk breakdowns, or compensation notes — will render here.</p>
        <p>For now this exists to confirm the click-through from the grid works end to end.</p>
      </div>
    </div>
  );
}

export default function ArticlesView() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  if (selectedArticle) {
    return <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />;
  }

  return (
    <div className="placeholder-view full show">
      <div className="hero-copy">
        <h1>Articles.</h1>
        <p>Guides and write-ups on Egyptian finance careers, hiring, and compensation — all placeholders for now.</p>
      </div>
      <div className="articles-grid">
        {ARTICLES.map(article => (
          <div
            key={article.id}
            className="article-card"
            style={{ background: article.tint, borderColor: article.accent }}
            onClick={() => setSelectedArticle(article)}
          >
            <div className="ac-tag" style={{ color: article.accent }}>{article.tag}</div>
            <div className="ac-title">{article.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
