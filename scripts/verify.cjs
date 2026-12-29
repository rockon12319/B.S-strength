const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cra = path.dirname(require.resolve("react-scripts/package.json"));
const { JSDOM } = require(require.resolve("jsdom", { paths: [cra] }));
const { default: App, BLOG_POSTS, articlePath, resolvePage } = require("./load-app.cjs")();
const { dailyArticle, filterArticles, TOPICS, matchesTopic } = require("../src/articleDiscovery.js");
const React = require("react");
const root = path.resolve(__dirname, "..");
const origin = "https://www.bs-strength.com";
const read = (route) => fs.readFileSync(path.join(root, "build", route === "/" ? "index.html" : route.slice(1) + ".html"), "utf8");
const doc = (route) => new JSDOM(read(route)).window.document;
const config = require("../vercel.json");
const sitemap = fs.readFileSync(path.join(root, "build/sitemap.xml"), "utf8");
assert.equal(BLOG_POSTS.length, 25);
const dailyStrengthPost = BLOG_POSTS.find((p) => p.id === 25);
assert.equal(dailyStrengthPost.author, "呂承諺 教練");
assert.equal(dailyStrengthPost.date, "2026-12-28");
for (const topic of ["senior", "beginner"]) assert(matchesTopic(dailyStrengthPost, topic));
for (const query of ["怪獸訓練", "怪獸訓練系統", "怪獸C級", "桃園肌力訓練", "負重行走", "呂承諺"]) assert(filterArticles(BLOG_POSTS, "all", query).includes(dailyStrengthPost));
const dailyStrengthDoc = doc(articlePath(25));
assert(dailyStrengthPost.title.startsWith("怪獸訓練系統"));
assert(dailyStrengthPost.excerpt.includes("怪獸訓練 C 級"));
assert(dailyStrengthDoc.querySelector('a[href="https://www.monstertraining.com.tw/brand-story/"]'));
assert(dailyStrengthDoc.querySelector('a[href="https://www.monstertraining.com.tw/2017/02/01/4405/"]'));
assert(dailyStrengthDoc.querySelector('img[src="/chengyan-daily-strength.jpg"][alt]'));
assert(dailyStrengthDoc.querySelector('a[href="/articles/senior-personal-strength-training"]'));
assert(dailyStrengthDoc.querySelector('a[href="https://line.me/ti/p/~rockon12319"]'));
for (const phrase of ["怪獸訓練 C 級肌力與體能教練認證", "儲備力量", "深蹲", "硬舉", "肩推", "負重行走"]) assert(dailyStrengthDoc.body.textContent.includes(phrase));
const qizhiPost = BLOG_POSTS.find((p) => p.id === 21);
assert.equal(qizhiPost.author, "陳麒智 教練");
assert.equal(qizhiPost.date, "2026-10-23");
for (const topic of ["senior", "beginner", "sport"]) assert(matchesTopic(qizhiPost, topic));
for (const query of ["健力", "漸進式訓練", "週期化訓練", "桃園重量訓練"]) assert(filterArticles(BLOG_POSTS, "all", query).includes(qizhiPost));
const qizhiDoc = doc(articlePath(21));
for (const image of ["/qizhi-powerlifting-squat.jpg", "/qizhi-powerlifting-deadlift.jpg"]) {
  assert(qizhiDoc.querySelector(`img[src="${image}"]`));
  assert(fs.existsSync(path.join(root, "public", image)));
}
for (const phrase of ["2022 總統盃單項臥舉銅牌", "2023 新北市出力館盃單項臥舉銅牌", "不能保證完全不受傷", "不需要每堂課都加重量"]) assert(qizhiDoc.body.textContent.includes(phrase));
assert(!/健力專項教學|健力教練課|健力選手培訓/.test(qizhiPost.content));
const studioPost = BLOG_POSTS.find((p) => p.id === 19);
assert.equal(studioPost.author, "范哲瑋（阿瑋教練）");
assert.equal(studioPost.date, "2026-10-12");
for (const topic of ["beginner", "courses"]) assert(matchesTopic(studioPost, topic));
for (const query of ["桃園健身工作室", "桃園重量訓練", "阿瑋"]) assert(filterArticles(BLOG_POSTS, "all", query).includes(studioPost));
const studioDoc = doc(articlePath(19));
for (const image of ["/taoyuan-fitness-studio-group.jpg", "/taoyuan-fitness-studio-coaching.jpg"]) {
  assert(studioDoc.querySelector(`img[src="${image}"]`));
  assert(fs.existsSync(path.join(root, "public", image)));
}
for (const phrase of ["自主訓練僅對內開放給正在上私人課程的學生", "需事先預約使用時段", "可預約的時段不包含私人課程上課時間"]) assert(studioDoc.body.textContent.includes(phrase));
const beginnerPost = BLOG_POSTS.find((p) => p.id === 18);
assert.equal(beginnerPost.author, "呂承諺 教練");
for (const topic of ["senior", "beginner", "courses"]) assert(matchesTopic(beginnerPost, topic));
for (const query of ["桃園健身新手", "青少年", "第一次上課"]) assert(filterArticles(BLOG_POSTS, "all", query).includes(beginnerPost));
const beginnerDoc = doc(articlePath(18));
for (const image of ["/beginner-first-class-senior.jpg", "/beginner-first-class-coaching.jpg"]) {
  assert(beginnerDoc.querySelector(`img[src="${image}"]`));
  assert(fs.existsSync(path.join(root, "public", image)));
}
assert(beginnerDoc.querySelector('article img').alt.length > 0);
assert(beginnerDoc.querySelector('article img').getAttribute('loading') === 'lazy');
assert.equal(filterArticles(BLOG_POSTS, "video", "").length, 6);
assert(filterArticles(BLOG_POSTS, "monster", "").some(p => p.id === 25));
assert(filterArticles(BLOG_POSTS, "monster", "").some(p => p.id === 13));
const personalPost = BLOG_POSTS.find((p) => p.id === 17);
assert.equal(personalPost.author, "陳麒舜 教練");
assert.equal(personalPost.videoId, "5FQyhSCKddQ");
for (const topic of ["senior", "beginner", "courses", "sport", "video"]) assert(matchesTopic(personalPost, topic));
for (const query of ["私人教練", "桃園一對一", "長者訓練"]) assert(filterArticles(BLOG_POSTS, "all", query).includes(personalPost));
assert(filterArticles(BLOG_POSTS, "senior", "呂承諺").some((p) => p.id === 15));
for (const post of BLOG_POSTS) assert(TOPICS.some((t) => t.id !== "all" && matchesTopic(post, t.id)), `Missing topic: ${post.id}`);
assert.equal(dailyArticle(BLOG_POSTS, new Date("2026-09-16T00:00:00+08:00")).id, dailyArticle(BLOG_POSTS, new Date("2026-09-16T23:59:59+08:00")).id);
assert.notEqual(dailyArticle(BLOG_POSTS, new Date("2026-09-16T15:59:59Z")).id, dailyArticle(BLOG_POSTS, new Date("2026-09-16T16:00:00Z")).id);
const cycle = Array.from({ length: BLOG_POSTS.length }, (_, i) => dailyArticle(BLOG_POSTS, new Date(Date.UTC(2026, 8, 16 + i))).id);
assert.equal(new Set(cycle).size, BLOG_POSTS.length);
assert.equal(new Set(BLOG_POSTS.map((p) => articlePath(p.id))).size, BLOG_POSTS.length);
for (const post of BLOG_POSTS) {
  const route = articlePath(post.id);
  const document = doc(route);
  assert.equal(document.querySelector("h1").textContent, post.title);
  assert.equal(document.querySelectorAll("title").length, 1);
  assert.equal(document.title, `${post.title}｜B.S 力線體`);
  assert.equal(document.querySelector('link[rel="canonical"]').href, origin + route);
  assert.equal(document.querySelector('meta[name="description"]').content, post.excerpt);
  assert(document.querySelector("#root").textContent.includes(post.author));
  assert(document.querySelector("#root").textContent.includes(new JSDOM(post.content).window.document.body.textContent.trim()));
  const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert(schemas.some((s) => s["@type"] === "Article" && s.headline === post.title));
  assert(fs.existsSync(path.join(root, "public", post.image)));
  assert(sitemap.includes(origin + route));
  assert.equal(resolvePage("/", `?article=${post.id}`).postId, post.id);
  assert(config.redirects.some((r) => r.has[0].key === "article" && r.has[0].value === String(post.id) && r.destination === route && r.permanent));
}
const home = doc("/");
assert.equal(home.querySelectorAll("h1").length, 1);
assert(home.querySelector("#home h1").textContent.includes("私人教練與小班團課"));
assert(home.querySelector('#home a[href="https://line.me/ti/p/~rockon12319"]'));
assert(home.querySelector('#home a[href="/#schedule"]'));
assert(home.querySelector('#home a[href="/#location"]'));
assert(home.querySelector('#home img[src="/yoyi.jpg"][alt]'));
const story = home.querySelector("#studio-story");
assert.equal(story.querySelectorAll("[data-story-step]").length, 3);
for (const href of ["/articles/taoyuan-beginner-group-strength-training", "/articles/strength-training-everyday-life-taoyuan", "/articles/senior-personal-strength-training"]) {
  assert(story.querySelector(`a[href="${href}"]`), href);
}
for (const img of story.querySelectorAll(".story-inline-photo img")) {
  assert(img.alt.length > 0);
  assert(fs.existsSync(path.join(root, "public", img.getAttribute("src"))));
}
assert(!story.classList.contains("story-enhanced"), "Static/no-JS story should remain readable");
assert.equal(home.querySelectorAll("#start-here .studio-path-card").length, 3);
assert(home.querySelector("#private-training"));
assert(home.querySelector("#weekly-schedule"));
assert.equal(home.querySelectorAll(".course-finder-options button").length, 3);
assert(home.querySelector('.course-finder-options button[aria-pressed="true"]'));
assert.equal(home.querySelectorAll("#training-notes .studio-editorial-card").length, 3);
assert(!home.querySelector('script[src*="cdn.tailwindcss.com"]'), "Compiled local stylesheet must not depend on a runtime CDN");
for (const post of BLOG_POSTS) {
  const relatedLinks = [...doc(articlePath(post.id)).querySelectorAll(".related-reads-grid a")];
  assert.equal(relatedLinks.length, 3);
  assert(relatedLinks.every((link) => link.getAttribute("href") !== articlePath(post.id)));
  assert(relatedLinks.every((link) => resolvePage(link.getAttribute("href")).view === "post"));
}
assert(doc(articlePath(5)).querySelector(`.related-reads-grid a[href="${articlePath(25)}"]`));


const expectedCoaches = {
  星期一: ["阿瑋教練"], 星期二: ["阿瑋教練"], 星期三: ["阿瑋教練"],
  星期四: ["麒舜教練", "麒舜教練"], 星期六: ["承諺教練"], 星期日: ["麒舜教練", "張立教練"],
};
for (const [day, coaches] of Object.entries(expectedCoaches)) {
  assert.deepEqual([...home.querySelectorAll(`[data-schedule-day="${day}"] [data-schedule-coach]`)].map((e) => e.textContent), coaches);
}
assert.equal(home.querySelectorAll('[data-schedule-coach]').length, 8);
const corporate = home.querySelector('[aria-label="企業班開班說明"]');
assert(corporate.textContent.includes('4 人以上可開班'));
assert(corporate.textContent.includes('開課時間可與教練討論'));
assert(corporate.textContent.includes('收費方式與團體課程相同'));
assert(home.querySelector('a[href="https://line.me/ti/p/~rockon12319"]').textContent.includes("LINE"));
assert.equal(home.querySelectorAll("details.coach-credentials").length, 5);
assert.equal(home.querySelectorAll(".coach-card .coach-profile-heading h3").length, 5);
assert.equal(home.querySelectorAll("details.coach-credentials[open]").length, 0);
for (const card of home.querySelectorAll(".coach-card")) {
  assert(card.querySelector("details.coach-credentials .coach-credentials-body"));
  assert(card.querySelector(".coach-booking a[href]"));
}
assert(home.querySelector(".coach-card .coach-highlight").textContent.length > 0);
const coachYan = [...home.querySelectorAll(".coach-card")].find((card) => card.querySelector("h3").textContent === "呂承諺");
assert(coachYan.textContent.includes("怪獸訓練：C級"));
assert(coachYan.querySelector('a[href="https://line.me/ti/p/~ian3457"]'));
const homeSectionOrder = [...home.querySelectorAll("main section[id]")].map((section) => section.id);
assert(homeSectionOrder.indexOf("schedule") < homeSectionOrder.indexOf("team"));
assert(homeSectionOrder.indexOf("team") < homeSectionOrder.indexOf("studio-story"));
assert(home.querySelector("#group-training").textContent.includes("桃園肌力團體班"));
assert(home.querySelector("#parking details figure img[src='/parking-route-wenzhong.png']"));
assert(home.querySelector(".about-more").textContent.includes("桃園格鬥與防身"));
for (const id of ["schedule", "weekly-schedule", "team", "location"]) {
  assert(home.querySelector(`.home-quick-links a[href="/#${id}"]`));
  assert(home.querySelector(`#${id}`));
}

assert(home.body.textContent.includes("週六 10:00–15:30"));
assert(home.body.textContent.includes("週日至週五 10:00–21:30"));
for (const review of ["DLg7R4qhPn5KZiLP9", "mpocbg7jvMqxMJg98", "jyNFeGhig8yB2fHK9"]) assert(home.querySelector(`a[href="https://maps.app.goo.gl/${review}"]`));
const hours = JSON.parse(home.querySelector('script[type="application/ld+json"]').textContent).openingHoursSpecification;
assert(hours.every((h) => h.opens === "10:00"));
assert(hours.some((h) => h.dayOfWeek === "Saturday" && h.closes === "15:30"));
const index = doc("/articles");
for (const post of BLOG_POSTS) assert(index.querySelector(`a[href="${articlePath(post.id)}"]`));
assert.equal(doc("/404").querySelector('meta[name="robots"]').content, "noindex, follow");
assert.equal(resolvePage("/articles/missing").view, "notfound");
assert(!sitemap.includes("?article="));

// Hydrate the actual generated HTML to detect server/client mismatches.
async function hydrationCheck(route) {
  const dom = new JSDOM(read(route), { url: origin + route, pretendToBeVisual: true });
  global.window = dom.window;
  global.document = dom.window.document;
  const errors = [];
  const { hydrateRoot } = require("react-dom/client");
  let app;
  await React.act(async () => {
    app = hydrateRoot(document.getElementById("root"), React.createElement(App), { onRecoverableError: (e) => errors.push(e.message) });
  });
  assert.deepEqual(errors, [], `Hydration failed: ${route}`);
  if (route === "/articles") {
    const visible = () => document.querySelectorAll('.article-tile:not([hidden])').length;
    assert.equal(visible(), 8);
    assert.equal(Number(document.querySelector('[data-daily-id]').dataset.dailyId), dailyArticle(BLOG_POSTS).id);
    const topicButton = (label) => [...document.querySelectorAll('.topic-grid button')].find((b) => b.textContent.startsWith(label));
    await React.act(async () => topicButton('怪獸訓練').click());
    assert.equal(visible(), filterArticles(BLOG_POSTS, 'monster', '').length);
    await React.act(async () => topicButton('上課影片').click());
    assert.equal(visible(), 6);
    await React.act(async () => topicButton('長輩與家屬').click());
    assert.equal(visible(), 8);
    await React.act(async () => topicButton('全部文章').click());
    await React.act(async () => document.querySelector('.library-more').click());
    assert.equal(visible(), 16);
    while (visible() < BLOG_POSTS.length) {
      const before = visible();
      const more = document.querySelector('.library-more');
      assert(more, 'Missing load-more button');
      await React.act(async () => more.click());
      assert(visible() > before, 'Load more did not reveal articles');
    }
    assert.equal(visible(), BLOG_POSTS.length);
    const search = document.querySelector('input');
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    await React.act(async () => { setValue.call(search, "阿瑋"); search.dispatchEvent(new window.Event("input", { bubbles: true })); });
    assert(document.querySelector('a[href="/articles/awei-strength-training"]'));
  }
  const videoPost = BLOG_POSTS.find((p) => articlePath(p.id) === route && p.videoId);
  if (videoPost) {
    assert.equal(document.querySelectorAll('.shorts-frame iframe').length, 0);
    assert(document.querySelector(`a[href="https://www.youtube.com/shorts/${videoPost.videoId}"]`));
    await React.act(async () => document.querySelector('.shorts-frame button').click());
    assert(document.querySelector('.shorts-frame iframe').src.includes(`/embed/${videoPost.videoId}`));
  }
  await React.act(async () => app.unmount());
  dom.window.close();
}
global.IS_REACT_ACT_ENVIRONMENT = true;
(async () => {
  for (const route of ["/", "/articles", ...BLOG_POSTS.map((p) => articlePath(p.id)), "/404"]) await hydrationCheck(route);
  console.log(`PASS: ${BLOG_POSTS.length} complete article pages, metadata, images, sitemap, permanent redirect mappings, booking, 5 expandable coach cards, 3 sourced reviews, opening hours, 404, and hydration of all ${BLOG_POSTS.length + 3} pages.`);
})().catch((error) => { console.error(error); process.exitCode = 1; });

