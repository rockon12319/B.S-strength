import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const chapters = [
  {
    number: "01",
    label: "走進力線體",
    title: "每個人，都可以從自己的程度開始。",
    description: "壽星街的訓練日常，不只有槓鈴，更有教練陪著學員練習。第一次來，不需要先練得夠強。",
    image: "/GroupCourses1.webp",
    position: "50% 50%",
    alt: "B.S 力線體工作室的自由重量器材與小班肌力訓練現場",
    href: "/articles/taoyuan-beginner-group-strength-training",
    link: "看看新手友善團體課",
  },
  {
    number: "02",
    label: "學會動作",
    title: "從動作到負重，慢慢累積力量。",
    description: "教練依照經驗與能力調整練習，從基礎動作、適合的重量，到更有信心地使用自己的身體。",
    image: "/chengyan-daily-strength.jpg",
    position: "48% 50%",
    alt: "承諺教練在工作室指導學員練習負重深蹲",
    href: "/articles/strength-training-everyday-life-taoyuan",
    link: "承諺教練談怪獸訓練",
  },
  {
    number: "03",
    label: "帶進生活",
    title: "練出來的力量，回到每天的生活。",
    description: "起身、買菜、搬東西、上下樓。肌力訓練的價值不只在健身房，也在那些你希望能做得更輕鬆的日常小事。",
    image: "/beginner-first-class-senior.jpg",
    position: "50% 53%",
    alt: "B.S 力線體教練在旁指導長者練習蹲起動作",
    href: "/articles/senior-personal-strength-training",
    link: "看長者一對一訓練影片",
  },
];

export default function StudioStory() {
  const storyRef = useRef(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Keep the ordinary, fully readable photo chapters for SSR, older browsers,
    // and people who prefer less motion. Only enhance the desktop layout.
    if (!storyRef.current || typeof IntersectionObserver === "undefined" || !window.matchMedia) return undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return undefined;
    const steps = Array.from(storyRef.current.querySelectorAll("[data-story-step]"));
    const observer = new IntersectionObserver((entries) => {
      const inView = entries.filter((entry) => entry.isIntersecting);
      if (inView.length) {
        const best = inView.reduce((a, b) => a.intersectionRatio >= b.intersectionRatio ? a : b);
        setActive(Number(best.target.dataset.storyStep));
      }
    }, { rootMargin: "-34% 0px -34% 0px", threshold: 0 });
    steps.forEach((step) => observer.observe(step));
    setEnhanced(true);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="studio-story" className={`studio-story${enhanced ? " story-enhanced" : ""}`} ref={storyRef} aria-labelledby="studio-story-heading">
      <div className="studio-story-inner">
        <header className="story-intro">
          <p className="studio-kicker"><span aria-hidden="true" /> 02 / THE SPACE · 訓練日常</p>
          <h2 id="studio-story-heading">力量，是在生活裡<br className="story-desktop-break" />慢慢練出來的。</h2>
          <p>看看力線體真實的上課場景。從踏入工作室，到把力量帶回自己的生活。</p>
          <span className="story-scroll-note" aria-hidden="true">向下滑動，探索三個訓練片段 <span>↓</span></span>
        </header>
        <div className="story-grid">
          <div className="story-stage" aria-hidden="true">
            <div className="story-stage-frame">
              {chapters.map((chapter, index) => (
                <div key={chapter.number} className={`story-stage-photo${active === index ? " is-active" : ""}`}>
                  <img src={chapter.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: chapter.position }} />
                </div>
              ))}
              <div className="story-stage-tint" />
              <div className="story-stage-caption"><span>BS / TRAINING DIARY</span><strong>{chapters[active].label}</strong></div>
              <div className="story-stage-count"><strong>{chapters[active].number}</strong><span>/ 03</span></div>
            </div>
            <div className="story-progress">
              {chapters.map((chapter, index) => <span key={chapter.number} className={active === index ? "is-active" : ""}><b>{chapter.number}</b>{chapter.label}</span>)}
            </div>
          </div>
          <div className="story-chapters">
            {chapters.map((chapter, index) => (
              <article key={chapter.number} className="story-chapter" data-story-step={index}>
                <div className="story-inline-photo">
                  <img src={chapter.image} alt={chapter.alt} loading="lazy" decoding="async" style={{ objectPosition: chapter.position }} />
                </div>
                <div className="story-chapter-copy">
                  <p className="story-step-index"><strong>{chapter.number}</strong><span>{chapter.label}</span></p>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  <a href={chapter.href}>{chapter.link}<ArrowRight size={18} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
