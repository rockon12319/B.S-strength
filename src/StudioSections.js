import React, { useState } from "react";
import { ArrowRight, BookOpen, MessageCircle, MapPin, CalendarCheck } from "lucide-react";
import { articlePath } from "./routes";

const paths = [
  {
    number: "01",
    title: "從零開始練",
    label: "新手／初階肌力",
    copy: "沒有重訓經驗也沒關係。從基本動作開始，學會適合自己的訓練方式。",
    image: "/taoyuan-fitness-studio-group.jpg",
    position: "50% 34%",
    alt: "力線體小班肌力課中學員一起練習蹲起動作",
    href: "/articles/taoyuan-beginner-first-strength-class",
    link: "看看第一次上課",
  },
  {
    number: "02",
    title: "找私人教練",
    label: "一對一／一對二",
    copy: "依照目標、經驗與身體狀況安排課程，跟著教練穩定累積肌力。",
    image: "/taoyuan-fitness-studio-coaching.jpg",
    position: "50% 25%",
    alt: "工作室私人教練依學員狀況講解訓練",
    href: "/#private-training",
    link: "查看私人課程",
  },
  {
    number: "03",
    title: "陪爸媽變強壯",
    label: "長者／生活肌力",
    copy: "從起身、步行到提菜，把訓練連結到日常生活。家人也可以先詢問。",
    image: "/beginner-first-class-senior.jpg",
    position: "50% 27%",
    alt: "長者在教練陪同下進行肌力訓練",
    href: "/#senior-training",
    link: "了解長者課程",
  },
];

export function StudioHeading({ number, english, title, description, id }) {
  return <header className="editorial-heading">
    <div>
      <p className="editorial-kicker"><span>{number}</span> {english}</p>
      <h2 id={id}>{title}</h2>
    </div>
    {description && <p className="editorial-heading-copy">{description}</p>}
  </header>;
}

export function StartPaths() {
  return (
    <section id="start-here" className="studio-paths" aria-labelledby="start-here-title">
      <div className="editorial-shell">
        <StudioHeading number="01" english="START HERE" title="你想從哪裡開始？" id="start-here-title" description="不用先知道哪種課程最適合自己。找到最接近你目前的需求，再認識我們的教學方式。" />
        <div className="studio-path-grid">
          {paths.map((path) => (
            <a key={path.number} className="studio-path-card" href={path.href}>
              <div className="studio-path-photo"><img src={path.image} alt={path.alt} loading="lazy" decoding="async" style={{ objectPosition: path.position }} /><span className="studio-path-number">{path.number}</span></div>
              <div className="studio-path-copy">
                <span className="studio-path-label">{path.label}</span>
                <h3>{path.title}</h3>
                <p>{path.copy}</p>
                <span className="studio-path-link">{path.link}<ArrowRight size={18} aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StudioEditorial({ posts }) {
  const selected = [25, 15, 16].map((id) => posts.find((p) => p.id === id)).filter(Boolean);
  return (
    <section id="training-notes" className="studio-editorial" aria-labelledby="training-notes-heading">
      <div className="editorial-shell">
        <StudioHeading number="07" english="TRAINING NOTES" title="精選文章｜看懂訓練" id="training-notes-heading" description="先從你關心的主題開始：訓練理念、長者肌力與新手課程。" />
        <div className="studio-editorial-grid">
          {selected.map((post, index) => (
            <a key={post.id} href={articlePath(post.id)} className={`studio-editorial-card story-${index + 1}`}>
              <div className="studio-editorial-image"><img src={post.image} alt={post.imageAlt || post.title} loading="lazy" decoding="async" className={post.videoId ? "studio-editorial-poster" : ""} />
              <span className="studio-editorial-tag">{index === 0 ? "怪獸訓練" : index === 1 ? "長者・影片" : "新手・影片"}</span></div>
              <div className="studio-editorial-copy">
                <p className="studio-editorial-byline">{post.author}{index === 0 ? " · 教練筆記" : ""}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span>閱讀{post.videoId ? "與看影片" : "全文"} <ArrowRight size={18} aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
        <a className="studio-editorial-all" href="/articles"><BookOpen size={19} aria-hidden="true" />查看全部 {posts.length} 篇文章 <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export function MobileTrainingDock() {
  return <aside className="studio-mobile-dock" aria-label="快速課程與預約">
    <a href="/#schedule"><CalendarCheck size={17} aria-hidden="true" />課表費用</a>
    <a href="/#location"><MapPin size={17} aria-hidden="true" />交通資訊</a>
    <a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />LINE 詢問</a>
  </aside>;
}


const courseOptions = [
  { key: "beginner", label: "沒有經驗", title: "從適合自己的基礎開始。", copy: "可以先了解初階肌力班或私人教練課程。團課有年齡限制，課程適合度與時段由教練確認。", href: "/articles/taoyuan-beginner-first-strength-class", link: "看第一次上課" },
  { key: "private", label: "想個別指導", title: "一對一，依個人狀況安排。", copy: "可以告訴教練自己的目標、過去訓練經驗與方便時段，再討論適合的私人課程。", href: "/#private-training", link: "看私人課價格" },
  { key: "senior", label: "替長輩詢問", title: "先從生活中的需求聊起。", copy: "家人也可以先詢問。超過 65 歲的長者請洽私人一對一，團體班限 65 歲以下。", href: "/#senior-training", link: "看長者體驗流程" },
];

export function CourseFinder() {
  const [selected, setSelected] = useState(courseOptions[0].key);
  const active = courseOptions.find((option) => option.key === selected);
  return <aside className="course-finder" aria-labelledby="course-finder-title">
    <p className="course-finder-eyebrow">FIND YOUR START</p>
    <h3 id="course-finder-title">不知道怎麼選課？</h3>
    <p className="course-finder-instruction">選一個最接近你的需求。</p>
    <div className="course-finder-options" role="group" aria-label="你的訓練需求">
      {courseOptions.map((option) => <button key={option.key} type="button" aria-pressed={selected === option.key} onClick={() => setSelected(option.key)}>{option.label}</button>)}
    </div>
    <div className="course-finder-result" aria-live="polite">
      <h4>{active.title}</h4><p>{active.copy}</p>
      <a href={active.href}>{active.link}<ArrowRight size={16} aria-hidden="true" /></a>
    </div>
  </aside>;
}

export function RelatedArticles({ post, posts }) {
  const related = posts.filter((candidate) => candidate.id !== post.id)
    .map((candidate) => {
      const tags = new Set(post.tags || []);
      const common = (candidate.tags || []).filter((tag) => tags.has(tag)).length;
      const knownPair = ((post.id === 5 && candidate.id === 25) || (post.id === 25 && candidate.id === 5)) ? 10 : 0;
      return { candidate, score: knownPair + (candidate.category === post.category ? 4 : 0) + (candidate.author === post.author ? 2 : 0) + common };
    })
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date))
    .slice(0, 3).map((item) => item.candidate);
  return <section className="related-reads" aria-labelledby="related-reads-heading">
    <p className="editorial-kicker">KEEP EXPLORING</p>
    <h2 id="related-reads-heading">繼續認識訓練</h2>
    <div className="related-reads-grid">
      {related.map((article) => <a key={article.id} href={articlePath(article.id)}><img src={article.image} alt={article.imageAlt || article.title} loading="lazy" decoding="async" /><span><small>{article.category}</small><strong>{article.title}</strong><span>閱讀文章 <ArrowRight size={16} aria-hidden="true" /></span></span></a>)}
    </div>
  </section>;
}
