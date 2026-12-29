import React, { useState, useEffect } from "react";
import { articlePath, resolvePage } from "./routes";
import "./styles.css";
import ArticleLibrary, { ArticleVideo } from "./ArticleLibrary";
import StudioStory from "./StudioStory";
import { StartPaths, StudioEditorial, StudioHeading, MobileTrainingDock, CourseFinder, RelatedArticles } from "./StudioSections";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  ChevronDown,
  MessageCircle,
  CalendarCheck,
  Award,
  ArrowRight,
  Star,
  ExternalLink,
  BookOpen,
  Trophy,
  Activity,
  ArrowLeft,
  User,
  Clock,
  Tag,
  Sparkles,
  Share2,
  Check,
  Flower2,
  Car,
  Navigation,
  Footprints,
} from "lucide-react";

const SITE_URL = "https://www.bs-strength.com/";
const DEFAULT_TITLE = "桃園健身房與私人教練｜銀髮肌力訓練－B.S 力線體";
const DEFAULT_DESCRIPTION =
  "B.S 力線體位於桃園區壽星街，提供一對一私人教練、肌力與體能、銀髮族抗老化、泰拳散打 MMA 與運動按摩。價格透明，歡迎預約體驗。";
const DEFAULT_IMAGE = `${SITE_URL}yoyi.jpg`;

const updateMetaTag = (attribute, value, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${value}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
};

const updateCanonicalUrl = (url) => {
  let canonical = document.head.querySelector('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
};

const toAbsoluteUrl = (path) => new URL(path, SITE_URL).toString();

// Article content shared by the interactive site and static page generation.
export const BLOG_POSTS = [
  {
    id: 25,
    title: "怪獸訓練系統｜肌力訓練不只是為了好看，而是讓日常生活更輕鬆",
    excerpt: "在桃園 B.S 力線體，具備怪獸訓練 C 級肌力與體能教練認證的呂承諺，分享怪獸訓練系統如何透過深蹲、硬舉、肩推與負重行走，循序累積儲備力量，讓起身、搬重物與提菜更輕鬆。",
    date: "2026-12-28",
    author: "呂承諺 教練",
    category: "肌力訓練",
    tags: ["#怪獸訓練", "#怪獸訓練系統", "#怪獸C級", "#桃園肌力訓練", "#桃園健身工作室", "#長者肌力訓練"],
    image: "/chengyan-daily-strength.jpg",
    imageAlt: "桃園 B.S 力線體學員在深蹲架內練習槓鈴深蹲，教練在旁觀察",
    content: `
      <p>訓練不只是為了練出好看的身材，更是為了練出一個能適應生活環境的身體。</p><br/>
      <p>你是否發現，生活中一些原本很平常的小事，現在開始變得吃力了？</p><br/>
      <p>蹲下上廁所後需要扶著東西才能站起來、搬起地上的重物時覺得費力、想把東西放到高處卻沒有足夠的力量，甚至只是買完菜提著走回家，都比以前更容易疲累。</p><br/>
      <p>這些看似簡單的生活動作，其實都需要身體具備足夠的肌力、穩定性與動作控制能力。</p><br/>
      <p>我是桃園 B.S 力線體的<a href="/#team" class="text-orange-400 underline">呂承諺教練</a>，具備<strong>怪獸訓練 C 級肌力與體能教練認證</strong>。我想透過這篇文章分享，如何把怪獸訓練系統的理念，帶進每個人的日常生活。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🦍 怪獸訓練系統：讓每個人都有機會變得更強壯</h2>
      <p><a href="https://www.monstertraining.com.tw/brand-story/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">怪獸訓練</a>由何立安博士帶領，以科學化肌力與體能訓練為核心，重視透過長期、有計畫的訓練提升身體能力。對我來說，這套理念最有價值的地方，不只是幫助運動員突破成績，而是讓一般人、運動新手與長輩，都有機會變得更強壯。</p><br/>
      <p>在 B.S 力線體，我們以自由重量訓練為主，從學員目前能控制的動作與負荷開始，依能力逐步調整阻力、訓練量與休息。<strong>不是每堂課都要挑戰大重量，而是讓身體經過反覆練習與恢復，一點一點累積力量。</strong></p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏋️ 健身房裡的動作，其實每天都在使用</h2>
      <p>許多常見的肌力訓練動作，都能對應到我們日常生活中的需求：</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li><strong>深蹲：</strong>練習蹲下與站起的能力，應用在上廁所、起身及上下樓梯等動作。</li>
        <li><strong>硬舉：</strong>練習從地面拿起物品，讓身體學習如何協調出力。</li>
        <li><strong>肩推：</strong>累積上肢肌力與控制能力，應用在將物品放上高處的情境。</li>
        <li><strong>負重行走：</strong>訓練握力、軀幹穩定與負重移動的能力，就像提著採買的物品走回家。</li>
      </ul>
      <p>訓練並不需要完全模仿生活中的每一個動作，而是透過有計畫的練習，提升身體應付不同環境與負荷的能力。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💪 讓原本吃力的事情，變成有餘裕的事情</h2>
      <p>假設今天要提著五公斤的菜走回家，對於肌力不足的人來說，可能已經是一件相當費力的事。</p><br/>
      <p>但當肌力與負重行走能力逐漸提升，同樣五公斤的重量，就可能不再需要花費那麼多力氣去完成。</p><br/>
      <p>這正是怪獸訓練系統提到的<strong>「儲備力量」</strong>概念：當身體能發揮的力量提升，同一個任務占用的力量比例就可能下降。我們要練的不是只有今天剛好用得上的力量，而是面對未來不同生活挑戰時，還有多一點可以運用的餘裕。可參考<a href="https://www.monstertraining.com.tw/2017/02/01/4405/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">怪獸訓練：最大肌力與儲備力量</a>。</p><br/>
      <p><strong>生活中的重量不一定會變輕，但我們可以讓自己的身體變得更強壯。</strong></p><br/>
      <p>這也是肌力訓練的價值，尤其對中高齡族群而言，保有足夠的肌力，有助於維持日常活動能力與生活自主性。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 從現在的能力開始，為未來累積肌力</h2>
      <p>每個人的運動經驗、身體狀況與生活需求都不同，因此訓練不需要一開始就使用大重量。教練會依照個別能力，調整動作、阻力與難度，讓身體循序漸進地適應訓練。如果有持續疼痛、突然出現的活動困難或其他身體不適，建議先尋求醫療專業評估。</p><br/>
      <p>我們希望透過訓練，讓你不只在健身房裡變強，也能在生活中感受到力量帶來的改變。</p><br/>
      <p><strong>練出肌力，是為了讓自己有能力過想要的生活。</strong></p><br/>
      <p>📍 B.S 力線體｜桃園肌力與體能訓練工作室</p><br/>
      <p>如果你在桃園想找具有怪獸訓練背景的肌力教練，無論是剛開始運動、希望改善日常活動能力，還是想陪長輩一起變得更有力，都歡迎與承諺教練討論適合自己的課程。<a href="/articles/senior-personal-strength-training" class="text-orange-400 underline">認識長者一對一肌力訓練</a>｜<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">LINE 諮詢</a></p><br/>
      <p class="text-sm text-gray-400">延伸參考：<a href="https://www.nia.nih.gov/health/exercise-and-physical-activity/three-types-exercise-can-improve-your-health-and-physical" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">美國國家老化研究院：運動與日常活動能力</a></p>
    `,
  },
  {
    id: 24,
    title: "成人突然倒下，何時要做 CPR、用 AED？桃園 B.S 力線體教練演練紀錄",
    excerpt: "B.S 力線體團隊用演練影片和兩張圖卡，說明成人無反應時如何打 119、辨認異常喘息、開始胸外按壓及使用 AED。陪爸媽來桃園上銀髮肌力課，也可以先認識館內的 AED。",
    date: "2026-12-02",
    author: "B.S力線體團隊",
    category: "訓練環境與急救",
    tags: ["#成人CPR", "#AED", "#桃園健身房", "#長者肌力訓練"],
    image: "/studio-aed.jpg",
    imageAlt: "B.S 力線體館內的 AED 設備櫃、紅色心形閃電標示及急救流程海報",
    videoId: "mabam9wnmYw",
    videoPosterFit: "contain",
    videoCaption: "這次換教練當學生，一起練習呼救分工、胸外按壓和操作 AED。",
    content: `
      <p>「你幫忙打 119、開擴音，你去拿 AED！」🚑 這次在 B.S 力線體，換教練們當學生。我們輪流練胸外按壓，也練習看著一位夥伴，把任務明確交給他。萬一有人突然倒下，一個人可以留在身邊施救，同時有人接通 119、有人把設備帶過來。</p><br/>
      <p><strong>成人叫不醒，而且沒有正常呼吸，或只剩偶爾抽氣般的喘息，就要立即開始胸外按壓。請旁人打 119、拿 AED，不用等設備到場才按壓。</strong>以下兩張圖卡，讓你跟家人一起記住當下能做的事。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📞 有人倒下，怎麼判斷要不要求救？</h2>
      <p>先看周圍是否安全，再靠近、輕拍對方雙肩，大聲呼喚。<strong>沒有反應就求救</strong>。指定旁人打 119、開擴音，再請另一人拿 AED。若只有你和手機，就自己打 119 開擴音，留在患者身旁，照派遣員指示做。</p><br/>
      <p>迅速看胸口有沒有規律起伏，判斷呼吸最多用 10 秒。若叫不醒但仍有正常呼吸，留在身旁，持續觀察並等候救護人員。若沒有正常呼吸，或只有斷斷續續的喘息，立即按壓；拿不準時，直接向 119 描述你看到的樣子。</p>
      <figure class="my-6"><a href="/adult-cpr-call-119.png"><img src="/adult-cpr-call-119.png" width="1080" height="1920" loading="lazy" alt="成人急救圖卡一：先確認環境安全、拍肩呼喚，無反應就打 119 開擴音，請人拿 AED 並確認呼吸。" style="display:block;width:100%;max-width:480px;height:auto;margin:auto" /></a><figcaption class="mt-2 text-center text-gray-300">圖一｜確認反應、呼救、看呼吸。點圖可看大圖。</figcaption></figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">❤️ 成人胸外按壓，手要放哪裡？</h2>
      <p>讓患者仰躺在平坦堅硬的表面，跪在身旁。一手掌根放在<strong>胸部中央、胸骨下半部</strong>，另一手疊上。肩膀對準雙手，手肘伸直，垂直向下按。成人每分鐘按 <strong>100～120 下，深約 5～6 公分</strong>。每一下都讓胸口完全回彈，盡量縮短中斷時間。</p><br/>
      <p>若不熟悉人工呼吸，可以持續做胸外按壓。若旁邊有人會按壓，可以約每兩分鐘迅速換手。打電話的人保持擴音，讓施救者聽得到 119 的指示。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">⚡ AED 拿來了，下一步怎麼做？</h2>
      <p>AED 是自動體外心臟電擊去顫器。到場就開機，露出患者胸部，依電極貼片上的圖示貼好。有兩人時，一人操作 AED，另一人盡量持續按壓。聽到「分析心律」時，大聲提醒大家離開，確認沒有人碰到患者。</p><br/>
      <p>若 AED 建議電擊，確認所有人都離開患者後，依機器語音操作。<strong>電擊完成，或機器提示不需電擊，都要立即恢復按壓</strong>，繼續聽從提示，直到患者恢復正常呼吸或救護人員接手。恢復正常呼吸後仍要守在身邊觀察，讓貼片留在原位。</p>
      <figure class="my-6"><a href="/adult-cpr-use-aed.png"><img src="/adult-cpr-use-aed.png" width="1080" height="1920" loading="lazy" alt="成人急救圖卡二：無反應且無正常呼吸時按壓胸部中央；AED 分析與電擊時所有人離開，之後依提示立即恢復按壓。" style="display:block;width:100%;max-width:480px;height:auto;margin:auto" /></a><figcaption class="mt-2 text-center text-gray-300">圖二｜胸外按壓與 AED 操作。點圖可看大圖。</figcaption></figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 陪爸媽來做長者肌力訓練，先一起認識環境</h2>
      <p><strong>B.S 力線體室內設有 AED。</strong>第一次陪爸媽來，可以請教練帶你認一認照片裡的紅色 AED 標誌和設備櫃。到時若由你負責打 119，可以直接報「桃園市桃園區壽星街 60 號」，再告訴派遣員患者有沒有反應、呼吸看起來如何。</p><br/>
      <p>平常上課，我們看的是長輩能不能穩穩站起來、今天的重量是否合適。練習急救，則是希望需要幫忙的時候，每個人都知道自己能做哪一步。想先看看爸媽實際會怎麼練，可以看<a class="text-orange-300 underline" href="/articles/senior-personal-strength-training">長者一對一訓練影片</a>。若正在安排第一次體驗，也歡迎<a class="text-orange-300 underline" href="https://line.me/ti/p/~rockon12319">加 LINE 詢問長者訓練</a>。🤝</p><br/>
      <p>本文整理成人民眾急救流程。現場請依 119 派遣員及 AED 語音指示操作。想練熟手的位置和力道，建議參加有假人實作的急救課程。</p>
      <p class="mt-4"><a class="text-orange-300 underline" href="https://dep.mohw.gov.tw/doma/dl-13882-22bd0839-e9ad-45b6-8665-1bdd2344446a.html">衛生福利部｜民眾版心肺復甦術參考指引</a> · <a class="text-orange-300 underline" href="https://www.nfa.gov.tw/cht/index.php?article_id=905&amp;code=list&amp;flag=detail&amp;ids=21">內政部消防署｜民眾版成人心肺復甦術</a></p>
    `,
  },
  {
    id: 23,
    title: "長輩每天蛋白質吃夠了嗎？雞蛋、清淡飲食迷思與外食份量表",
    excerpt: "呂承諺教練整理長者蛋白質攝取量、雞蛋與膽固醇觀念，以及雞胸肉、無糖豆漿、便當主菜的蛋白質份量表。從三餐吃得夠到循序漸進的肌力訓練，陪長輩與家屬建立有力氣的生活。",
    date: "2026-11-29",
    author: "呂承諺 教練",
    category: "長者飲食與肌力",
    tags: ["#長者蛋白質", "#銀髮族訓練", "#蛋白質食物", "#桃園肌力訓練"],
    image: "/senior-protein-meal.webp",
    imageAlt: "雞蛋、魚肉、雞肉、豆腐與毛豆等蛋白質食物示意，並非單餐建議份量",
    content: `
      <p>「我每天都有吃蛋，應該夠了吧？」「爸媽吃得很清淡，怎麼還是沒力氣？」🥚</p><br/>
      <p>我是 B.S 力線體的呂承諺教練。陪長輩練習坐下站起、提東西和上階梯時，我們除了關心動作，也會提醒大家看看三餐：<strong>有沒有吃到豆、魚、蛋、肉或乳品？整天的食物量夠不夠？</strong>吃得清淡可以很健康，但如果只剩稀飯、麵條和少量青菜，就需要留意營養是否足夠。</p><br/>
      <p>這篇把長者蛋白質攝取量、雞蛋迷思與常見外食份量整理在一起。你可以和爸媽一起看，從下一餐與一次合適的活動開始，慢慢為生活累積力氣。🌱</p>
      <p class="text-sm text-gray-400 my-4">本文圖片為飲食情境示意，並非學員紀錄，也不是單餐建議份量。本文提供一般營養教育；疾病相關飲食與個人需求請由醫師、營養師評估。</p>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📋 長輩一天需要多少蛋白質？先看年齡與健康狀況</h2>
      <p>依國民健康署《國人膳食營養素參考攝取量》第八版，一般健康成人 19～70 歲，每日蛋白質建議量為<strong>每公斤體重 1.1 公克</strong>；71 歲以上為<strong>每公斤體重 1.2 公克</strong>。</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li>60 公斤、19～70 歲的健康成人：60 × 1.1＝約 <strong>66 公克／日</strong>。</li>
        <li>60 公斤、71 歲以上的健康長者：60 × 1.2＝約 <strong>72 公克／日</strong>。</li>
      </ul>
      <p>這是一般健康族群的參考建議，並非每個人都適用的最低門檻。規律訓練、正在減重或生病恢復中的需求可能不同，不必直接套用健身選手的高蛋白數字。</p><br/>
      <p><strong>有慢性腎臟病、腎功能異常、正在透析，或醫師已交代飲食限制的長輩，請先確認個別目標。</strong>不同病況的需求可能相反，不適合自行增加蛋白粉或大量肉類。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🥚 一天兩顆蛋，蛋白質就夠了嗎？</h2>
      <p>一般大小的雞蛋，一顆約有 6～7 公克蛋白質；兩顆約 12～14 公克。以剛才 60 公斤成人的 66 公克參考量來看，兩顆蛋還不到四分之一。<strong>有吃蛋很好，但還要把其他餐的來源一起算進來。</strong></p><br/>
      <p>例如早餐有蛋，中午仍可以搭配魚、豆腐或肉類；晚餐也別只剩白飯和青菜。乳品、全穀雜糧等食物也提供部分蛋白質，整天的總量不是只計算肉和蛋。</p>
      <figure class="my-8"><img src="/protein-food-variety.webp" alt="雞蛋與魚肉、雞胸肉、豆腐等多元蛋白質來源的飲食示意" width="1368" height="768" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px" /><figcaption class="text-sm text-gray-400 mt-3">蛋白質來源可以輪流搭配；圖中食物不代表一次要全部吃完。</figcaption></figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🫀 吃蛋會讓膽固醇過高嗎？別只盯著一顆蛋</h2>
      <p>蛋黃含膽固醇，但血脂也受到整體飲食、遺傳與健康狀況影響。<strong>不能因為身體會自行製造膽固醇，就認為飲食中的膽固醇完全沒有影響。</strong>改善飲食時，也要留意飽和脂肪與整體食物搭配。</p><br/>
      <p>美國心臟協會的科學建議指出，一般健康者可把每天一顆全蛋納入健康飲食；長者能吃多少，仍須考量血脂與健康狀況。有高血脂、糖尿病或心血管疾病相關風險者，請和醫師、營養師討論，不要把「蛋有營養」理解成越多越好。</p><br/>
      <p>想補蛋白質，也可以輪流選豆製品、魚肉與較瘦的肉類，不必全靠雞蛋。水煮、蒸煮等料理方式，通常也較容易掌握額外加入的油脂。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🍱 常見外食蛋白質份量對照表</h2>
      <p><strong>食物重量不等於蛋白質重量。</strong>下表是方便估算的參考，並非每個品牌與店家的檢驗值；包裝食品以手上產品的營養標示為準，便當則會受主菜大小與料理方式影響。</p>
      <div style="overflow-x:auto;margin:20px 0;border:1px solid #525252;border-radius:12px">
        <table style="width:100%;border-collapse:collapse;text-align:left;font-size:16px;line-height:1.7">
          <caption style="padding:12px;text-align:left;font-weight:bold">每份食物大約提供多少蛋白質？</caption>
          <thead><tr style="background:#303030"><th scope="col" style="padding:12px">食物與份量</th><th scope="col" style="padding:12px">蛋白質</th><th scope="col" style="padding:12px">怎麼看</th></tr></thead>
          <tbody>
            <tr><th scope="row" style="padding:12px">超商即食雞胸肉<br/>一包約 100 公克</th><td style="padding:12px">約 20～25 公克</td><td style="padding:12px">估算值；調味與含水量不同，請看整包標示。</td></tr>
            <tr style="background:#262626"><th scope="row" style="padding:12px">無糖豆漿<br/>約 190 毫升</th><td style="padding:12px">約 7 公克</td><td style="padding:12px">食物代換參考；濃度與品牌會影響含量。</td></tr>
            <tr><th scope="row" style="padding:12px">無糖豆漿<br/>約 375 毫升</th><td style="padding:12px">約 14 公克</td><td style="padding:12px">以上列濃度換算；高蛋白配方另看標示。</td></tr>
            <tr style="background:#262626"><th scope="row" style="padding:12px">茶葉蛋／水煮蛋<br/>一般大小 1 顆</th><td style="padding:12px">約 6～7 公克</td><td style="padding:12px">蛋的大小不同；茶葉蛋也要留意鈉。</td></tr>
            <tr><th scope="row" style="padding:12px">便當魚肉／瘦肉主菜<br/>熟的可食部約 90～100 公克</th><td style="padding:12px">約 20～25 公克</td><td style="padding:12px">不含骨頭、厚粉衣與醬汁；不是整盒便當的總量。</td></tr>
          </tbody>
        </table>
      </div>
      <p class="text-sm text-gray-400">估算依食物代換概念：豆魚蛋肉類一份約 7 公克蛋白質，肉類熟重約 30～35 公克。雞胸肉與便當數字為概略區間，並非特定超商品牌數值。</p><br/>
      <p>買超商食品時，先找「<strong>本包裝含幾份</strong>」。例如每份蛋白質 12 公克、整包有 2 份，吃完整包才是 24 公克。豆漿若標示每 100 毫升 3.6 公克，喝 375 毫升就是約 13.5 公克。這些是讀標示的算例，實際請照包裝計算。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🥣 清淡飲食不是問題，少到吃不夠才需要調整</h2>
      <p>少油、少鹽可以和均衡飲食並存。如果早餐是稀飯配醬瓜，可以試著加蒸蛋或豆腐；午餐吃麵，搭配魚肉、瘦肉或豆製品；晚餐保留主食與蔬菜，也別忘記蛋白質來源。</p><br/>
      <p>牙口不好時，可選魚肉、嫩豆腐、蒸蛋、煮軟的絞肉等容易咀嚼的料理。豆漿也能提供蛋白質，但不能直接當成牛奶的等量鈣質替代品。若喝水或進食經常嗆咳，請先評估吞嚥狀況，不要只把食物打碎就當作安全。</p><br/>
      <p>可以把蛋白質食物分配到三餐，減少「早餐幾乎沒有、晚上一次補很多」的情形。同時吃夠總熱量，保留全穀雜糧、蔬果與適量油脂，不必把整餐都換成肉。</p>
      <figure class="my-8"><img src="/senior-balanced-meal.webp" alt="長者一起享用包含主食、蔬菜及蛋白質食物的共餐情境示意" width="1368" height="768" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px" /><figcaption class="text-sm text-gray-400 mt-3">和家人一起檢視三餐，比只要求長輩「多吃一點」更具體。人物與餐點為情境示意。</figcaption></figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💪 想維持肌力或減脂，也要把吃與動一起安排</h2>
      <p>長期營養不足可能影響肌肉與身體功能，但肌少症與疲勞的原因不只有蛋白質不足。<strong>如果長輩體重不明原因下降、走路明顯變慢或持續無力，應先就醫評估，別只靠多吃蛋處理。</strong></p><br/>
      <p>需要減重的人，也不建議只吃青菜水果。足夠蛋白質搭配適當肌力訓練，有助於減重時維持肌肉；但仍要看總熱量與整體飲食，不能保證只減脂肪，更不是蛋白質吃再多都不會胖。長輩是否需要減重，尤其應先確認營養與健康狀況。</p><br/>
      <p>訓練可以從能控制的坐站、推、拉與行走開始，再依能力逐步調整。不是吃了蛋白質就一定長肌肉，也不需要一開始就扛很重；讓飲食與活動成為能持續的日常，才是我們想陪你建立的習慣。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 桃園銀髮族訓練：陪爸媽從合適的第一步開始</h2>
      <p>你可以先和爸媽做兩件事：記下兩三天實際吃了什麼，以及最想改善的生活活動，例如起身、提菜或上樓梯。飲食需求交由營養師協助確認；我們的教練則會依身體狀況與訓練經驗，討論適合的肌力練習。</p><br/>
      <p>還不熟悉訓練，可以先閱讀<a href="/articles/senior-home-leg-strength-exercises" class="text-orange-400 underline">長輩居家練腿的三個動作</a>，或看看<a href="/articles/senior-personal-strength-training" class="text-orange-400 underline">長者私人一對一訓練怎麼開始</a>。我們位於桃園的健身工作室，也歡迎子女陪爸媽一起詢問。</p><br/>
      <p><strong>團體課程限 65 歲以下，超過 65 歲請洽私人一對一訓練。</strong>可先查看<a href="/#schedule" class="text-orange-400 underline">課程方式與費用</a>，再確認交通與時間是否方便。</p><br/>
      <p>💬 <a href="https://line.me/ti/p/~rockon12319" class="text-orange-400 underline">加入 LINE，私訊「長輩訓練」</a><br/>請傳送想體驗的課程、年齡、居住地區與方便時段，教練會協助確認適合的課程。<br/>📍 B.S 力線體｜桃園市桃園區壽星街 60 號<br/>☎️ <a href="tel:0936624385" class="text-orange-400 underline">0936-624-385</a>｜<a href="/#location" class="text-orange-400 underline">地址與交通資訊</a></p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">參考資料</h2>
      <ul class="list-disc list-inside space-y-3 my-4 text-sm text-gray-400">
        <li><a href="https://health99.hpa.gov.tw/storage/files/materials/22384.pdf" target="_blank" rel="noopener noreferrer" class="underline">國民健康署：國人膳食營養素參考攝取量第八版</a>（蛋白質建議量）。</li>
        <li><a href="https://www.hpa.gov.tw/Pages/Detail.aspx?nodeid=127&amp;pid=13140" target="_blank" rel="noopener noreferrer" class="underline">國民健康署：長者蛋白質攝取與腎功能提醒</a>。</li>
        <li><a href="https://professional.heart.org/en/science-news/dietary-cholesterol-and-cardiovascular-risk/top-things-to-know" target="_blank" rel="noopener noreferrer" class="underline">美國心臟協會：膳食膽固醇與心血管風險科學建議</a>。</li>
        <li><a href="https://health3.ntuh.gov.tw/News_PDF_Content/136/1509" target="_blank" rel="noopener noreferrer" class="underline">臺大醫院：認識蛋白質及食物份量代換</a>（食物份量估算）。</li>
      </ul>
    `,
  },
  {
    id: 22,
    title: "肌力與體能不只練槓鈴：從爆發力訓練到運動專項轉換",
    excerpt: "桃園 B.S 力線體陳麒舜教練用現場影片分享肌力與體能怎麼練。從負重行走、藥球砸地、跳箱到能量系統訓練，看看如何依目標選動作，把力量用在球場起步、爬坡和提菜回家。",
    date: "2026-11-16",
    author: "陳麒舜 教練",
    category: "肌力與體能",
    tags: ["#桃園健身房", "#肌力與體能", "#運動表現", "#爆發力訓練"],
    image: "/strength-in-motion-cover.jpg",
    imageAlt: "B.S 力線體訓練現場，學員雙手撐在軟箱上，旁人扶穩箱體",
    videoId: "MbjALzE8a7A",
    videoPosterFit: "contain",
    videoCaption: "練出來的力量，可以用在哪裡？一起看看 B.S 力線體的訓練現場。",
    content: `
      <p>練出來的力量，你最想用在哪裡？💪 是提著兩袋菜走回家，還是打球到了下半場，腳步依然跟得上？</p><br/>
      <p>我是 B.S 力線體的陳麒舜教練。槓鈴可以幫我們打下肌力基礎。如果目標是搶到球場上的第一步，我還會安排短時間快速出力的練習；如果希望提著東西走得更穩，我會讓學員拿起重量，實際走上一段。選哪個動作，要從你打算怎麼用這股力量開始。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏋️ 負重行走，練的是帶著重量也能走穩</h2>
      <p>在工作室，槓鈴只是工具之一。拿起重量站在原地，和帶著它往前走，感覺很不一樣。每跨一步，重心都要從一隻腳移到另一隻腳。做負重行走時，我會看身體有沒有被重物拉歪、轉彎時能不能維持步伐。如果剛走幾步就得趕著把重量放下，這趟可以拿輕一點，先把路走穩。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💥 藥球砸地與跳箱，練習在短時間內出力</h2>
      <p>平常做藥球砸地，我練的是讓腳、軀幹和雙手一起出力，把球快速送向地面。做跳箱時，則要在短時間內蹬地起跳，落下時還能站穩。我會選能控制落地的箱高，讓每一次都能專心練起跳。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏀 專項轉換，讓爆發力用在需要的方向和時機</h2>
      <p>以籃球為例，雙腳能快速蹬地是起點。搶籃板時還得看球的落點、移到合適的位置，再抓準時機起跳。所以練完跳箱，回到球場還要練移位後起跳、接球和落地。換成我熟悉的格鬥，在靶前就會把蹬地出力和跨步、轉身、出拳接起來。這就是<strong>專項轉換</strong>：依照運動裡真正要完成的任務，練習把力量用出來。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏃 能量系統訓練，連休多久都跟目標有關</h2>
      <p>能出力，也要能一趟接一趟地動。想在球場上反覆加速，我會把練習拆成短段，觀察休息後的下一趟，腳步是否還俐落。想跟家人爬一段長坡，則可以先找能持續的步速，逐步延長行走時間。安排能量系統訓練時，跑多快、持續多久、兩趟之間休多久，都要回頭看你想應付的是哪一種活動。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🛍️ 家裡的長輩想提菜、上階梯，可以怎麼練？</h2>
      <p>如果長輩最想自己從市場走回家，我會先問：「哪一段最吃力？是把袋子提起來、走一段路，還是回家門口那一階？」同樣是買菜，答案不同，練習也不同。能穩定行走的人，可以從輕袋、短距離的負重行走開始。若是上階較費力，就和教練從有固定扶手的低階練起，踩穩、站上去，再控制著走下來。</p><br/>
      <p>影片裡的跳箱是訓練現場的一種選擇。長輩的練習高度、支撐與速度，需要配合當下的平衡和力量。家人也可以一起看<a href="/articles/senior-home-leg-strength-exercises" class="text-orange-400 underline">長輩居家練腿的三個動作示範</a>，從生活中最想做得更輕鬆的那件事開始。🌱</p><br/>
      <p>你想為哪件事練體能？如果你正在桃園找肌力與體能訓練，歡迎<a href="https://line.me/ti/p/~rockon12319" class="text-orange-400 underline">透過 LINE 私訊「體能」</a>，告訴我你想在球場上加速切入，還是想陪家人走完一段坡。我們一起聊聊，第一堂課可以從哪裡開始。🦍</p>
      <p>📍 B.S 力線體｜桃園市桃園區壽星街 60 號</p>
    `,
  },
  {
    id: 21,
    title: "從健力比賽經驗談漸進式訓練：穩扎穩打，比急著加重更重要",
    excerpt: "有泰拳國家代表選手、健力比賽與長期訓練經驗的陳麒智教練，分享週期化訓練與漸進式訓練的觀念。從新手到長輩，如何依能力調整難度、安排恢復？給正在找桃園重量訓練與私人教練的你，一個穩定累積肌力的方向。",
    date: "2026-10-23",
    author: "陳麒智 教練",
    category: "肌力訓練觀念",
    tags: ["#健力比賽經驗", "#漸進式訓練", "#週期化訓練", "#桃園重量訓練"],
    image: "/qizhi-powerlifting-squat.jpg",
    imageAlt: "陳麒智教練於健力比賽中準備槓鈴深蹲，分享長期訓練與漸進式訓練心得",
    content: `
      <p>「想變強，是不是每次都要比上次更重？」🏋️</p><br/>
      <p><strong>不需要每堂課都加重量，也不是練到最累，才算認真。</strong>我更在意的是：這次的安排適不適合現在的自己？動作能不能控制？練完之後，有沒有恢復到能好好完成下一次訓練？</p><br/>
      <p>我是 B.S 力線體的陳麒智教練。有泰拳國家代表選手的經歷，也持續投入自己的健力訓練、參加健力比賽。從格鬥到槓鈴，我學到很重要的一件事：<strong>真正能累積下來的進步，往往來自有計畫地練習，而不是每次都硬拚。</strong>🌱</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🥊 從泰拳國家代表選手，到健力比賽與長期訓練</h2>
      <p>我的參賽經歷包含：</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li>2013 海峽兩岸暨港澳地區泰拳邀請賽，擔任國家代表選手，獲得第四名。</li>
        <li>2022 總統盃單項臥舉銅牌。</li>
        <li>2023 新北市出力館盃單項臥舉銅牌。</li>
      </ul>
      <p>健力以深蹲、臥舉、硬舉三個項目為核心，也有單項賽事；上面列出的兩面銅牌，都是<strong>單項臥舉</strong>的成績。這篇想分享的是我自己的健力訓練與參賽心得，以及能帶回一般肌力訓練的觀念，不是要大家照著比賽選手的重量或課表練。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📒 週期化訓練，讓努力有方向，也讓恢復有位置</h2>
      <p>我對自己的訓練很認真，也重視按計畫執行週期化訓練。簡單說，就是把不同階段的目標、訓練量、強度與休息安排好，並依實際狀態調整，而不是每天到場後才決定要挑戰多重。</p><br/>
      <p><strong>有計畫，不等於不能調整。</strong>睡不好、疲勞累積，或當天動作狀態不理想，都需要納入判斷。適時降低難度、把動作練穩，也是訓練的一部分，不代表不夠努力。</p><br/>
      <p>不過，一般新手不需要一開始就使用複雜的週期化課表。先建立能持續的頻率、學會基本動作，並記錄自己的反應，通常比追求很華麗的安排更實際。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 漸進式訓練是什麼？不只是把槓片越加越多</h2>
      <p>身體會對適當的訓練刺激產生適應；當原本的安排已能穩定完成，再逐步調整挑戰，有助於繼續累積能力。這就是常聽到的<strong>漸進式超負荷</strong>觀念。但「漸進」的前提，是先看清楚自己的起點。</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li><strong>先穩定：</strong>從能控制的重量與活動幅度開始，把動作學清楚。</li>
        <li><strong>再觀察：</strong>記錄完成情形、出力感受，以及之後的疲勞與恢復。</li>
        <li><strong>小幅調整：</strong>準備好之後，再與教練討論增加次數、重量或動作難度，不必一次全部增加。</li>
      </ul>
      <p>同一個重量做得更穩、原本需要協助的動作能更自主完成，也都是值得記下來的進步。不是只有槓鈴上的數字變大，才叫變強。</p><br/>
      <figure class="my-8">
        <img src="/qizhi-powerlifting-deadlift.jpg" alt="陳麒智教練於健力比賽中完成硬舉，呈現個人長期健力訓練與參賽經驗" width="1200" height="1800" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;max-height:85vh;object-fit:contain;border-radius:16px;background:#171717" />
        <figcaption class="text-sm text-gray-400 mt-3">麒智教練的健力比賽紀錄。比賽重量是個人長期準備的結果，不是新手或長輩需要模仿的訓練起點。</figcaption>
      </figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🪑 新手與長輩，也需要循序漸進，但起點不會一樣</h2>
      <p>對第一次接觸重量訓練的人來說，可能先學會穩定蹲起、推、拉，再逐步加入合適的阻力。對長輩來說，從較高的穩固椅子坐下再站起、必要時使用固定扶手，也可能是很有意義的起點。</p><br/>
      <p><strong>同樣叫深蹲，不代表每個人都要蹲一樣深、拿一樣重。</strong>年齡之外，過去活動習慣、肌力、平衡、健康狀況和恢復能力，都會影響安排。不要把「別人做得到」當成自己今天一定要完成的標準。</p><br/>
      <p>想了解居家練習，可以接著看<a href="/articles/senior-home-leg-strength-exercises" class="text-orange-400 underline">長輩居家練腿的 3 個動作與注意事項</a>；準備第一次到工作室上課，則可先閱讀<a href="/articles/taoyuan-beginner-first-strength-class" class="text-orange-400 underline">新手第一次肌力訓練怎麼開始</a>。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">⚠️ 穩扎穩打，是管理風險，不是保證不受傷</h2>
      <p>一下增加太多重量、次數與頻率，或疲勞時仍反覆硬撐，可能讓身體負擔超出當下能承受的程度，影響動作品質與後續訓練。<strong>循序漸進、適當恢復與個別調整，有助於管理訓練風險，但不能保證完全不受傷。</strong></p><br/>
      <p>也不是沒有複雜課表就一定會受傷，或某一次表現下降就代表退步。先了解原因、調整安排，比急著用更重的重量證明自己更重要。</p><br/>
      <p>如果訓練時出現疼痛、頭暈、胸部不適或明顯站不穩，請先停止；有持續或不明原因的症狀，應先請醫療專業人員評估。不要把疼痛當成必須忍過去的進步門檻。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💪 桃園重量訓練：從自己的起點，練出能持續的肌力</h2>
      <p>不管目標是日常活動更有力、重新建立運動習慣，還是想把一般肌力基礎練好，都不需要先拿出比賽成績才能開始。找到適合自己的安排，按部就班地做，讓進步能一直累積下去。</p><br/>
      <p>正在找桃園私人教練或桃園肌力訓練課程，可以先看看我們的<a href="/#team" class="text-orange-400 underline">教練介紹</a>與<a href="/#schedule" class="text-orange-400 underline">課程方式及費用</a>，再透過 LINE 告訴我們你的訓練經驗、目標與方便時段，由教練協助確認合適的起點。</p><br/>
      <p>替爸媽詢問也很歡迎。<strong>團體課程限 65 歲以下，超過 65 歲請洽私人一對一訓練。</strong>我們會依個別狀況討論安排，不要求長輩跟上別人的進度。</p><br/>
      <p>📍 B.S 力線體｜桃園市桃園區壽星街 60 號<br/>來上課前，也請先確認交通與時段是否方便。<br/>💬 <a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加入 LINE，詢問適合自己的肌力訓練</a></p><br/>
      <p class="text-sm text-gray-400">延伸參考：<a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener noreferrer" class="underline">ACSM 2026 阻力訓練指引更新</a>強調規律參與與個別化安排；一般健康成人不必依賴複雜週期化才能獲益。本文為一般訓練觀念分享，不能取代個別醫療評估或適合個人的運動處方。</p>
    `,
  },
  {
    id: 20,
    title: "長輩居家練腿怎麼做？3 個下肢肌力訓練動作與影片示範",
    excerpt: "長輩在家想練腿，可以從哪裡開始？陳麒舜教練以影片介紹椅子坐站、扶握深蹲與登階，說明銀髮族居家訓練的支撐選擇、難度調整與注意事項，陪長輩及家屬找到合適的下肢肌力訓練起點。",
    date: "2026-10-19",
    author: "陳麒舜 教練",
    category: "銀髮族居家訓練",
    tags: ["#銀髮族訓練", "#長輩居家訓練", "#下肢肌力訓練", "#桃園肌力訓練"],
    image: "/senior-home-leg-training-video.jpg",
    imageAlt: "B.S 力線體長輩居家訓練影片封面：椅子坐站、扶握深蹲、登階三個動作",
    videoId: "r3cwP0ZZR1c",
    videoPosterFit: "cover",
    videoCaption: "長輩居家練腿示範：椅子坐站、扶握深蹲與登階。影片中的蹲深與箱高是示範，居家請依能力調整，登階先選低、穩固且有扶手的階面。",
    content: `
      <p>「想讓爸媽在家動一動，可是除了散步，還能做什麼？」🦵🏠</p><br/>
      <p><strong>長輩居家練腿，可以先認識每天都用得到的動作：坐下再站起、扶著支撐物蹲起，以及踏上低階。</strong>不需要一開始就拿很重，也不必和影片中的教練做得一模一樣。</p><br/>
      <p>我是 B.S 力線體的陳麒舜教練。這支影片整理了 3 個下肢肌力訓練動作；本文再補上居家怎麼選支撐、怎麼降低難度，以及什麼時候適合先找人協助。可以先收藏，也和家中長輩一起看。🌱</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🪑 ① 箱上蹲／椅子坐站：從坐下、站起來開始</h2>
      <p>影片用箱子示範「坐下再站起來」，也提供側面角度，方便觀察身體移動。在家可先選<strong>不會滑動、沒有輪子、座面穩固的椅子</strong>，確認椅高能讓雙腳踩穩地面；必要時將椅背靠牆，避免向後移動。</p>
      <ol class="list-decimal list-inside space-y-3 my-4">
        <li>站在椅子前，雙腳踩穩，確認身後就是座面。</li>
        <li>屁股往後移、慢慢彎曲髖部與膝蓋，輕輕坐下，不要直接往後跌坐。</li>
        <li>準備起身時，身體自然前傾，雙腳穩定出力，站起時吐氣，再慢慢坐回。</li>
      </ol>
      <p><strong>如果站不起來，不要勉強反覆嘗試。</strong>可先與教練討論較高且穩固的座面、固定扶手或適當協助；家人若不熟悉扶持方式，先請專業人員示範。想看更詳細的入門說明，可以閱讀<a href="/articles/senior-home-chair-stand-training" class="text-orange-400 underline">長者居家椅子坐站訓練</a>。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🤝 ② 扶握深蹲：扶穩之後，練習自己能控制的幅度</h2>
      <p>對於蹲下時比較沒信心的人，扶握可以提供支撐。但重點是<strong>支撐物真的固定、牢靠，不會被你拉動或拉倒</strong>。活動式餐椅、帶輪家具或不穩的門把，都不適合隨手拿來扶。</p>
      <ol class="list-decimal list-inside space-y-3 my-4">
        <li>面向固定支撐物，先扶好，雙腳踩穩。</li>
        <li>慢慢彎曲髖部與膝蓋，下降到自己仍能控制、沒有疼痛的位置。</li>
        <li>保持扶穩，慢慢站回來，過程自然呼吸。</li>
      </ol>
      <p><strong>蹲不深沒關係，不用追求和教練一樣低。</strong>可以先練很小的幅度；如果需要用手猛拉、身體明顯搖晃，或膝蓋開始疼痛，就先停止，重新確認動作與難度是否合適。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">👣 ③ 登階：用低階，練習上下樓梯的出力與控制</h2>
      <p>影片由承諺教練示範登階。<strong>教練示範的箱高不是每位長輩的起點。</strong>居家請先選低、穩固、防滑的階面，旁邊有可握牢的扶手；不要踩餐椅、摺疊凳，或把物品疊起來代替階梯。</p>
      <ol class="list-decimal list-inside space-y-3 my-4">
        <li>先握好扶手，把一隻腳穩穩踩上階面，避免只有腳尖踩到邊緣。</li>
        <li>確認踩穩後再慢慢上去，不要用跳的，也不要急著趕次數。</li>
        <li>下來時同樣保持扶穩、控制速度，確認腳落地後再做下一次。</li>
      </ol>
      <p>如果需要明顯甩動身體、用手大力把自己拉上去，或上下階時站不穩，就可能太難了。<strong>家裡沒有合適的低階與扶手，可以先不做登階</strong>，改從已能掌握的坐站練習開始，讓教練協助確認下一步。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💡 長輩居家訓練怎麼安排？先選做得到的，不必一次練完 3 個</h2>
      <p>這 3 個動作是選項，不是要求所有長輩每天全部做完的固定課表。剛開始可先選一個容易理解、能穩定完成的動作，少量練習、充分休息，再觀察當天與之後的反應。</p><br/>
      <p>次數、組數與頻率，要依肌力、平衡、健康狀況及恢復情形調整。能穩定完成後，再和教練討論增加練習量或難度；不需要同時降低椅高、加重量又增加次數。</p><br/>
      <p>平常也可以維持適合自己的走動與日常活動。散步和肌力訓練的刺激不同，可以依能力搭配；不要為了練這幾個動作，就忽略原本能持續的活動習慣。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏠 家屬可以先幫忙確認這幾件事</h2>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li><strong>環境：</strong>清開走道雜物，注意地面乾燥、防滑與照明，穿合腳、防滑的鞋子。</li>
        <li><strong>支撐：</strong>椅子、扶手與階面都要穩固，先確認不會滑移或傾倒。</li>
        <li><strong>狀態：</strong>有近期跌倒、手術、疾病相關活動限制，或平常就無法穩定站立時，先諮詢醫療人員及合適的運動專業人員。</li>
        <li><strong>反應：</strong>練習中若疼痛、頭暈、明顯不適或站不穩，立即停止；持續或反覆發生的狀況，請就醫評估，不要靠硬撐完成。</li>
      </ul>
      <p>若長輩需要持續攙扶才能完成，先別讓他單獨照影片練習。影片與文章提供一般性介紹，個人的動作安排仍需要依實際狀況確認。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 想替自己或爸媽了解桃園銀髮族訓練？</h2>
      <p>居家練習遇到「不知道椅子要多高」「扶著還是不穩」「不知道怎麼調整」等問題，都可以先和教練聊聊。如果你正在找<strong>桃園健身房、長輩訓練或私人一對一課程</strong>，B.S 力線體會依學員的狀況討論合適的起點。</p><br/>
      <p><strong>團體課程限 65 歲以下，超過 65 歲請洽私人一對一訓練。</strong>包含長者肌力班在內皆適用；需要較多個別協助的學員，也可以先詢問一對一安排。</p><br/>
      <p>歡迎<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加 LINE 傳送「長輩訓練」</a>，並告訴我們想了解的課程、年齡、居住地區與方便時段。工作室位於<strong>桃園市桃園區壽星街 60 號</strong>，可以先<a href="/#location" class="text-orange-400 underline">確認交通與停車是否方便</a>，再與教練約定時間。</p><br/>
      <p>延伸了解：<a href="/articles/senior-personal-strength-training" class="text-orange-400 underline">長者一對一訓練與上課影片</a>｜<a href="/#schedule" class="text-orange-400 underline">課程費用與課表</a>｜<a href="/#senior-training" class="text-orange-400 underline">子女替爸媽詢問的體驗流程</a>。</p><br/>
      <p class="text-sm text-gray-400">一般動作與環境準備可參考 NHS 的<a href="https://www.nhs.uk/live-well/exercise/strength-exercises/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">居家肌力練習</a>及<a href="https://www.nhs.uk/live-well/exercise/balance-exercises/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">平衡與登階練習</a>。本文不以參考資料中的次數取代個別安排。</p>
    `,
  },
  {
    id: 19,
    title: "桃園健身工作室怎麼選？開始重量訓練前，先看這 5 件事",
    excerpt: "桃園健身工作室怎麼選？范哲瑋（阿瑋教練）從教練溝通、重量訓練調整、上課方式、費用規則與環境交通，帶你找到適合自己的訓練起點，並說明 B.S 力線體自主訓練預約規定。",
    date: "2026-10-12",
    author: "范哲瑋（阿瑋教練）",
    category: "選課指南",
    tags: ["#桃園健身工作室", "#桃園重量訓練", "#桃園私人教練", "#新手入門"],
    image: "/taoyuan-fitness-studio-group.jpg",
    imageAlt: "B.S 力線體學員在訓練架旁持啞鈴練習深蹲，呈現工作室空間與團課氣氛",
    content: `
      <p>想開始運動，搜尋「桃園健身工作室」或「桃園重量訓練」，卻發現選擇好多：大型健身房、私人教練工作室、肌力團體課……到底哪一種才適合自己？🤔</p><br/>
      <p>其實，不一定是器材最多、裝潢最漂亮，或練得最厲害的人最多，就最適合你。</p><br/>
      <p>更值得在意的是：<strong>這個地方能不能理解你的需求，讓你學會訓練，並且願意持續來。</strong></p><br/>
      <p>在報名前，可以先從下面 5 件事觀察起。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">1. 教練會先了解你，還是直接叫你開始練？💬</h2>
      <p>同樣說「我想變健康」，每個人需要的訓練卻可能很不一樣。</p><br/>
      <p>有人希望爬樓梯輕鬆一點，有人想增加肌力、改善體能，也有人是為了球類、跑步或格鬥等運動，想加強自己的表現。</p><br/>
      <p>開始之前，你可以留意教練是否願意了解：</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li>你過去有沒有運動或重量訓練經驗？</li>
        <li>有沒有傷病史、疼痛，或醫療人員提醒的活動限制？</li>
        <li>你最想改善什麼？一週能安排多少時間？</li>
        <li>哪些動作讓你不安，或需要多一點協助？</li>
      </ul>
      <p>好的開始，不是先證明你能舉多重，而是找到你目前適合的起點。如果有需要醫療評估的狀況，也應先釐清，而不是勉強練過去。</p>
      <figure class="my-8">
        <img src="/taoyuan-fitness-studio-coaching.jpg" alt="B.S 力線體阿瑋教練與學員在課堂中交流，一同查看手機畫面" width="1200" height="1600" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;max-height:85vh;object-fit:contain;border-radius:16px;background:#171717" />
        <figcaption class="text-sm text-gray-400 mt-3">課堂紀錄：阿瑋教練與學員交流。願意提問、能夠溝通，也是選擇訓練環境的重要考量。</figcaption>
      </figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">2. 訓練能不能調整，而不是每個人都做一樣？🌱</h2>
      <p>看到別人深蹲扛著槓鈴，可能會想：「我連徒手蹲下去都不穩，這樣也能上課嗎？」</p><br/>
      <p><strong>可以從更適合你的方式開始，不必一開始就跟別人一樣。</strong></p><br/>
      <p>以蹲下、站起來的動作為例，有人先練習從椅子坐站，有人需要扶穩固的支撐物，也有人已經能拿著重量練習。不同安排，都是為了配合當下的能力。</p><br/>
      <p>重量訓練也不是每堂課都一定要加重量。教練可以依照動作表現、身體狀況與恢復情形，調整重量、次數、活動範圍或練習方式。</p><br/>
      <p>報名前不妨問一句：</p><br/>
      <p>「如果我做不到，或今天狀況比較差，課程會怎麼調整？」</p><br/>
      <p>答案往往比「這堂課會不會很累」更值得參考。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">3. 私人一對一、團體課，還是自己練？先看你的需求 🏋️</h2>
      <p>不同上課方式沒有絕對的好壞，重點是你目前需要多少協助，以及喜歡什麼樣的訓練環境。</p><br/>
      <h3 class="text-lg font-bold text-white mb-2">私人一對一：希望安排更貼近自己</h3>
      <p>如果你有明確目標、需要較多動作指導，或身體狀況需要更細緻的調整，可以考慮私人教練課程。</p><br/>
      <p>除了新手，想加強專項運動能力的選手，或需要教練持續留意動作與反應的長輩，也可能適合這種方式。</p><br/>
      <p>一對一的價值，不只是「教練只看你一個人」，而是課程內容、進度與回饋，都能更貼近你的需求。</p><br/>
      <h3 class="text-lg font-bold text-white mb-2">團體課：喜歡有人一起練、互相鼓勵</h3>
      <p>如果你喜歡固定時間上課，也享受一起練習的氣氛，團體課會是可以考慮的選擇。</p><br/>
      <p>不過，團課不代表每個人都必須做相同難度。報名前可以先確認，新手是否有動作調整，以及教練如何照顧不同程度的學員。</p><br/>
      <p>在 B.S 力線體，所有團體課程包含長者肌力班，皆限 65 歲以下；超過 65 歲的學員請洽私人一對一。這是工作室依教學照顧方式訂定的安排，不代表超過某個年齡就不能訓練。</p><br/>
      <h3 class="text-lg font-bold text-white mb-2">自主訓練：僅開放給私人課程學員預約使用</h3>
      <p>自主訓練僅對內開放給正在上私人課程的學生，並需事先預約使用時段。由於可預約的時段不包含私人課程上課時間，實際能安排自主訓練的人數較少，建議有需求的學員先與教練確認可預約時段。</p><br/>
      <p>如果你已熟悉器材、能掌握動作與訓練安排，也希望彈性運用時間，可以在符合規定的時段進行自主訓練。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">4. 費用清楚嗎？除了單堂價格，也要看上課規則 📝</h2>
      <p>比較桃園健身工作室時，價格當然重要，但別只看「一堂多少錢」。</p><br/>
      <p>你也可以一起確認：</p>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li>一堂課多久？是一對一、一對二，還是團體課？</li>
        <li>是否需要另外支付入場費或其他費用？</li>
        <li>購買的堂數有沒有使用期限？</li>
        <li>請假、改期、補課與退費規則是什麼？</li>
        <li>有沒有單堂體驗，可以先認識教練與上課方式？</li>
      </ul>
      <p>先了解完整內容，再決定是否報名，比只看優惠數字更容易做出適合自己的選擇。</p><br/>
      <p>也不用因為當下不好意思拒絕，就急著買很多堂。讓自己有時間了解課程，是很正常的事。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">5. 交通、時間與氣氛，能不能讓你願意一直來？📍</h2>
      <p>選訓練場地，除了專業，也要考慮真實的日常生活。</p><br/>
      <p>下班過來順不順路？開車是否方便停車？課程時間能不能配合？有問題時，你敢不敢直接問教練？</p><br/>
      <p>這些看起來很小的事情，都會影響你能不能持續。</p><br/>
      <p>如果每次上課都擔心被比較、怕自己做不好，久了可能就越來越不想來。相反地，能安心提問、知道動作可以調整，也能慢慢看見自己的進步，通常更容易把訓練融入生活。</p><br/>
      <p><strong>訓練可以有挑戰，但不需要靠羞辱或比較來推動。</strong></p>
      <figure class="my-8">
        <img src="/taoyuan-fitness-studio-group.jpg" alt="桃園 B.S 力線體團課學員持啞鈴練習深蹲，後方可見訓練架與器材" width="1200" height="1600" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;max-height:85vh;object-fit:contain;border-radius:16px;background:#171717" />
        <figcaption class="text-sm text-gray-400 mt-3">工作室團課日常：除了器材與空間，也可以了解自己是否喜歡這樣的上課氣氛。</figcaption>
      </figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">在桃園開始重量訓練，不必先把自己準備得很厲害 💪</h2>
      <p>「等我體力好一點再去。」<br/>「等我瘦一點再找教練。」<br/>「我年紀比較大，會不會跟不上？」</p><br/>
      <p>你不需要先達到某個標準，才有資格了解訓練。</p><br/>
      <p>不同年齡、經驗與身體狀況，都可以先與教練討論，評估合適的起點。重要的不是第一天能做多少，而是找到適合自己的方式，逐步累積能力。</p><br/>
      <p>B.S 力線體位於桃園區壽星街 60 號，提供私人教練與肌力團體課程，依照學員的目標、經驗與身體狀況安排訓練。</p><br/>
      <p>如果你正在找桃園健身工作室，還不確定自己適合哪一種課程，歡迎透過<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">官網 LINE 預約諮詢</a>，告訴我們你想改善的事情，以及方便上課的時間。</p><br/>
      <p>不用先知道所有器材怎麼用，也不用先練得很厲害。從認識自己、找到適合的起點開始就好。🌱</p><br/>
      <p>延伸閱讀：<a href="/articles/taoyuan-beginner-first-strength-class" class="text-orange-400 underline">新手第一次上課準備指南</a>｜<a href="/articles/group-vs-personal-training" class="text-orange-400 underline">團體課與私人課怎麼選</a>。預約前也可以查看<a href="/#schedule" class="text-orange-400 underline">課表與費用</a>、<a href="/#location" class="text-orange-400 underline">附近停車資訊</a>，或<a href="/#team" class="text-orange-400 underline">認識教練團隊</a>。</p>
    `,
  },
  {
    id: 18,
    title: "桃園健身新手第一次上課：肌力訓練怎麼開始？需要準備什麼？",
    excerpt: "沒運動習慣、不同年齡也能開始肌力訓練嗎？呂承諺教練介紹第一次上課的溝通、動作學習與準備方向，說明成人、長者及青少年的個別安排，陪桃園健身新手找到合適起點。",
    date: "2026-10-01",
    author: "呂承諺 教練",
    category: "新手入門",
    tags: ["#桃園健身新手", "#桃園肌力訓練", "#私人教練", "#青少年肌力訓練"],
    image: "/beginner-first-class-senior.jpg",
    imageAlt: "B.S 力線體教練在旁觀察長者從訓練椅起身，依個人能力練習肌力",
    content: `
      <p>「我完全沒練過，會不會跟不上？」「是不是要年輕、有體力，才適合進健身房？」🤔</p><br/>
      <p><strong>第一次上肌力課，不需要先證明自己很厲害。</strong>你可以從不熟悉器材、還不確定怎麼出力開始；教練的工作，就是陪你找到現在做得到、也適合繼續練習的起點。🌱</p><br/>
      <p>我是 B.S 力線體的呂承諺教練。這篇想和正在尋找<strong>桃園健身房、桃園肌力訓練課程</strong>的你聊聊：第一次來可以先了解什麼，以及不同年齡的學員，為什麼不必用同一個標準開始。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">👋 沒運動習慣也可以來，不必先把自己練好</h2>
      <p>新手最常擔心的，不一定是重量，而是「我會不會做錯」「大家會不會都比我厲害」。其實，學會一個陌生動作本來就需要時間。第一次上課的重點，是認識自己的狀況、練習聽懂提示，而不是比誰舉得重或流最多汗。</p><br/>
      <p>需要休息就說，不懂就問。如果有疼痛、疾病限制、近期手術或醫療人員交代的注意事項，請在預約及上課前告知；必要時先完成醫療評估，再討論合適的活動。教練的動作觀察不等於醫療診斷。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📝 第一次上課會做什麼？先認識你，再決定怎麼練</h2>
      <p>實際內容會依選擇的課程與個人狀況調整，不是每個人都有一模一樣的第一堂。你可以先把以下幾件事準備好，和教練一起討論：</p>
      <ol class="list-decimal list-inside space-y-3 my-4">
        <li><strong>聊目標與經驗：</strong>平常有沒有運動？想讓生活更有力、建立固定習慣，還是為喜歡的運動加強體能？不用專業術語，說出你的需求就好。</li>
        <li><strong>說明身體狀態：</strong>哪些動作會不舒服、過去有哪些傷病、今天是否特別疲累，都有助於教練安排。</li>
        <li><strong>從合適的基本練習開始：</strong>依能力安排暖身及動作學習，例如坐下再站起、推或拉的練習；不一定一開始就使用槓鈴。</li>
        <li><strong>邊做邊調整：</strong>教練觀察控制與反應，再調整阻力、活動範圍、支撐方式和休息，最後討論後續適合的上課方式。</li>
      </ol>
      <p><strong>第一堂不是考試，也不需要做到筋疲力盡才算有效。</strong>先找到可以理解、可以控制的練習，比急著追求大重量更重要。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🧓 不同年齡都可以找起點，但安排不會完全相同</h2>
      <p>成人、長者，甚至青少年，都可以依自己的條件接觸肌力訓練；<strong>年齡不是唯一判斷依據，動作能力、健康狀況、理解指令的能力與訓練目標同樣重要。</strong></p><br/>
      <p>封面照片呈現教練在旁觀察長輩練習起身。有些學員從椅子坐站開始，有些人已能使用器材；這些都是不同的訓練階段，不需要互相比較。照片是課堂紀錄，不表示這位學員正在上第一堂課，也不是要所有人照著做。</p><br/>
      <p>對長者，我們會更留意力量、平衡、活動度與當天狀態。<strong>B.S 力線體所有團課（包含長者肌力班）皆限 65 歲以下；超過 65 歲的長輩，請先詢問私人一對一安排。</strong>這是工作室的課程安排，不是超過這個年齡就不能訓練；即使符合團課年齡，需要密切個別協助的人也可能更適合一對一。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 青少年也能練肌力嗎？重點是合適的指導與進度</h2>
      <p>可以討論安排，但不是把成人課表直接縮小。青少年肌力訓練需要考量成熟度、能否理解並遵守指令、動作能力與運動經驗，先學控制與技術，再逐步增加挑戰。</p><br/>
      <p><a href="https://publications.aap.org/pediatrics/article/145/6/e20201011/76942/Resistance-Training-for-Children-and-Adolescents" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">美國兒科學會的青少年阻力訓練報告</a>指出，以技術為核心的漸進安排，以及合格人員的指導與監督，是重要條件。這不代表每位青少年都適合相同動作或重量。</p><br/>
      <p>家長可以先和教練討論孩子的經驗、需求與健康狀況，再確認課程是否合適；有疾病、疼痛或其他疑慮時，先諮詢兒科醫師。<strong>基於保護青少年隱私，本文不刊登青少年上課照片。</strong></p><br/>
      <figure class="my-8">
        <img src="/beginner-first-class-coaching.jpg" alt="B.S 力線體學員使用負重器材練習，教練在旁觀察動作" width="1200" height="1600" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;max-height:85vh;object-fit:contain;border-radius:16px;background:#171717" />
        <figcaption class="text-sm text-gray-400 mt-3">課堂紀錄：學員依自己的能力與訓練階段使用器材，教練在旁觀察。照片中的重量、器材與裝備不是新手第一堂的必備要求，也不需直接模仿。</figcaption>
      </figure>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🎒 第一次去健身工作室，需要準備什麼？</h2>
      <ul class="list-disc list-inside space-y-3 my-4">
        <li><strong>方便活動的衣物：</strong>以能舒適蹲下、抬手、不妨礙動作為原則，不必先買整套專業裝備。</li>
        <li><strong>飲水與毛巾：</strong>帶上個人用品；鞋襪與場地使用規範請在預約時確認，不要只依照片中的穿著自行判斷。</li>
        <li><strong>要告訴教練的事情：</strong>例如目標、既往傷病、醫療人員提供的活動限制與可上課時段，先記在手機裡也可以。</li>
        <li><strong>願意慢慢學的心情：</strong>不必事先測試最大重量，也不用為了怕跟不上，在上課前把自己練到很累。</li>
      </ul>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💬 新手常問：私人教練還是團課？會不會跟不上？</h2>
      <p><strong>想要更多個別指導：</strong>可以先討論私人一對一，讓教練更專注於你的動作、節奏與問題。尤其需要密切協助、或有明確個人目標時，值得先了解。</p><br/>
      <p><strong>喜歡有人一起練：</strong>符合年齡與上課條件、時間也能配合，可以詢問新手友善團課。新手友善不代表完全沒有挑戰，而是依能力調整，不強迫你使用和別人相同的重量。團課仍不等同整堂一對一，報名前請先讓教練確認適合的班別。</p><br/>
      <p><strong>擔心第一堂就要很重：</strong>照片裡的負重不是你的起跑線。教練會依當下狀況安排，不需要拿別人的進度當標準；練習中有疼痛、頭暈或其他不適，應立即停止並告知。</p><br/>
      <p>想比較兩種方式，可以閱讀<a href="/articles/group-vs-personal-training" class="text-orange-400 underline">團體課與私人課怎麼選</a>，或了解<a href="/articles/taoyuan-personal-training-benefits" class="text-orange-400 underline">私人一對一訓練的好處</a>。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 桃園健身新手，先預約聊聊就好</h2>
      <p>B.S 力線體（bs-strength）位於<strong>桃園市桃園區壽星街 60 號 1 樓</strong>。如果你正在找願意帶你從基礎開始的<strong>桃園私人教練</strong>，或想陪家人認識肌力訓練，可以先告訴我們：「我是新手，想了解適合的課程。」</p><br/>
      <p>預約前可查看<a href="/#schedule" class="text-orange-400 underline">課程費用與團體課表</a>、<a href="/#location" class="text-orange-400 underline">地址與附近停車資訊</a>，或<a href="/#team" class="text-orange-400 underline">認識呂承諺教練與團隊</a>。歡迎<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加 LINE 諮詢與預約</a>，從適合自己的第一步開始。🙌</p>
    `,
  },
  {
    id: 17,
    title: "桃園私人教練一對一的好處：從長者訓練到個人目標，專注於你",
    excerpt: "一對一訓練不只適合新手。陳麒舜教練分享桃園私人教練如何依長者的肌力、活動度與照顧需求調整課程，也協助一般學員及專項選手朝個人目標循序進步，附私人課程影片。",
    date: "2026-09-22",
    author: "陳麒舜 教練",
    category: "私人教練",
    tags: ["#桃園私人教練", "#桃園一對一", "#長者訓練", "#肌力訓練", "#專項體能"],
    image: "/personal-training-benefits-cover.jpg",
    imageAlt: "B.S 力線體私人教練課程宣傳封面：一對一，專注於你",
    videoId: "5FQyhSCKddQ",
    videoCaption: "私人一對一課程介紹；封面為宣傳設計，實際動作與強度依個人狀況安排。",
    content: `
      <p>「我是不是要先有一點體能，才能找私人教練？」「家裡的長輩需要多一點照顧，適合跟大家一起上課嗎？」🤔</p><br/>
      <p><strong>私人一對一訓練的重點，不是把課表變得更累，而是讓訓練更適合你。</strong>在桃園 B.S 力線體，我們會先了解你的運動經驗、身體狀況與想完成的事情，再一起找出能持續前進的起點。先看看上面的私人課程影片，認識一對一訓練的樣子。🌱</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">👤 私人一對一的好處：教練的注意力，留給你的需求</h2>
      <p>有人想學會基本動作，有人希望提東西、爬樓梯更有餘裕，也有人已經規律訓練，想針對弱項加強。同一份課表，不一定適合這些不同需求。</p><br/>
      <p>一對一課程能把更多時間放在<strong>動作觀察、即時回饋與個別調整</strong>：重量是否合適、活動範圍能不能控制、今天是否需要多休息，都可以依你的反應安排。不必趕著跟上全班，有疑問也有時間問清楚。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🧓 為什麼我們建議超過 65 歲的長輩選擇一對一？</h2>
      <p><strong>B.S 力線體的團體課程皆限 65 歲以下，包含長者肌力班；超過 65 歲的長輩，建議先預約私人一對一。</strong>這是工作室依照教學與照顧需求訂定的安排，不是說到了某個年齡就不能運動，也不代表所有長者都不適合團體訓練。</p><br/>
      <p>每位長輩的差異可能很大：有人走路穩、肌力足，有人活動度受限、容易疲累，或需要較多平衡支撐。只看年齡，並不能決定應該練什麼；有些人也不適合直接跟著同一個團課節奏。</p><br/>
      <p>私人一對一能讓教練<strong>更密切留意動作與當下狀態</strong>，依需要調整支撐方式、動作幅度、阻力及休息，保留隨時回饋與協助的空間。我們希望長輩在更重視安全、循序漸進的安排下練習，而不是為了跟上別人硬撐。</p><br/>
      <p>即使符合團課年齡，若需要持續個別協助，也可能更適合一對一。反過來說，<strong>一對一不是零風險的保證，也不取代醫療評估或照護。</strong>有疾病限制、疼痛、近期手術或跌倒風險時，請先和醫師或物理治療師確認適合的活動，再與教練討論；運動中若有疼痛、頭暈等不適，應停止並尋求協助。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 長者訓練，從做得到的開始，再逐步增加挑戰</h2>
      <p>對長輩而言，訓練目標可以很生活化：練習從椅子起身、提拿物品，或提升日常活動所需的力量。教練會依個人能力挑選練習，不要求每位長輩都做相同的動作。</p><br/>
      <p>循序漸進也不是每堂課一定加重量。先把動作練穩，再評估調整阻力、次數或活動範圍；狀態不好時，維持或降低難度同樣是合理安排。<a href="https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">CDC 長者身體活動建議</a>也提醒，活動應配合個人的能力與健康狀況，並兼顧有氧、肌力及平衡，而不是只看舉了多重。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💪 一般學員也適合：把個人目標變成有方向的練習</h2>
      <p>私人教練不只服務長者。如果你是健身新手，可以花時間建立蹲、推、拉等基礎，慢慢理解怎麼出力；如果你已經有訓練習慣，則能針對想加強的肌力、動作控制或體能，討論更明確的方向。</p><br/>
      <p>對忙碌的上班族或照顧家庭的學員來說，課程也需要考量作息、恢復與能投入的時間。<strong>適合自己的計畫，是能跟著生活調整，而不是一味增加訓練量。</strong>透過紀錄與回饋，逐步檢視安排是否合適；實際成果仍受規律程度、休息與其他個人因素影響。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🥊 專項選手：依運動需求加強，而不是練得越累越好</h2>
      <p>有比賽或專項目標的選手，也可以透過一對一討論需要補強的肌力與體能。例如格鬥選手的力量、軀幹控制或體能安排，就需要同時考量技術課、對練與比賽時程。</p><br/>
      <p>教練會依目前能力與訓練負荷，協助規劃要加強的方向；<strong>肌力與體能訓練是支持專項表現，不是取代技術練習，更不保證比賽成績。</strong>有需要時，也應與原本的專項教練協調。想了解更多，可閱讀<a href="/articles/strength-and-sport-performance" class="text-orange-400 underline">肌力訓練與運動表現</a>。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 在桃園找私人教練，先聊聊你想改善什麼</h2>
      <p>如果你正在尋找<strong>桃園私人教練、桃園一對一肌力訓練</strong>，歡迎到位於桃園區壽星街的 B.S 力線體（bs-strength）。不論是陪長輩開始活動、建立自己的運動習慣，還是為專項目標補強，都可以先說說需求，不必先把自己練好才來。🙌</p><br/>
      <p>預約時可以告訴我們：目前的運動經驗、希望加強的目標、需要注意的身體狀況，以及方便上課的時段。先<a href="/#schedule" class="text-orange-400 underline">查看私人課程費用</a>、<a href="/#team" class="text-orange-400 underline">認識教練團隊</a>，或<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加 LINE 諮詢與預約</a>。</p><br/>
      <p>還在比較上課方式？延伸閱讀：<a href="/articles/group-vs-personal-training" class="text-orange-400 underline">團體課與私人課怎麼選</a>、<a href="/articles/senior-personal-strength-training" class="text-orange-400 underline">長者一對一訓練的循序安排</a>。</p>
    `,
  },
  {
    id: 16,
    title: "桃園新手友善團體課程：一起練肌力，也能有自己的進度",
    excerpt: "B.S 力線體團體課程在做什麼？范哲瑋教練帶你看真實上課日常：一起練肌力、互相鼓勵，新手也有適合自己的動作與難度。所有團課含長者班皆限 65 歲以下，報名前由教練確認適合班別。",
    date: "2026-09-16",
    author: "范哲瑋 教練",
    category: "團體課程",
    tags: ["#桃園健身房", "#桃園肌力訓練", "#新手友善"],
    image: "/beginner-group-training-cover.jpg",
    imageAlt: "B.S 力線體新手友善肌力團課封面：一起練，一起變強",
    videoId: "i0XrMzLktsY",
    content: `
      <p>「團體課是不是大家一起做同樣的動作？我完全沒練過，跟不上怎麼辦？」🤔</p><br/>
      <p>先說答案：<strong>一起上課，不代表每個人都要做一模一樣的重量、動作與次數。</strong>在 B.S 力線體，我們希望團體課程是有人陪你練、也容得下個人差異的地方。先看看上面的影片，感受大家一起累積力量的日常！</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏋️ 我們的團體課程在做什麼？</h2>
      <p>核心很單純：大家在教練帶領下練習肌力，一點一滴把身體練得更有力量。依當天課表，可能安排蹲、髖部發力、推、拉或軀幹穩定等練習。重點不只是做完，而是學會怎麼出力、怎麼控制，再逐步累積訓練。</p><br/>
      <p>有人已經練了一段時間，有人第一次接觸重量訓練。大家可以在同一堂課努力，卻不用拿同一把尺比較；今天把一個動作做得更穩，也是進步。💪</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 新手友善，不是只說「你一定可以」</h2>
      <p>如果你是新手，教練會先了解你的經驗與身體狀況，再安排目前能練習的動作。必要時調整重量、活動範圍、支撐方式或換一種練習，<strong>不會為了跟上全班，就強迫你完成還做不到的版本。</strong></p><br/>
      <p>不懂就問，需要休息就說。新手不必先把自己練好，才有資格來上課；但如果有疼痛、傷病或需要持續個別照顧，也請在報名前告知，讓教練確認團課是否合適。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🤝 一起練的好處，是彼此鼓勵</h2>
      <p>自己練偶爾會提不起勁，有同學一起，就多了一份陪伴。互相打氣、分享今天的小進步，慢慢讓訓練變成生活裡期待的一段時間。不是比誰舉得重，而是大家都朝自己的目標前進。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📌 誰適合參加？年齡與照顧需求要先說清楚</h2>
      <p><strong>B.S 力線體所有團體課程皆限 65 歲以下，包含課表上的「長者肌力班」。</strong>這是工作室的課程與照顧安排，不是說超過 65 歲就不能訓練。</p><br/>
      <p>超過 65 歲的長輩，請先與我們討論<strong>私人一對一長者訓練</strong>，讓教練更專注觀察動作、平衡與當天狀態。即使符合團課年齡，也仍需考量健康狀況及是否能在團體環境下練習。</p><br/>
      <p>團課可以調整個別動作，但不等於整堂私人課。如果希望完整依照自己的時間、需求與目標安排，可以閱讀<a href="/articles/group-vs-personal-training" class="text-orange-400 underline">團體課與私人課怎麼選</a>。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 在桃園找一間願意陪你開始的健身工作室</h2>
      <p>如果你正在找<strong>桃園健身房</strong>，希望有人帶領、氣氛友善，也想把<strong>桃園肌力訓練</strong>變成固定習慣，歡迎認識位於桃園區壽星街的 B.S 力線體。這間<strong>桃園健身工作室</strong>重視動作學習與循序進步，而不是一開始就要求你跟別人一樣。</p><br/>
      <p>時間能配合的同學，歡迎呼朋引伴一起來！先<a href="/#schedule" class="text-orange-400 underline">查看團體課表與費用</a>，再<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加 LINE 詢問適合的班別</a>。一起練，也一起為彼此的進步開心。🙌</p>
    `,
  },
  {
    id: 15,
    title: "長者訓練沒有想像中可怕：私人一對一，循序累積肌力",
    excerpt: "怕器材太重，讓家中長輩不敢踏入健身房？呂承諺教練分享私人一對一長者訓練的安排，從做得到的動作開始，透過循序漸進的銀髮族訓練累積力量，並附真實上課影片。",
    date: "2026-09-16",
    author: "呂承諺 教練",
    category: "銀髮族訓練",
    tags: ["#私人一對一", "#長者訓練", "#銀髮族訓練"],
    image: "/senior-personal-training-cover.jpg",
    imageAlt: "B.S 力線體長者訓練日常封面：76 歲與 86 歲學員一起練習自在生活",
    videoId: "Rdd6wExbIss",
    content: `
      <p>「健身房是不是都要舉很重？我年紀這麼大，會不會做不來？」這是許多長輩、也是許多家屬心裡的擔心。🌱</p><br/>
      <p><strong>長者訓練不是一進門就扛大重量，而是先找到現在做得到的起點。</strong>上面的影片與封面分享 B.S 力線體的長者上課日常，希望讓大家先認識訓練的樣子，不必光靠想像就把健身房排除在外。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🤝 私人一對一：先認識這個人，再安排訓練</h2>
      <p>同樣是長輩，每個人的力量、平衡、生活需求與運動經驗都不一樣。在<strong>私人一對一長者訓練</strong>中，教練會先了解目前狀況，從動作與反應觀察合適的難度，而不是單看年齡就決定能練什麼。</p><br/>
      <p>有人想站起來更從容，有人希望走路、上下樓梯時更有餘裕。這些日常目標，才是我們安排<strong>銀髮族訓練</strong>時想放在心上的事情。家屬也可以一起討論需要注意的狀況，讓開始運動的過程更踏實。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📈 漸進式超負荷，不是每次都要更重</h2>
      <p>我們重視循序漸進，其中一個原則是<strong>漸進式超負荷</strong>：當身體逐漸適應原有的訓練刺激，再依能力增加適當的挑戰。它不是「練到超過自己能承受」，也不是每堂課一定加重量。</p><br/>
      <p>例如原本需要較多支撐的坐站，練穩後再由教練評估是否減少輔助；或是在可控制的範圍內，調整次數、活動幅度或阻力。每一種調整都可能改變難度，<strong>不能只追求數字增加，忽略動作與當天狀態。</strong></p><br/>
      <p>若今天比較疲累，就可能維持原本難度或降低負荷。循序漸進也包含休息與調整，不需要用硬撐證明自己有進步。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🪑 從熟悉的生活動作，慢慢建立信心</h2>
      <p>像坐下再站起、在穩固支撐下練習出力，都可以是依個人能力安排的起點。<a href="https://www.nhs.uk/live-well/exercise/strength-exercises/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">NHS 的肌力練習建議</a>也強調慢慢建立能力，再逐步增加練習量。</p><br/>
      <p>影片中的學員有自己的訓練安排，不是所有長輩都該直接照做。尤其有跌倒風險、疼痛或疾病限制時，先與醫師或物理治療師確認合適活動，再和教練討論。訓練過程若有疼痛、頭暈或其他不適，要停止並告知，不能用「忍一下就好」帶過。</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">💪 練力量，是為了多一點生活選擇</h2>
      <p>長者肌力訓練的價值，不只是紀錄表上的重量，而是持續練習使用自己的身體。起身、提東西、出門走動，都需要不同程度的力量與協調；實際進步速度因人而異，不能保證每個人都有相同結果。</p><br/>
      <p>對承諺教練來說，願意嘗試、慢慢學會、重新發現自己做得到，就是值得鼓勵的開始。😊</p><br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">📍 想幫長輩預約，先聊聊需求就好</h2>
      <p>歡迎到桃園 B.S 力線體（bs-strength）了解<strong>私人一對一、長者訓練與銀髮族訓練</strong>。先告訴我們長輩的活動習慣與需要照顧的地方，不用先把自己練好才來。</p><br/>
      <p><strong>工作室所有團課（包含長者肌力班）皆限 65 歲以下；超過 65 歲的長輩，請先詢問私人一對一安排。</strong>我們希望保留教練專注觀察與即時調整的空間。</p><br/>
      <p>可以<a href="/#team" class="text-orange-400 underline">認識呂承諺教練</a>、查看<a href="/#schedule" class="text-orange-400 underline">私人課程費用</a>，或<a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">加 LINE 諮詢</a>。還想先從家裡開始？也可以閱讀<a href="/articles/senior-home-chair-stand-training" class="text-orange-400 underline">長者居家椅子坐站練習</a>。</p>
    `,
  },
  {
    id: 14,
    title: "長者居家訓練：從椅子坐站開始，練習下肢肌力",
    excerpt: "長輩還不敢踏進健身房，可以先在家練什麼？呂承諺教練分享椅子坐站的入門方式、扶持與膝蓋疼痛的注意事項，陪家人從日常活動開始，循序累積下肢肌力。",
    date: "2026-09-12",
    author: "呂承諺 教練",
    category: "銀髮族訓練",
    tags: ["#長者居家訓練", "#下肢肌力", "#桃園肌力訓練"],
    image: "/chenyan-senior-chair-squat.jpg",
    imageAlt: "B.S 力線體呂承諺教練在旁指導長輩扶著固定支架進行箱上深蹲",
    content: `
      <p>「我這個年紀，還能去健身房嗎？」「器材看起來好多，我怕自己不會用。」🤔</p>
      <br/>
      <p>長輩還沒準備好踏進健身房，也不用急著說服他們。<strong>長者居家訓練，可以從每天都會做的『坐下、站起來』開始。</strong>先在熟悉的環境裡找到信心，再慢慢增加活動與訓練，往往比一開始就追求做很多更容易持續。🌱</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🪑 椅子坐站：把生活動作變成下肢肌力練習</h2>
      <p>從椅子起身、上廁所後站起來，都需要腿部與臀部出力。反覆練習可控制的椅子坐站，是<strong>下肢肌力訓練</strong>的入門方式之一；難度是否合適，仍要看每個人的力量、平衡與關節狀況。</p>
      <br/>
      <p>這張上課照片，是承諺教練在旁指導長輩做箱上深蹲，利用固定支架輔助與箱子提供坐下的位置。居家練習可以借用這個「有穩定座面、慢慢坐站」的概念，<strong>但不要直接照搬課堂上的難度，也不必模仿照片赤腳練習。</strong>在家建議穿合腳、防滑的鞋子。</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">👣 在家怎麼開始？先求穩，再求多</h2>
      <ol class="list-decimal list-inside space-y-3 my-4">
        <li><strong>先把環境準備好：</strong>選不會滑動、沒有輪子的穩固椅子，靠牆放好，移開地毯邊緣與雜物。椅面不要太低或太軟，坐下時雙腳要能穩穩踩地。</li>
        <li><strong>從坐姿出發：</strong>雙腳約與髖同寬，身體稍微前傾，再用腿部力量慢慢站起。正常呼吸，不用憋氣或甩動身體搶起身。</li>
        <li><strong>控制坐回去：</strong>臀部往後移，慢慢彎曲髖部與膝蓋，輕輕坐回椅面，避免整個人突然往下掉。</li>
        <li><strong>先少量嘗試：</strong>可先以約 5 次為入門目標，做不到也沒關係，依能力減少並充分休息。只有在動作穩定、沒有疼痛或不適時，才逐步增加。</li>
      </ol>
      <p class="text-sm text-gray-400">椅子選擇與坐站入門可參考 <a href="https://www.nhs.uk/live-well/exercise/strength-exercises/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">NHS 居家肌力練習</a>；上述方式是一般性介紹，不是適合每位長輩的個別課表。</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🤝 站不起來，可以扶東西嗎？</h2>
      <p>可以依能力使用穩固的扶手，或經確認不會移動、傾倒的固定支撐物協助。不要抓有輪子的桌椅、會翻倒的椅背，也不要讓家人用拉扯手臂的方式把長輩拉起來。</p>
      <br/>
      <p>家人可以在旁陪伴，但<strong>若需要別人明顯出力才能起身、容易失去平衡，或曾經跌倒，先請物理治療師評估，再學習合適的練習與協助方式。</strong>教練也可以在確認適合運動後，協助調整座面高度與訓練難度，不必急著挑戰無扶持坐站。</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🦵 膝蓋會痛，不是忍一下就好</h2>
      <p>練習中如果出現膝蓋疼痛，先停止，不要為了湊次數硬做。疼痛不一定只是「姿勢錯了」，也可能與原有的關節狀況或當下負荷有關，建議找醫師或物理治療師評估；教練負責依評估結果協助調整動作與訓練，不代替醫療診斷。</p>
      <br/>
      <p>若疼痛持續、腫脹，或已影響走路與承重，應先就醫。練習時感到頭暈或其他明顯不適，也要停止並尋求協助。<a href="https://www.kentcht.nhs.uk/leaflet/strengthening-exercises-falls/" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">NHS 肌力練習安全提醒</a>同樣建議，疼痛或感到不安全時，先停下並諮詢醫療專業人員。</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🏡 不愛「訓練」這個詞，就從多活動開始</h2>
      <p>陪長輩在安全的環境散步、澆花、摺衣服、擦桌子，都是增加活動的機會。讓他們參與做得到、也願意做的事情，保留「我還能自己來」的成就感，比什麼都替他們做好更有意義。😊</p>
      <br/>
      <p>身體會隨活動需求改變，長期缺乏活動可能讓力量與體能逐漸下降；不過，功能改變也可能受疾病、營養等因素影響，不能把退化全歸咎於「不夠努力」。家事也要量力而為，避開爬高、搬重物與濕滑地面。</p>
      <br/>
      <p><strong>多走動與做家事是好的起點，但不一定能取代有足夠刺激的肌力訓練。</strong>依 <a href="https://www.cdc.gov/physical-activity-basics/adding-older-adults/what-counts.html" target="_blank" rel="noopener noreferrer" class="text-orange-400 underline">CDC 長者身體活動建議</a>，長者需要兼顧有氧、肌力與平衡活動，肌力活動一般建議每週至少 2 天，並依健康狀況與能力調整。椅子坐站主要練習下肢，也不是完整的全身訓練課表。</p>
      <br/>
      <h2 class="text-xl font-bold text-orange-500 mb-2">🌱 從家裡的一張椅子，到更有信心的日常</h2>
      <p>長者訓練的目標，不是和別人比重量，而是讓起身、走動與生活中的小事，多一點從容。先從做得到的開始，再慢慢進步，就值得肯定。</p>
      <br/>
      <p>如果您正在尋找願意陪長輩循序練習的<strong>桃園健身房</strong>，歡迎到 <strong>B.S 力線體（bs-strength）</strong>，與呂承諺教練討論銀髮族訓練需求。可先<a href="/#team" class="text-orange-400 underline">認識教練團隊</a>、查看<a href="/#schedule" class="text-orange-400 underline">私人教練與團體課程</a>，或透過 LINE 詢問適合的起點。</p>
      <br/>
      <p>延伸閱讀：<a href="/articles/senior-strength-training-safety" class="text-orange-400 underline">長輩肌力訓練的安全觀念</a>。</p>
      <p>想看看長輩實際怎麼上課？這裡有<a href="/articles/senior-personal-strength-training" class="text-orange-400 underline">承諺教練的一對一長者訓練影片</a>。</p>
    `,
  },
  {
    id: 13,
    title: "🌱 肌力訓練也能沒有壓力｜怪獸訓練系統背景的阿瑋教練",
    excerpt:
      "參加過大力士比賽的范哲瑋教練，上課卻以溫柔、耐心聞名。從私人一對一到肌力團體課程，他希望每個人都能在沒有壓力的環境裡，安心愛上肌力訓練。",
    date: "2026-09-07",
    author: "范哲瑋 教練",
    category: "教練觀點",
    tags: ["#怪獸訓練系統", "#桃園肌力訓練", "#私人教練"],
    image: "/awei-coach-strength-training.jpg",
    content: `
      <p>「參加過大力士比賽的教練，上課會不會很兇、要求很高？」🤔</p>
      <br/>
      <p>如果你認識阿瑋教練，大概會發現這個想像和本人差很多。范哲瑋教練參加過<strong>台灣大力士比賽</strong>，也有<strong>怪獸訓練系統</strong>的學習與認證背景；但他帶課時最常給人的感受，卻是溫柔、耐心，而且願意陪學員慢慢來。</p>
      <br/>
      <p>因為真正好的<strong>肌力訓練</strong>，不是把每個人都逼到極限，而是讓不同年齡、不同程度的人，都能找到適合自己的起點。🌱</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🏋️ 大力士比賽經驗，帶來的不是壓迫感，而是安全感</h3>
      <p>看過大重量、也親自站上大力士比賽場，反而更能理解：力量不是逞強，而是長時間累積出來的能力。動作做得穩、重量加得合理、身體有時間適應，才是真正走得長久的方式。</p>
      <br/>
      <p>所以阿瑋教練不會只看你今天舉了多重，而會觀察你的動作品質、呼吸、控制能力與當天狀態。該挑戰的時候陪你多走一步，需要調整時也不勉強，讓訓練有進步，也保留安心感。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🧠 怪獸訓練系統：不是把人操到累，而是讓訓練有方向</h3>
      <p>阿瑋教練具備怪獸訓練系統 B 級肌力與體能教練、抗老化肌力與體能教練認證，也持續學習動作控制、檢測與矯正、課表設計和週期安排。</p>
      <br/>
      <p>這些學習最後都要回到一件事：<strong>讓課表配合人，而不是叫人硬去配合課表。</strong>有人想增加日常體力，有人想改善久坐後的無力感，也有人只是希望培養固定運動的習慣；目標不同，訓練方式本來就不該完全一樣。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">💪 肌力的好處，會慢慢回到你的生活裡</h3>
      <p>肌力訓練不只是在健身房裡把重量舉起來。當腿部、軀幹、握力與全身協調逐漸進步，提東西、爬樓梯、搬行李、抱小孩，甚至長時間工作後維持穩定姿勢，都可能變得更從容。</p>
      <br/>
      <p>更重要的是，你會重新認識自己的身體：原來我可以學會這個動作、原來我比想像中更有力量。這份信心，常常才是讓人願意持續運動的真正原因。😊</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">👤 私人一對一：按照你的節奏安心開始</h3>
      <p>如果你一進健身房就緊張、擔心動作做錯，或不喜歡被別人看著訓練，<strong>私人一對一課程</strong>會是很適合的開始。阿瑋教練可以依你的能力、生活需求和訓練經驗安排內容，讓問題有時間慢慢說、動作有時間好好學。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">👥 團體課程：有人一起練，但不需要跟別人比較</h3>
      <p>喜歡有人陪伴、想讓運動更有趣，也可以選擇<strong>肌力團體課程</strong>。同一個動作可以依每個人的程度調整重量與難度，大家一起流汗、彼此鼓勵，但不必比快、比重，或擔心自己跟不上。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🌱 活動活動，就是「人活著就是要動」😊</h3>
      <p>這是阿瑋教練很喜歡的一句話。運動不一定要從高強度開始，也不必每一堂課都把自己累壞；今天願意多動一點、明天願意再回來一次，就是很好的累積。</p>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">如果你曾經因為怕痛苦、怕跟不上，或對健身房有壓力而不敢開始，歡迎預約范哲瑋教練的私人一對一或團體課程。在桃園 B.S 力線體，先從安心開始，再慢慢變強，讓肌力訓練成為生活中願意長久保留的好習慣。🙌</p>
    `,
  },
  {
    id: 12,
    title: "💪 肌力訓練一定要練很壯嗎？不是健美也能受益！",
    excerpt:
      "肌力訓練不等於健美或健體，也不需要把肌肉練得很大塊。陳麒舜教練分享：一般人訓練的重點，是保有完成日常生活的力量，讓自己活得更輕鬆，也有能力保護自己與家人。",
    date: "2026-09-02",
    author: "陳麒舜 教練",
    category: "肌力訓練",
    tags: ["#桃園健身房", "#桃園肌力訓練", "#肌力與體能"],
    image: "/strength-training-for-life.jpg",
    content: `
      <p>「教練，我做肌力訓練，是不是一定要練得很壯、肌肉很大塊？」🤔</p>
      <br/>
      <p>這是很多第一次接觸重量訓練的人最常問的問題。其實答案很簡單：<strong>不用！</strong>肌力訓練和健美、健體的目標並不相同。你不需要把身材練成比賽選手，也不必為了開始訓練，就過著極端嚴格的飲食生活。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🏋️ 肌力訓練，不等於健美或健體</h3>
      <p>健美與健體是專項運動，選手會追求肌肉量、比例、線條與舞台呈現，因此訓練量、體脂控制和飲食安排都有很高的標準。</p>
      <br/>
      <p>一般人的<strong>肌力訓練</strong>，目標可以完全不同。我們訓練的是身體產生力量的能力，讓肌肉、骨骼與動作控制能夠應付生活需要，而不是要求每個人都練成相同的外型。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🍚 不必完美飲食，先建立能長久維持的習慣</h3>
      <p>規律吃飯、攝取足夠蛋白質、蔬菜與水分，當然有助於訓練和恢復；但一般健康訓練不代表從此不能聚餐、不能吃喜歡的食物，更不需要每天精算到讓自己壓力很大。</p>
      <br/>
      <p>真正重要的是找到<strong>能持續很多年的做法</strong>。比起短時間非常嚴格，然後很快放棄，穩定訓練、好好休息，並在大部分時間做出適合自己的飲食選擇，通常更符合一般人的生活。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🧺 我們真正要練的，是「生活的能力」</h3>
      <p>隨著年齡增加，如果缺乏活動和適當刺激，肌力可能逐漸下降。提東西、搬行李、抱小孩、爬樓梯、從地上站起來，原本很自然的事情，都可能慢慢變得吃力。</p>
      <br/>
      <p>規律的<strong>桃園肌力訓練</strong>，就是在替未來的生活存下力量。當身體有足夠的腿力、握力、軀幹穩定與全身協調，日常活動會更從容，也比較不容易因為一點體力工作就累得受不了。💪</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🛡️ 有力量，才有保護自己與家人的底氣</h3>
      <p>力量不只是健身房裡槓片上的數字。遇到需要搬動重物、扶住跌倒的家人、抱起孩子，或在突發狀況中穩住自己時，平常累積的肌力都可能派上用場。</p>
      <br/>
      <p>我們不需要追求變成力氣最大的人，但應該讓自己在生活需要力量的時候，還有能力做出反應。這份能力，就是肌力帶來的安全感與自由。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🌱 從適合自己的重量開始就好</h3>
      <p>不論你現在幾歲、以前有沒有運動經驗，都不必急著跟別人比較。專業的<strong>肌力與體能</strong>訓練，會依照你的身體狀況、動作能力與生活目標，循序漸進安排重量與難度。</p>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">肌力訓練不是為了把每個人都練成健美選手，而是讓我們有力氣過自己想要的生活。想安全開始訓練，歡迎來桃園 B.S 力線體，讓教練陪你一步一步把力量存起來！🙌</p>
    `,
  },
  {
    id: 11,
    modified: "2026-09-08",
    title: "🥊 【格鬥×肌力】打拳沒力、摔技卡卡？專項選手為什麼一定要練肌力！",
    excerpt: "格鬥選手為什麼要安排肌力訓練？麒舜教練分享十幾年的格鬥經驗，聊聊力量基礎如何配合出拳、摔技與專項練習。",
    date: "2026-08-10",
    author: "陳麒舜 教練",
    category: "肌力訓練",
    tags: ["#桃園健身房", "#桃園肌力訓練", "#肌力與體能"],
    image: "/fighter1.webp",
    content: `
      <p>常常有人問：「打格鬥技巧好就好，還需要另外花時間練肌力嗎？」🤔</p>
      <br/>
      <p>其實不只是格鬥，適當的<strong>肌力訓練</strong>能為專項運動建立力量基礎；實際表現仍取決於技術練習、課表與恢復。今天就來跟大家聊聊這背後的秘密。👇</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🛡️ 變強壯、受傷少，專項表現大升級！</h3>
      <p>很多人以為練好專項技術就夠了，但加入專業的<strong>肌力與體能</strong>訓練，不僅可以讓你更有效率地徵召肌肉與發揮力量，最重要的是能「保護你的身體」！在激烈對抗或高強度競技中，良好的身體素質有助於承受運動負荷，但不能保證不受傷，仍需要技術、恢復與合理的訓練安排。💪</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🥊 麒舜教練的十幾年血淚經驗談</h3>
      <p>回想我這十幾年的格鬥生涯，真的是點滴在心頭啊！😂 以前還沒有接觸系統化訓練前，總覺得明明很用力了，但打出去的拳頭就是沒什麼破壞力。</p>
      <br/>
      <p>直到開始認真投入<strong>桃園肌力訓練</strong>之後，才發現世界完全不一樣了！不僅出拳的爆發力與穿透力差了非常多，甚至在近身纏鬥、摔技對抗的時候，身體的穩定度跟力量抗衡也有著天壤之別！這也是為什麼我們在<strong>桃園健身房</strong>一直大力推廣重量訓練的原因。🔥</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🌱 任何人都能透過訓練變得更好</h3>
      <p>不只是競技選手需要，一般大眾也一樣喔！在 <strong>bs-strength</strong> 的課程中，無論你是想提升運動表現、想要<strong>抗老化訓練</strong>的熟齡族群，或是需要<strong>銀髮族訓練</strong>的長輩，我們 B.S 力線體的教練團隊都能幫你打下適合自己的身體基礎！🏋️‍♂️</p>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">想體會力量充盈全身的感覺嗎？別再讓身體潛能沉睡了，歡迎來<strong>桃園健身</strong>找我們，一起把身體的潛力發揮到極致吧！💥</p>
    `,
  },
  {
    id: 10,
    modified: "2026-09-08",
    title: "🧑‍🤝‍🧑 【團體課 vs. 私人課】怎麼選？帶你認識 B.S 團體課程的獨特魅力！",
    excerpt:
      "常常有人問：「教練，我到底適合上團體課還是私人教練課呢？」除了預算考量，其實這兩種課程的氛圍與優勢大不相同！今天就來聊聊團體課的隱藏好處...",
    date: "2026-06-30",
    author: "范哲瑋 教練",
    category: "肌力訓練",
    tags: ["#桃園健身房", "#團體課程", "#桃園肌力訓練", "#范哲瑋教練"],
    image: "/GroupCourses1.webp",
    content: `
      <p>在 B.S 力線體，我們最常被問到的問題之一就是：「教練，我到底適合上團體課，還是私人教練課呢？」🤔</p>
      <br/>
      <p>今天就讓我（哲瑋教練）來幫大家分析一下，這兩種課程到底有什麼不一樣！👇</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">💰 預算與氛圍：你想怎麼練？</h3>
      <p>首先，最直接的差異當然是<strong>預算考量</strong>。團體課因為大家一起分擔教練的時間，費用自然會比較親民，是長期建立運動習慣的超棒選擇！</p>
      <br/>
      <p>再來就是<strong>訓練氛圍</strong>的差異了：</p>
      <ul class="space-y-4 my-4 text-gray-300">
        <li><strong>🤫 私人課程：</strong>適合喜歡安靜專注、不被打擾的學員。教練會將 100% 的注意力放在你身上，完全針對你的身體狀況與目標（例如：特定傷病恢復、專項比賽準備）進行<strong>高度客製化</strong>的訓練。</li>
        <li><strong>🎉 團體課程：</strong>適合喜歡熱鬧、喜歡交朋友的你！大家一起流汗、一起哀嚎（？）、一起進步的感覺，是非常有感染力的！</li>
      </ul>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🤝 團體課程的隱藏版好處</h3>
      <p>其實，團體課不僅僅是省荷包而已，它還有很多意想不到的收穫喔！</p>
      <br/>
      <p><strong>1. 互相鼓勵的革命情感：</strong><br/>自己一個人練，有時候難免提不起勁，但看到同學也在努力，就更有動力繼續。大家可以互相鼓勵，同時依照自己的能力調整，不需要和別人比重量！🔥</p>
      <br/>
      <p><strong>2. 超棒的社交圈：</strong><br/>在我們的團體課裡，你可以認識各行各業的同學！有工程師、老師、家庭主婦、自己創業的老闆... 大家因為「想變強壯」這個共同目標聚在一起，練完常常還會一起去吃個好料，生活圈瞬間擴大不少呢！👯‍♂️</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">⚠️ 團體課的小叮嚀：課表安排</h3>
      <p>雖然團體課很棒，但有一點要特別注意：<strong>團體課的課表無法像私人課那樣完全為你量身打造。</strong></p>
      <br/>
      <p>在上課時，教練會根據當天班上同學的「平均水平與整體狀況」來調整主課表。不過別擔心，B.S 的教練們都受過專業訓練，即使在團體課中，我們依然會隨時盯緊大家的動作，在安全的前提下給大家最適合的重量建議！🏋️‍♀️</p>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">不管是私人課還是團體課，只要願意開始動起來，就是最好的選擇！想體驗看看大家一起變強壯的熱血氛圍嗎？歡迎來找我們一起練！💪</p>
    `,
  },
  {
    id: 9,
    title: "👴👵 長者訓練一週要幾次？陳麒舜教練告訴你抗老秘訣！",
    excerpt:
      "常常有長輩或家屬問我：「教練，老人家訓練一週到底要幾次才夠呀？是不是要天天練才有效？」其實，答案可能會讓你嚇一跳...",
    date: "2026-06-22",
    author: "陳麒舜 教練",
    category: "銀髮族訓練",
    tags: ["#桃園健身房", "#銀髮族訓練", "#抗老化訓練", "#桃園肌力訓練"],
    image: "/oldtraining2.jpg",
    content: `
      <p>常常有長輩或家屬問我：「教練，老人家訓練一週到底要幾次才夠呀？是不是要天天練才有效？」 🤔</p>
      <br/>
      <p>其實，答案可能會讓你嚇一跳：<strong>一週一次的高強度訓練就很足夠囉！</strong> 💯</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">💪 為什麼一週一次就夠了？</h3>
      <p>我們在做重量訓練的時候，肌肉大約只需要 24 小時就能休息恢復。但是，控制我們身體力量的「神經系統」比較辛苦，它需要 <strong>48 到 72 小時</strong> 才能完全恢復過來喔！⏳</p>
      <br/>
      <p>所以，對於長輩們來說，一週安排「一到兩次」的重量訓練是最剛好的。最重要的是要配合自己的精神狀況與作息，千萬不要為了練而練，讓身體過度疲勞反而不好。 🛌</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🚶‍♀️ 平常的日子該做什麼呢？</h3>
      <p>這才是重點！我們反而會更希望長輩們，在沒有來重訓的日子裡，<strong>盡量保持「多活動」，拒絕靜態生活！</strong> 🚫🛋️</p>
      <br/>
      <p>大家可以多出去走走、散散步，去公園曬曬太陽 ☀️。或者參加其他的休閒運動，像是打打太極拳 🧘‍♂️、跳跳廣場舞 💃、或者是去爬個小山都很棒！</p>
      <br/>
      <p>重量訓練負責幫你「把身體的地基打好、長出力量」，而平時的活動則是「讓你享受這份力量帶來的美好生活」！🌟</p>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">記住喔！訓練重質不重量，一週一次好品質的重訓，配上天天開心多活動，這就是最棒的抗老秘訣！歡迎帶家裡面的長輩，來 B.S 力線體找我們動一動！💪<br/><br/><span class="text-sm font-normal text-gray-400">https://www.bs-strength.com/</span></p>
      <br/>
      <p class="text-sm text-gray-500">#桃園健身房 #桃園肌力訓練 #bs-strength #桃園健身 #肌力訓練 #肌力與體能 #抗老化訓練 #銀髮族訓練</p>
    `,
  },
  {
    id: 8,
    title: "🏋️‍♀️ 【女生重訓會練太壯嗎？迷思一次破解！】",
    excerpt:
      "很多女生來到工作室的第一句話就是：「教練，我不想練太壯喔！」其實因為身體構造與賀爾蒙的關係，女生要練壯真的超級難！今天帶你破解迷思...",
    date: "2026-06-08",
    author: "B.S 教練團隊",
    category: "肌力訓練",
    tags: ["#桃園健身房", "#桃園肌力訓練", "#女生重訓"],
    image: "/yoyi-2.jpg",
    content: `
      <p>很多女生來到 B.S力線體 的第一句話就是：「教練，我想要有線條，但我不想練太壯變成金剛芭比喔！」 😱</p>
      <br/>
      <p>這真的是重訓界最大的迷思！今天就讓教練團隊來幫大家破解這個迷思。👇</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🧬 為什麼女生很難練太壯？</h3>
      <p>答案就是：身體構造與賀爾蒙！男女生天生就不一樣，男生容易長肌肉，很大一部分是受到「睪固酮」（男性荷爾蒙）的影響。女生的睪固酮濃度非常低，所以在自然情況下，想要練出像健美選手那樣超大塊的肌肉，是幾乎不可能的任務！🙅‍♀️</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🍔 體重變重是因為重訓嗎？</h3>
      <p>很多女生剛開始練，發現體重上升就嚇到了！其實，會不會變重、看起來「很大隻」，跟你的「飲食」才是息息相關哦！🍰 如果你瘋狂重訓但又瘋狂大吃，增加的其實是外層的脂肪。</p>
      <br/>
      <p>只要控制好飲食，因為肌肉的密度比脂肪高，同樣重量的肌肉體積只有脂肪的四分之一！所以練重訓反而會讓你視覺上小一號，變得更結實更有線條！👗</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">✨ 女生練重訓的真正好處</h3>
      <p>重點是，重訓不但不會讓你變壯，反而會讓你：</p>
      <ul class="space-y-4 my-4 text-gray-300">
        <li><strong>1️⃣ 體態更漂亮：</strong>擁有迷人的蜜桃臀、緊實的手臂與背部線條。</li>
        <li><strong>2️⃣ 提升代謝：</strong>肌肉量增加能讓你更容易燃燒熱量，養成不易胖體質。</li>
        <li><strong>3️⃣ 更健康抗老：</strong>強化骨質密度，改善腰痠背痛，真正做到抗老化訓練！</li>
      </ul>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">別再害怕重量了！勇敢拿起啞鈴，你會發現一個更自信、更美麗的自己。想要擁有結實好身材與健康，歡迎來找我們 B.S力線體 的專業團隊！💪<br/><br/><span class="text-sm font-normal text-gray-400">https://www.bs-strength.com/</span></p>
      <br/>
      <p class="text-sm text-gray-500">#桃園健身房 #桃園肌力訓練 #bs-strength #桃園健身 #肌力訓練 #肌力與體能 #抗老化訓練 #銀髮族訓練</p>
    `,
  },
  {
    id: 7,
    title: "📺 【電視常說的「肌力訓練」到底是什麼？跟去公園散步一樣嗎？】 🤔",
    excerpt:
      "最近很多大哥大姐來詢問教練：「電視上說老人家要抗老化就一定要做肌力訓練，那到底什麼是肌力訓練啊？」今天用最簡單的方式，一次說給大家聽！",
    date: "2026-04-08",
    author: "陳麒舜 教練",
    category: "肌力訓練",
    tags: [
      "#桃園健身房",
      "#桃園肌力訓練",
      "#抗老化訓練",
      "#銀髮族訓練",
      "#肌力與體能",
    ],
    image: "/training1.webp",
    content: `
      <p>最近很多大哥大姐來到 B.S力線體，或是打電話來詢問教練：「電視上跟網路上一直說，老人家要抗老化就一定要做肌力訓練，那到底什麼是肌力訓練啊？」</p>
      <br/>
      <p>今天就用最簡單的方式，一次說給大家聽！👂</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🏋️‍♂️ 什麼是真正的肌力訓練？</h3>
      <p>簡單來說，就是透過「外在的重量與壓力」來刺激我們的身體。我們會在人類最自然的動作上（例如：蹲下、站起、從地上拉起東西），安全且循序漸進地施加壓力來訓練。因為人體的這些自然動作，本來就具備著非常好的「負重潛力」！</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">✨ 為什麼一定要練？肌力訓練的超強功用！</h3>
      <p>跟一般公園走路或甩手不一樣，只要給身體適當的重量刺激，就能一次喚醒並強化身體的「三大系統」：</p>
      <ul class="space-y-4 my-4 text-gray-300">
        <li><strong>1️⃣ 肌肉系統：</strong>把隨著年紀流失的肌肉長回來，讓身體更有力氣、保護關節不退化！</li>
        <li><strong>2️⃣ 神經系統：</strong>讓神經與肌肉的連結更暢通，動作更靈活、反應更敏捷，大幅降低老人家最怕的跌倒風險！</li>
        <li><strong>3️⃣ 骨質系統：</strong>骨頭是需要「壓力」才會生長的！負重訓練能有效刺激骨質密度，讓骨頭更硬朗！</li>
      </ul>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🎯 我們訓練的最終目標不只是抗老化！</h3>
      <ul class="space-y-4 my-4 text-gray-300">
        <li><strong>👴👵 對於長輩來說：</strong><br/>訓練是為了預防老化與失能！讓大家可以輕鬆抱孫子、開心出國旅遊走透透、提菜上樓不喘不累，真正擁有高品質、不求人的自在退休生活！✈️🛍️</li>
        <li><strong>🏃‍♂️⛹️‍♀️ 對於年輕人與愛好運動的你：</strong><br/>千萬別以為只有老人家需要訓練！透過專業的肌力與體能鍛鍊，可以大幅提升你的運動表現與專項能力（像是打球、跑步、格鬥）！更重要的是，強壯的肌肉就像身體的天然防護罩，能有效保護關節、預防運動傷害，讓你動得更久、更好！🛡️🔥</li>
      </ul>
      <br/>
      <p class="text-lg font-bold text-white border-l-4 border-orange-500 pl-4 py-2 bg-neutral-800 rounded-r-lg">如果您也想開始為自己的身體建立力量，歡迎來找我們 B.S 力線體的專業教練團隊！💪</p>
    `,
  },
  {
    id: 6,
    modified: "2026-09-08",
    title: "🥊 「拳怕少壯」是真的嗎？陳麒舜教練談：肌力與運動表現的黃金公式",
    excerpt:
      "身為一名格鬥專項教練，在擂台上打滾多年，我最常被問到的問題之一就是：「如果我的技術已經練得很爐火純青了，我還需要練肌力嗎？」...",
    date: "2026-02-23",
    author: "陳麒舜 教練",
    category: "教練觀點",
    tags: ["#桃園健身房", "#肌力訓練", "#格鬥教學", "#肌力與體能"],
    image: "/book223.webp",
    content: `
      <p>大家好，我是麒舜教練！👋 身為一名格鬥專項教練，在擂台上打滾多年，我最常被問到的問題之一就是：「教練，如果我的技術已經練得很爐火純青了，我還需要練肌力嗎？」或者是「為什麼那些年輕選手技術普通，卻能靠著爆發力壓著老將打？」</p>
      <br/>
      <p>今天我們就來聊聊，肌力（身體素質）與運動專項技術之間，那種「相愛相殺」的微妙關係。💪✨</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">💡 為什麼說「拳怕少壯」？</h3>
      <p>大家一定聽過這句話。在格鬥世界裡，很多經驗豐富的老將，即便技術細節做得比年輕人好、預判更精準，但面對「怪物級」的身體素質時，往往還是會陷入苦戰。這背後的科學原因其實很現實：老化。 📉</p>
      <br/>
      <p>隨著年齡增長，如果沒有刻意訓練，肌肉會流失、力量會下降，就連心肺能量系統也會大不如前。年輕選手雖然經驗不足，但他們擁有強大的「引擎」（身體素質），這就是為什麼體能往往能成為反敗為勝的關鍵。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🚀 運動表現的兩大支柱：身體素質 vs. 專項技術</h3>
      <p>要把運動表現推向高峰，我們得把這兩件事拆開來看：</p>
      <br/>
      <p><strong>1️⃣ 身體素質 (Physical Quality) 🏋️‍♂️</strong><br/>
      這就像是車子的「性能」。你的馬力（爆發力）大不大？車架（肌肉與骨骼）穩不穩？油箱（能量系統）耐不耐用？肌力與體能訓練就是在打造一台「超跑等級」的身體。當你的力量增強了，你出的每一拳會更有威脅性，受傷的機率也會大幅降低。</p>
      <br/>
      <p><strong>2️⃣ 專項技術 (Sport-Specific Skills) 🥋</strong><br/>
      這就像是「賽車手的技術」。即便給你一台法拉利，如果你不會過彎、不知道切線時機，你還是跑不贏。格鬥中的距離感、時機抓取、防反技巧，這些都是專項技術。</p>
      
      <div class="bg-neutral-800 border-l-4 border-orange-500 p-5 my-8 rounded-r-lg shadow-lg">
        <p class="font-bold text-orange-400 text-sm mb-1">麒舜教練心法：</p>
        <p class="text-white text-lg font-bold tracking-wide">好的運動表現 = 強大的身體素質 ➕ 精湛的專項技術</p>
      </div>

      <h3 class="text-xl font-bold text-orange-500 mb-2">🛠️ 分工合作，才能發揮最大戰力！</h3>
      <p>想要變強，你需要雙管齊下。但請記得，這兩者的訓練目標是不同的：</p>
      <ul class="space-y-4 my-4 text-gray-300">
        <li><strong>✅ 想增強身體素質？</strong><br/>你應該透過系統化的「力量訓練」來達成。這也是我們 B.S 力線體 最擅長的事，幫你打好身體的根基，讓你擁有應付日常活動與運動需求的力量。</li>
        <li><strong>✅ 想精進專項技巧？</strong><br/>那就必須交給「專業的專項教練」。只有在該領域大量累積經驗的人，才會知道最深層的門道與技巧。如果專項教練沒辦法教會你技術，單純的健身教練通常更難跨越這個門檻。</li>
      </ul>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">🌟 結語：投資你的「身體資產」</h3>
      <p>不管你是職業運動員、熱愛運動的素人，或是希望維持生活品質的銀髮族，都可以從適合自己的肌力訓練開始，慢慢累積力量。</p>
      <br/>
      <p>當你有了強大的肌力支撐，你的技術才能發揮得淋漓盡致，不會因為「力不從心」而留下遺憾。讓我們一起在 B.S 力線體，把身體素質練起來，讓你的運動表現跟著升級吧！🚀</p>
    `,
  },
  {
    id: 5,
    modified: "2026-09-08",
    title: "投資健康，從累積肌力開始：讓日常生活更有餘裕",
    excerpt:
      "在這個變動的時代，我們研究各種投資標的，卻常忽略了最重要的資產——「身體」。健身不只是為了變好看，更是一場守護生活品質的長期抗戰...",
    date: "2026-01-24",
    author: "呂承諺 教練",
    category: "教練觀點",
    tags: ["#肌力訓練", "#抗老化訓練", "#投資健康", "#呂承諺教練"],
    image: "/smart.webp",
    content: `
      <p>在這個變動的時代，我們研究各種投資標的，卻常忽略了最重要的資產——「身體」。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">健身，不只是為了「變好看」</h3>
      <p>很多人認為健身是為了追求外在，但其實，它是一場守護生活品質的長期抗戰。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">對抗老化，守護尊嚴</h3>
      <p>隨著年齡增長，肌肉會以每年 1% 到 2% 的速度流失。現在開始健身，是為了確保在未來的日子裡，我們依然能行動自如、步履輕盈，優雅且體面地老去。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">大腦升級，高效生活</h3>
      <p>科學證實，規律運動能有效促進血液循環，強化專注力與決策力。這也是為什麼許多頂尖企業家無論多忙，都會排入健身行程——因為健康的身體，是保持清醒大腦與高效產出的終極秘訣。</p>
    `,
  },
  {
    id: 4,
    title: "訓練後的恢復關鍵！全新「運動按摩」服務上線",
    excerpt:
      "為什麼練完會痠痛很久？除了休息，你還需要更主動的恢復。B.S 推出專業運動按摩，結合油壓與動態伸展，讓你的肌肉找回彈性...",
    date: "2025-01-06",
    author: "呂承諺 教練",
    category: "運動恢復",
    tags: ["#運動按摩", "#肌力訓練", "#筋膜放鬆", "#桃園運動按摩"],
    image: "/massage2.jpg",
    content: `
      <p>許多人在高強度的肌力訓練或格鬥課程後，往往忽略了「恢復」的重要性。其實，訓練只是破壞，真正的變強發生在修復的過程。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">為什麼你需要運動按摩？</h3>
      <p>不同於一般的休閒按摩，<strong>運動按摩 (Sports Massage)</strong> 更專注於肌肉的張力平衡與關節活動度。透過專業的手法，我們能協助您：</p>
      <ul class="list-disc pl-5 space-y-2 text-gray-300 my-4">
        <li>改善訓練後的延遲性肌肉痠痛 (DOMS)</li>
        <li>放鬆緊繃的筋膜，恢復肌肉彈性</li>
        <li>增加關節活動角度，提升運動表現</li>
      </ul>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">B.S 的運動按摩有什麼不同？</h3>
      <p>我們的服務不僅僅是「按壓」。在 <strong>70分鐘</strong> 的完整課程中，我們結合了：</p>
      <ol class="list-decimal pl-5 space-y-2 text-gray-300 my-4">
        <li><strong>深層油壓：</strong>利用精油介質，進行深層肌肉推展。</li>
        <li><strong>伸展運動：</strong>被動式的拉伸，放鬆平常難以伸展的死角。</li>
        <li><strong>觀念導正：</strong>教練會告訴你為什麼會緊繃，以及回家該如何自我保養。</li>
      </ol>
      <br/>
      <p>現在預約體驗價只要 <strong>$1,200</strong>，讓身體重新開機，為了下一次更強的訓練做準備！</p>
    `,
  },
  {
    id: 1,
    title: "為什麼桃園人都在找肌力訓練？對抗老化從現在開始",
    excerpt:
      "隨著年齡增長，肌肉流失是不可避免的過程。但在桃園，越來越多人意識到「肌力儲蓄」的重要性。這篇文章告訴你為什麼你需要開始訓練...",
    date: "2025-01-05",
    author: "陳麒舜 教練",
    category: "肌力訓練",
    tags: ["#桃園健身房", "#肌力訓練", "#抗老化訓練", "#桃園肌力訓練"],
    image: "/daily.webp",
    content: `
      <p>隨著年齡增長，肌肉流失是不可避免的過程，這在醫學上稱為「肌少症」。但在桃園，越來越多人意識到「肌力儲蓄」的重要性。這篇文章告訴你為什麼你需要開始訓練。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">肌力就是你的生活品質</h3>
      <p>很多人以為健身只是為了好看，其實對於現代人來說，肌力更是為了「好用」。無論是抱孫子、提重物，還是單純的上下樓梯，都需要足夠的肌力支撐。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">抗老化不是擦保養品，而是舉鐵</h3>
      <p>真正的抗老化，是由內而外的。骨質疏鬆是許多銀髮族的隱形殺手，而重量訓練（負重訓練）是目前科學證實最有效能增加骨質密度的運動之一。</p>
      <br/>
      <p>在 B.S 力線體，我們專注於安全且循序漸進的訓練，讓不同年齡層的學員都能找到適合自己的強度。</p>
    `,
  },
  {
    id: 2,
    title: "格鬥不只是打架！泰拳與散打帶給你的身體改變",
    excerpt:
      "想要釋放壓力同時燃燒脂肪嗎？格鬥訓練不僅能提升心肺功能，更能訓練反應與協調性。全立格鬥館長帶你認識這項迷人的運動...",
    date: "2024-12-28",
    author: "張立 教練",
    category: "格鬥教學",
    tags: ["#桃園泰拳", "#桃園散打", "#格鬥教學", "#MMA"],
    image: "/fight.webp",
    content: `
      <p>想要釋放壓力同時燃燒脂肪嗎？格鬥訓練不僅能提升心肺功能，更能訓練反應與協調性。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">全身性的協調運動</h3>
      <p>泰拳與散打不只是動手動腳，它需要核心的旋轉、下肢的推蹬以及上肢的擺動。這是一個極高效率的全身性運動。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">釋放壓力的最佳出口</h3>
      <p>現代人生活壓力大，擊打沙袋或手靶時的快感，是最好的紓壓方式。在 B.S 力線體，我們有專業的格鬥教練（全立格鬥），提供從基礎站姿到實戰技巧的完整教學。</p>
    `,
  },
  {
    id: 3,
    title: "銀髮族運動更要注意！專業教練告訴你如何安全增肌",
    excerpt:
      "長輩怕跌倒？越不動越容易跌倒！透過科學化的評估與指導，銀髮族也能安全地變強壯，找回生活的自主權...",
    date: "2024-12-15",
    author: "范哲瑋 教練",
    category: "銀髮族訓練",
    tags: ["#銀髮族訓練", "#桃園肌力", "#專業教練"],
    image: "/oldtraning.webp",
    content: `
      <p>長輩怕跌倒？其實，越不動越容易因為肌力不足而跌倒！透過科學化的評估與指導，銀髮族也能安全地變強壯。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">安全第一，強度第二</h3>
      <p>對於長者來說，關節的活動度與過往的傷病史是我們最重視的。我們會先進行動作檢測，確保在安全的範圍內進行負重。</p>
      <br/>
      <h3 class="text-xl font-bold text-orange-500 mb-2">找回生活的自主權</h3>
      <p>訓練的最終目的，是讓長輩在日常生活中更輕鬆。不管是去市場買菜、還是出國旅遊走更遠的路，強壯的身體都是最好的本錢。</p>
    `,
  },
];

const BSGymWebsite = ({ initialPage }) => {
  const [page, setPage] = useState(() => initialPage || resolvePage(window.location.pathname, window.location.search));
  const currentView = page.view;
  const selectedPostId = page.postId;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const selectedPost = BLOG_POSTS.find((post) => post.id === selectedPostId);
  const currentCanonicalUrl =
    currentView === "post" && selectedPost
      ? toAbsoluteUrl(articlePath(selectedPost.id))
      : currentView === "blog"
        ? toAbsoluteUrl("/articles")
        : currentView === "notfound" ? toAbsoluteUrl("/404") : SITE_URL;

  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let image = DEFAULT_IMAGE;
    let type = "website";

    if (currentView === "blog") {
      title = "桃園肌力訓練與健身知識｜B.S 力線體";
      description =
        "B.S 力線體教練團隊分享肌力訓練、銀髮族抗老化、泰拳散打 MMA、運動表現與恢復知識。";
    }

    if (currentView === "post" && selectedPost) {
      title = `${selectedPost.title}｜B.S 力線體`;
      description = selectedPost.excerpt;
      image = toAbsoluteUrl(selectedPost.image);
      type = "article";
    }

    if (currentView === "notfound") {
      title = "找不到這個頁面｜B.S 力線體";
      description = "您要找的頁面不存在，歡迎查看 B.S 力線體肌力訓練文章。";
    }
    document.documentElement.lang = "zh-TW";
    document.title = title;
    if (currentView !== "notfound") updateCanonicalUrl(currentCanonicalUrl);
    else document.head.querySelector('link[rel="canonical"]')?.remove();
    updateMetaTag("name", "description", description);
    updateMetaTag(
      "name",
      "robots",
      currentView === "notfound" ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);
    updateMetaTag("property", "og:image", image);
    updateMetaTag("property", "og:image:alt", title);
    updateMetaTag("property", "og:type", type);
    updateMetaTag("property", "og:url", currentCanonicalUrl);
    updateMetaTag("property", "og:site_name", "B.S 力線體");
    updateMetaTag("property", "og:locale", "zh_TW");
    updateMetaTag("name", "twitter:card", "summary_large_image");
    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);
    updateMetaTag("name", "twitter:image", image);

    const publishedMeta = document.head.querySelector(
      'meta[property="article:published_time"]'
    );
    if (currentView === "post" && selectedPost) {
      updateMetaTag(
        "property",
        "article:published_time",
        `${selectedPost.date}T00:00:00+08:00`
      );
    } else if (publishedMeta) {
      publishedMeta.remove();
    }
  }, [currentView, currentCanonicalUrl, selectedPost]);

  // SEO: 結構化數據 (JSON-LD)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: "B.S力線體",
    alternateName: "B.S Strength & Conditioning",
    image: DEFAULT_IMAGE,
    logo: `${SITE_URL}mark.jpg`,
    "@id": `${SITE_URL}#organization`,
    url: SITE_URL,
    telephone: "+886-936-624-385",
    address: {
      "@type": "PostalAddress",
      streetAddress: "壽星街60號1樓",
      addressLocality: "桃園區",
      addressRegion: "桃園市",
      postalCode: "330",
      addressCountry: "TW",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.9943462,
      longitude: 121.2934289,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "21:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:30" },
    ],
    priceRange: "$$",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=B.S+%E5%8A%9B%E7%B7%9A%E9%AB%94",
    areaServed: {
      "@type": "City",
      name: "桃園市",
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=100083143876394",
      "https://www.instagram.com/b.s_bigandstrong/",
    ],
    description:
      "桃園肌力與體能工作室 B.S力線體。由五位專業教練提供：一對一肌力與體能訓練、銀髮族抗老化訓練、泰拳、散打、MMA 綜合格鬥及運動按摩。立即預約！",
  };

  const articleSchema =
    currentView === "post" && selectedPost
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: selectedPost.title,
          description: selectedPost.excerpt,
          image: [toAbsoluteUrl(selectedPost.image)],
          datePublished: `${selectedPost.date}T00:00:00+08:00`,
          dateModified: `${selectedPost.modified || selectedPost.date}T00:00:00+08:00`,
          inLanguage: "zh-TW",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": currentCanonicalUrl,
          },
          author: {
            "@type": selectedPost.author.includes("團隊")
              ? "Organization"
              : "Person",
            name: selectedPost.author,
          },
          publisher: {
            "@type": "Organization",
            "@id": `${SITE_URL}#organization`,
            name: "B.S 力線體",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}mark.jpg`,
            },
          },
        }
      : null;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowMobileDock(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncPage = () => setPage(resolvePage(window.location.pathname, window.location.search));
    window.addEventListener("popstate", syncPage);
    const params = new URLSearchParams(window.location.search);
    if (window.location.pathname === "/" && (params.has("article") || params.get("view") === "blog")) {
      const resolved = resolvePage("/", window.location.search);
      if (resolved.view !== "notfound") {
        window.history.replaceState({}, "", resolved.view === "post" ? articlePath(resolved.postId) : "/articles");
      }
    }
    return () => window.removeEventListener("popstate", syncPage);
  }, []);

  // Links that specifically request a collapsed section should reveal that section.
  useEffect(() => {
    if (currentView !== "home") return;
    const openRequestedInfo = () => {
      if (window.location.hash === "#parking") document.querySelector("#parking .parking-more")?.setAttribute("open", "");
      if (window.location.hash === "#senior-training") document.querySelector("#senior-training .visit-faq details")?.setAttribute("open", "");
    };
    openRequestedInfo();
    window.addEventListener("hashchange", openRequestedInfo);
    return () => window.removeEventListener("hashchange", openRequestedInfo);
  }, [currentView]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const scrollToSection = (id) => {
    if (currentView !== "home") {
      window.location.assign(`/#${id}`);
      return;
    }
    if (id === "parking") document.querySelector("#parking .parking-more")?.setAttribute("open", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="font-sans text-gray-100 bg-neutral-900 min-h-screen selection:bg-orange-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
      )}

      <nav
        className={`site-nav fixed w-full z-50 transition-all duration-300 ${
          scrolled || currentView !== "home"
            ? "bg-neutral-900/95 shadow-lg backdrop-blur-sm py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <a
            href="/"
            aria-label="B.S 力線體首頁"
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/mark.jpg"
              alt="桃園健身房 B.S力線體 Logo - 專業肌力與體能訓練"
              className="h-14 w-auto object-contain transition-transform group-hover:scale-105 rounded-full border-2 border-orange-500/20"
              onError={(e) => {
                e.target.style.display = "none";
                if (e.target.src.includes("mark.jpg"))
                  e.target.src = "/logo.png";
              }}
            />
            <div className="text-2xl font-bold tracking-tighter text-white group-hover:opacity-90 transition-opacity flex items-center gap-1">
              B.S <span className="text-orange-500">力線體</span>
            </div>
          </a>

          <div className="site-nav-links hidden lg:flex items-center gap-6 text-sm font-medium tracking-wide">
            <a
              href="/#start-here" onClick={() => setIsMenuOpen(false)}
              className="hover:text-orange-500 transition-colors"
            >
              開始訓練
            </a>
            <a
              href="/#schedule" onClick={() => setIsMenuOpen(false)}
              className="hover:text-orange-500 transition-colors"
            >
              課表與費用
            </a>
            <a
              href="/#team" onClick={() => setIsMenuOpen(false)}
              className="hover:text-orange-500 transition-colors"
            >
              教練團隊
            </a>
            <a
              href="/#reviews" onClick={() => setIsMenuOpen(false)}
              className="hover:text-orange-500 transition-colors"
            >
              學員見證
            </a>
            <a
              href="/articles"
              className={`transition-colors flex items-center gap-1 ${
                currentView === "blog" || currentView.startsWith("post")
                  ? "text-orange-500 font-bold"
                  : "hover:text-orange-500"
              }`}
            >
              <BookOpen size={16} /> 精選文章
            </a>
            <a
              href="/#location" onClick={() => setIsMenuOpen(false)}
              className="hover:text-orange-500 transition-colors"
            >
              交通與聯絡
            </a>
            <a
              href="/#contact" onClick={() => setIsMenuOpen(false)}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              <CalendarCheck size={16} /> 預約體驗
            </a>
          </div>

          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "關閉導覽選單" : "開啟導覽選單"}
              aria-expanded={isMenuOpen}
              className="text-white focus:outline-none p-2"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-neutral-800 shadow-xl border-t border-neutral-700 animate-in slide-in-from-top-5">
            <div className="flex flex-col p-4 gap-4 text-center">
              <a
                href="/#start-here" onClick={() => setIsMenuOpen(false)}
                className="py-2 hover:text-orange-500 border-b border-neutral-700/50"
              >
                開始訓練
              </a>
              <a
                href="/#schedule" onClick={() => setIsMenuOpen(false)}
                className="py-2 hover:text-orange-500 border-b border-neutral-700/50"
              >
                課表與費用
              </a>
              <a
                href="/#team" onClick={() => setIsMenuOpen(false)}
                className="py-2 hover:text-orange-500 border-b border-neutral-700/50"
              >
                教練團隊
              </a>
              <a
                href="/articles"
                className="py-2 hover:text-orange-500 text-orange-400 font-bold border-b border-neutral-700/50 flex items-center justify-center gap-2"
              >
                <BookOpen size={18} /> 精選文章
              </a>
              <a
                href="/#reviews" onClick={() => setIsMenuOpen(false)}
                className="py-2 hover:text-orange-500 border-b border-neutral-700/50"
              >
                學員見證
              </a>
              <a
                href="/#location" onClick={() => setIsMenuOpen(false)}
                className="py-2 hover:text-orange-500 border-b border-neutral-700/50"
              >
                交通與聯絡
              </a>
              <a
                href="/#contact" onClick={() => setIsMenuOpen(false)}
                className="py-3 bg-orange-600 text-white rounded-lg font-bold shadow-md active:scale-95 transition-transform"
              >
                立即預約
              </a>
            </div>
          </div>
        )}
      </nav>

      <main>
        {currentView === "notfound" && <div className="pt-40 pb-24 text-center"><h1 className="text-3xl font-bold mb-6">找不到這個頁面</h1><a className="text-orange-400 underline" href="/articles">查看所有文章</a></div>}
        {currentView === "home" && (
          <HomePageContent scrollToSection={scrollToSection} />
        )}
        {currentView === "blog" && <ArticleLibrary posts={BLOG_POSTS} />}
        {currentView === "post" && (
          <BlogPost postId={selectedPostId} />
        )}
      </main>

      <footer className="site-footer bg-neutral-950 py-12 text-sm text-gray-500 border-t border-neutral-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
                B.S 力線體
              </h2>
              <p className="mb-1">桃園市桃園區壽星街60號1樓</p>
              <p className="mb-1">週日至週五 10:00–21:30｜週六 10:00–15:30</p>
              <p>0936-624-385</p>
            </div>
            <div className="text-center md:text-right">
              <p>
                © {new Date().getFullYear()} B.S Strength & Conditioning. All
                rights reserved.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-neutral-900 text-center">
            <p className="max-w-3xl mx-auto text-gray-500 leading-relaxed mb-5">
              B.S 力線體是位於桃園區的肌力與體能訓練工作室，提供私人教練、
              團體肌力課、銀髮族抗老化訓練、泰拳散打 MMA 與運動按摩服務。
            </p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs">
              <a
                href="/#schedule" onClick={() => setIsMenuOpen(false)}
                className="hover:text-orange-500 transition-colors"
              >
                桃園肌力課程與費用
              </a>
              <a
                href="/#team" onClick={() => setIsMenuOpen(false)}
                className="hover:text-orange-500 transition-colors"
              >
                專業教練團隊
              </a>
              <a
                href="/articles"
                className="hover:text-orange-500 transition-colors"
              >
                肌力與體能知識
              </a>
              <a
                href="/#location" onClick={() => setIsMenuOpen(false)}
                className="hover:text-orange-500 transition-colors"
              >
                停車、地址與聯絡方式
              </a>
            </div>
          </div>
        </div>
      </footer>
      {showMobileDock && !isMenuOpen && <MobileTrainingDock />}
    </div>
  );
};

// --- View Components ---


const BlogPost = ({ postId }) => {
  const [copied, setCopied] = useState(false);
  const post = BLOG_POSTS.find((p) => p.id === postId);

  if (!post)
    return <div className="pt-32 text-center text-white">文章不存在</div>;

  const handleShareClick = () => {
    // 使用 document.execCommand 作為複製功能
    const url = window.location.href;
    const textArea = document.createElement("textarea");
    textArea.value = url;
    // 將 textarea 移出畫面外，避免破壞版面
    textArea.style.position = "absolute";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();

    try {
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    } finally {
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="editorial-article pt-24 pb-12 min-h-screen bg-neutral-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <a
            href="/articles"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} /> 返回文章列表
          </a>

          <button
            onClick={handleShareClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
              copied
                ? "bg-green-500/20 text-green-400 border border-green-500/50"
                : "bg-neutral-800 text-gray-300 hover:text-white hover:bg-neutral-700 border border-neutral-700"
            }`}
          >
            {copied ? (
              <>
                <Check size={16} /> 已複製網址
              </>
            ) : (
              <>
                <Share2 size={16} /> 分享文章
              </>
            )}
          </button>
        </div>

        <div className="editorial-article-header mb-10">
          <p className="editorial-kicker">B.S / TRAINING NOTES</p>
          <div className="flex gap-2 mb-4 flex-wrap">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-orange-400 text-sm font-medium bg-orange-500/10 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="article-meta-row flex items-center gap-6 text-gray-400 text-sm border-b border-neutral-700 pb-8">
            <span className="flex items-center gap-2">
              <User size={16} /> {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={16} /> {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Tag size={16} /> {post.category}
            </span>
          </div>
        </div>

        {post.videoId ? <ArticleVideo key={post.id} post={post} /> : <div className="rounded-2xl overflow-hidden mb-12 shadow-2xl border border-neutral-700 bg-neutral-950 flex justify-center">
          <img
            src={post.image}
            alt={post.imageAlt || `桃園健身房 B.S力線體 - 文章圖片：${post.title}`}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto max-h-[85vh] object-contain"
          />
        </div>

        }
        {[10, 13].includes(post.id) && <p className="mb-8 p-4 bg-orange-500/10 rounded-xl text-orange-200">報名前提醒：所有團體課程（含長者肌力班）皆限 65 歲以下；超過 65 歲請洽私人一對一訓練。</p>}
        <article className="editorial-article-body prose prose-invert prose-lg max-w-none text-gray-300 leading-loose">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
        <RelatedArticles post={post} posts={BLOG_POSTS} />

        <div className="mt-16 bg-neutral-800 p-8 rounded-2xl border border-neutral-700 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            覺得這篇文章有幫助嗎？
          </h3>
          <p className="text-gray-400 mb-6">
            如果您想在桃園開始肌力與體能訓練，歡迎來 B.S
            力線體聊聊您的目標，選擇適合自己的課程。
          </p>
          <a
            href="https://line.me/ti/p/~rockon12319"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1"
          >
            <MessageCircle size={20} /> 立即預約教練諮詢
          </a>
        </div>
      </div>
    </div>
  );
};

const HomePageContent = ({ scrollToSection }) => {
  return (
    <>
      <section id="home" className="studio-hero">
        <div className="studio-hero-media">
          <img
            src="/yoyi.jpg"
            alt="桃園 B.S 力線體學員在工作室進行壺鈴肌力訓練"
            fetchPriority="high"
            decoding="async"
            className="studio-hero-photo"
          />
          <div className="studio-hero-shade" aria-hidden="true" />
          <div className="studio-hero-photo-label" aria-hidden="true">
            <b>TRAINING IN TAIYUAN</b><span>真實訓練 · 自由重量</span>
          </div>
        </div>
        <div className="studio-hero-inner">
          <div className="studio-hero-copy">
            <p className="studio-kicker"><span aria-hidden="true" /> B.S 力線體｜桃園健身工作室</p>
            <h1>把力量，<br />練回生活。<span>桃園肌力訓練｜私人教練與小班團課</span></h1>
            <p className="studio-hero-lead">從新手到銀髮族，跟著教練練得更強壯。<br />把訓練累積的力量，帶回每一天。</p>
            <div className="studio-hero-actions">
              <a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" aria-describedby="hero-booking-guide" className="studio-cta-primary">
                <MessageCircle size={20} aria-hidden="true" />加 LINE 預約體驗
              </a>
              <a href="/#schedule" className="studio-cta-secondary">
                課表與費用 <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p id="hero-booking-guide" className="studio-hero-guide">加好友後，傳送想上的課程、年齡、居住地區與方便時段。</p>
            <a href="/#location" className="studio-hero-location"><MapPin size={16} aria-hidden="true" />桃園市桃園區壽星街 60 號 · 地圖與停車</a>
          </div>
        </div>
        <div className="studio-hero-footer">
          <div className="studio-hero-footer-inner"><span><b>5</b> 位專項教練</span><span><b>1:1</b> 私人教練</span><span><b>0</b> 基礎也能開始</span><a href="/#studio-story">看訓練日常 <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>

      <nav className="home-quick-links" aria-label="首頁快速導覽">
        <div className="editorial-shell">
          <a href="/#schedule">課程費用 <ArrowRight size={14} aria-hidden="true" /></a>
          <a href="/#weekly-schedule">每週課表 <ArrowRight size={14} aria-hidden="true" /></a>
          <a href="/#team">教練介紹 <ArrowRight size={14} aria-hidden="true" /></a>
          <a href="/#location">交通停車 <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
      </nav>

      <StartPaths />

      <section id="senior-training" aria-labelledby="senior-heading" className="scroll-mt-20 bg-neutral-900 px-4 py-8 md:py-12 studio-start">
        <div className="editorial-shell start-visit-grid">
          <div className="start-visit-intro"><p className="editorial-kicker">FIRST VISIT · 初次到店</p><h2 id="senior-heading">第一次來上課？</h2><p>不用自己摸索適合的課程。先跟教練說說你的需求，確認費用與時間，再安心開始。</p><a href="/#contact" className="start-visit-link">了解預約方式 <ArrowRight size={17} aria-hidden="true" /></a></div>
          <div className="visit-faq rounded-2xl border border-neutral-700 bg-neutral-800 divide-y divide-neutral-700">
            <details className="group px-5 md:px-6">
              <summary className="flex items-center justify-between gap-3 py-5 cursor-pointer font-bold text-white">替爸媽選課 <ChevronDown size={20} aria-hidden="true" className="text-orange-300 group-open:rotate-180" /></summary>
              <div className="pb-5 space-y-3 leading-relaxed text-gray-200">
                <p>可以由家人先詢問。告訴教練爸媽平常的活動情形，以及最想改善的事，例如從椅子起身或提菜回家。</p>
                <p>團體課程限 65 歲以下，包含長者肌力班。超過 65 歲請洽私人一對一訓練。</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-orange-300 underline underline-offset-4">
                  <a href="/articles/senior-personal-strength-training">看長者上課影片</a>
                  <a href="/articles/taoyuan-personal-training-benefits">了解私人一對一</a>
                  <a href="/articles/senior-home-chair-stand-training">長輩居家練習</a>
                </div>
              </div>
            </details>
            <details className="group px-5 md:px-6">
              <summary className="flex items-center justify-between gap-3 py-5 cursor-pointer font-bold text-white">體驗預約流程 <ChevronDown size={20} aria-hidden="true" className="text-orange-300 group-open:rotate-180" /></summary>
              <ol className="list-decimal pl-6 pb-5 space-y-3 text-gray-200 leading-relaxed">
                <li><a href="https://line.me/ti/p/~rockon12319" className="text-orange-300 underline underline-offset-4" target="_blank" rel="noopener noreferrer">加 LINE 告訴教練你的需求</a>，若有活動限制也請一起告知。</li>
                <li>和教練確認<a href="/#schedule" className="text-orange-300 underline underline-offset-4">課程費用</a>與可約時段，先看<a href="/#location" className="text-orange-300 underline underline-offset-4">交通與停車資訊</a>，評估往返是否方便。</li>
                <li>雙方確認預約後，依約到店。教練會依你的經驗與能力安排體驗。</li>
              </ol>
            </details>
          </div>
        </div>
      </section>

      <section id="schedule" className="studio-schedule editorial-section">
        <div className="editorial-shell">
          <StudioHeading number="02" english="CLASSES & PRICING" title="桃園肌力課程與透明費用" description="價格公開透明，專業高品質，無強迫推銷。選擇適合自己的課程與上課時段。" />
          <div className="studio-pricing-grid">
            <div id="private-training" className="studio-price-column">
              <div className="studio-price-card bg-neutral-900 rounded-2xl shadow-xl border border-neutral-700/50 overflow-hidden group hover:border-orange-500/40 transition-colors h-full">
                <div className="relative h-56 overflow-hidden bg-neutral-800">
                  <img
                    src="/1V1.jpg"
                    alt="桃園一對一私人教練 - B.S 力線體"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-block text-sm font-bold text-orange-300 mb-1">
                      一對一專業指導
                    </span>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      <span className="bg-orange-500 w-2 h-8 rounded-full"></span>
                      桃園私人教練課程
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="studio-price-column">
                    <div className="border-b border-neutral-700/50 pb-4">
                      <h4 className="text-lg font-bold text-orange-400 mb-2">
                        一對一私人教練
                      </h4>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400">單堂體驗</span>
                        <span className="text-xl font-bold">$1,800</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">十堂課程</span>
                        <span className="text-xl font-bold">$15,000</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-orange-400 mb-2">
                        一對二私人教練{" "}
                        <span className="text-xs font-normal text-gray-500 ml-2">
                          (需評估)
                        </span>
                      </h4>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400">單堂體驗</span>
                        <span className="text-xl font-bold">$2,400</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">十堂課程</span>
                        <span className="text-xl font-bold">$20,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="group-training" className="studio-price-column group-price-column">
              <div className="studio-price-card bg-neutral-900 rounded-2xl shadow-xl border border-neutral-700/50 overflow-hidden group hover:border-green-500/40 transition-colors">
                <div className="relative h-52 overflow-hidden bg-neutral-800">
                  <img
                    src="/daily.webp"
                    alt="桃園肌力訓練團體班 - 銀髮族與抗老化"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-block text-sm font-bold text-green-300 mb-1">
                      小班制肌力訓練
                    </span>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      <span className="bg-green-500 w-2 h-8 rounded-full"></span>
                      桃園肌力團體班
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-neutral-700/50 pb-3">
                      <div>
                        <span className="block font-bold">單堂團體課程</span>
                        <span className="text-xs text-gray-400">單次參加</span>
                      </div>
                      <span className="text-2xl font-bold text-green-400">
                        $600
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b border-neutral-700/50 pb-2">
                      <div>
                        <span className="block font-bold">初階肌力班</span>
                        <span className="text-xs text-gray-500">
                          八堂課 / 為期八週
                        </span>
                      </div>
                      <span className="text-xl font-bold text-green-400">
                        $3,600
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b border-neutral-700/50 pb-2">
                      <div>
                        <span className="block font-bold">進階肌力班</span>
                        <span className="text-xs text-gray-500">
                          八堂課 / 為期八週
                        </span>
                      </div>
                      <span className="text-xl font-bold text-green-400">
                        $3,600
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="block font-bold">長者肌力班</span>
                        <span className="text-xs text-gray-500">
                          八堂課 / 為期八週
                        </span>
                      </div>
                      <span className="text-xl font-bold text-green-400">
                        $3,600
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="rounded-xl border border-green-500/30 bg-green-500/5 p-5" aria-label="企業班開班說明">
                <h4 className="font-bold text-green-300 mb-2">企業班｜4 人以上可開班</h4>
                <p className="text-sm text-gray-300 leading-relaxed">開課時間可與教練討論，收費方式與團體課程相同。</p>
              </aside>

            </div>
            <div id="massage-training" className="studio-price-column">
              <div className="studio-price-card bg-neutral-900 rounded-2xl shadow-xl border border-neutral-700/50 overflow-hidden group hover:border-purple-500/40 transition-colors">
                <div className="relative h-48 overflow-hidden bg-neutral-800">
                  <img
                    src="/massage1.jpg"
                    alt="桃園運動按摩與筋膜放鬆"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-block text-sm font-bold text-purple-300 mb-1">
                      70 分鐘運動按摩
                    </span>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      <span className="bg-purple-500 w-2 h-8 rounded-full"></span>
                      專業運動按摩修復
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="block font-bold flex items-center gap-2">
                          運動按摩{" "}
                          <Sparkles size={14} className="text-purple-400" />
                        </span>
                        <span className="text-xs text-gray-400 block mb-1">
                          70分鐘 / 油壓
                        </span>
                        <span className="text-xs text-gray-500 block">
                          包含伸展運動與觀念導正
                        </span>
                      </div>
                      <span className="text-xl font-bold text-purple-400">
                        $1,200
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <details className="studio-more-info pricing-help"><summary><span>不知道怎麼選課？</span><ChevronDown size={20} aria-hidden="true" /></summary><CourseFinder /></details>
            </div>
          </div>
              <div className="bg-neutral-800/50 p-4 rounded-xl text-sm text-gray-400 flex gap-2 items-start">
                <div className="min-w-[4px] h-full bg-yellow-500 rounded-full"></div>
                <p>
                  所有團體課程（包含長者肌力班）皆限 65 歲以下；超過 65 歲請洽私人一對一訓練。團體課程可以請假，但不予補課及退費。報名請私訊或加
                  LINE。
                </p>
              </div>
            <div id="weekly-schedule" className="studio-weekly bg-neutral-900 p-6 rounded-2xl border border-neutral-700/50">
              <div className="flex items-center gap-3 mb-6">
                <CalendarCheck className="text-orange-500" size={28} />
                <h3 className="text-2xl font-bold">每週團體課表</h3>
              </div>
              <p className="text-base leading-relaxed text-orange-200 mb-6">所有團課含長者肌力班皆限 65 歲以下；超過 65 歲請洽私人一對一訓練。</p>

              <div className="studio-weekly-grid">
                <ScheduleItem
                  day="星期一"
                  classes={[
                    {
                      time: "19:30 - 20:50",
                      title: "進階肌力班",
                      coach: "阿瑋教練",
                      beginnerFriendly: true,
                    },
                  ]}
                />

                <ScheduleItem
                  day="星期二"
                  classes={[
                    {
                      time: "20:00 - 21:20",
                      title: "進階肌力班",
                      coach: "阿瑋教練",
                      beginnerFriendly: true,
                    },
                  ]}
                />

                <ScheduleItem
                  day="星期三"
                  classes={[
                    { time: "20:00 - 21:20", title: "進階肌力班", coach: "阿瑋教練" },
                  ]}
                />

                <ScheduleItem
                  day="星期四"
                  accent="green"
                  classes={[
                    { time: "18:00 - 19:20", title: "進階肌力班", coach: "麒舜教練" },
                    {
                      time: "19:30 - 20:50",
                      title: "長者肌力班",
                      coach: "麒舜教練",
                      beginnerFriendly: true,
                    },
                  ]}
                />

                <ScheduleItem
                  day="星期六"
                  classes={[
                    {
                      time: "14:00 - 15:20",
                      title: "初階肌力班",
                      coach: "承諺教練",
                      beginnerFriendly: true,
                    },
                  ]}
                />

                <ScheduleItem
                  day="星期日"
                  accent="red"
                  classes={[
                    { time: "18:00 - 19:00", title: "泰拳 Muay Thai", coach: "麒舜教練" },
                    { time: "19:00 - 20:00", title: "柔術 Jiu-Jitsu", coach: "張立教練" },
                  ]}
                />
              </div>
            </div>


          <div className="price-action"><p>還不確定哪一種課程適合你？先跟教練聊聊。</p><a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />加 LINE 詢問課程</a></div>
        </div>
      </section>

      <section id="reviews" className="studio-reviews editorial-section">
        <div className="editorial-shell">
          <StudioHeading number="03" english="REAL VOICES" title="聽聽學員怎麼說。" description="以下節錄自 Google 商家公開評論，可點連結閱讀完整內容。" />
          <div className="studio-review-stars" aria-label="五星評論節錄">{[1,2,3,4,5].map((star) => <Star key={star} size={22} fill="currentColor" aria-hidden="true" />)}<span>真實評論 · 在地學員的訓練體驗</span></div>
          <div className="studio-review-grid grid md:grid-cols-3 gap-6 mb-12">
            <ReviewCard name="大嘴魚" tag="理解訓練方法"
              content="讓新手知道為何以及如何而練"
              source="https://maps.app.goo.gl/DLg7R4qhPn5KZiLP9" />
            <ReviewCard name="wangyuyun" tag="新手友善與尊重"
              content="教練對女性學員有充分的協助與尊重，以及新手友善。"
              source="https://maps.app.goo.gl/mpocbg7jvMqxMJg98" />
            <ReviewCard name="水豚特務" tag="學會自主訓練"
              content="也學習到很多自由訓練的技巧跟正確觀念！"
              source="https://maps.app.goo.gl/jyNFeGhig8yB2fHK9" />
          </div>

          <div className="text-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=B.S+力線體"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-700 hover:border-orange-500 text-white px-8 py-4 rounded-xl transition-all hover:-translate-y-1 shadow-lg"
            >
              <MapPin size={20} aria-hidden="true" />
              <span className="font-bold">前往 Google 看更多桃園在地評論</span>
              <ExternalLink size={18} className="text-gray-400" />
            </a>
          </div>
        </div>
      </section>

      <section id="team" className="studio-team editorial-section">
        <div className="editorial-shell">
          <StudioHeading number="04" english="MEET THE COACHES" title="認識 B.S 力線體的 5 位教練" description="從肌力與體能到格鬥教學，依照您的目標、經驗與身體狀況，找到適合的教練。" />
          <div className="studio-coach-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CoachCard
              name="陳麒舜"
              title="肌力與體能 / 格鬥教練"
              image="/coach-shun.jpg"
              lineId="rockon12319"
              phone="0936-624-385"
              certifications={[
                "ACE-CPT 國際私人教練",
                "CTSSN 運動營養專認證",
                "WBC 國際高階拳擊證照",
                "EMT1 初級救護技術員",
                "台灣保健運動協會-硬式壺鈴授課教練",
                "IHA 國際保健協會運動按摩技術員",
                "中華民國泰國拳協會C級運動裁判證",
                "G動學上、下肢整合研習",
                "怪獸訓練 (教練俱樂部第11期、動作控制、課程設計)",
              ]}
              expertise={[
                "肌力與體能訓練",
                "銀髮族抗老化訓練",
                "泰拳、散打、柔術、綜合格鬥",
                "筋膜舒緩、痠痛緩解",
              ]}
              achievements={[
                "2015年 桃園市長盃散打 亞軍",
                "2015年 全國乙組散打搏擊錦標賽 亞軍",
                "2016年 全國乙組散打搏擊錦標賽 亞軍",
                "2016年 WAKO踢拳擊全國錦標賽 亞軍",
                "2017年 桃園市長盃散打搏擊 冠軍",
                "2017年 WAKO踢拳擊錦標賽 冠軍",
                "2024年 桃園市第五屆泰拳交流賽優勝",
                "2025年 桃園市鑫利通盃泰拳優勝",
                "2025年 桃園泰拳市長盃泰拳錦標賽優勝",
              ]}
              altText="桃園肌力與體能教練 陳麒舜"
            />

            <CoachCard
              name="呂承諺"
              title="專業私人教練"
              image="/coach-yan.jpg"
              lineId="ian3457"
              phone="0986-903-826"
              certifications={[
                "怪獸訓練：C級",
                "G動學上肢整合(肌動學、骨頭學、解剖學)",
                "G動學下肢整合(肌動學、骨頭學、解剖學)",
                "IHA 國際保健協會運動按摩技術員",
                "怪獸訓練-動作控制、學習、檢測與矯正",
              ]}
              expertise={[
                "肌力與體能訓練",
                "銀髮族抗老化訓練",
                "泰拳、散打",
                "筋膜舒緩、肌肉放鬆",
              ]}
              achievements={[
                "2020 全國乙組散打 第三名",
                "2021 全國乙組散打 冠軍",
              ]}
              altText="桃園肌力訓練與運動按摩教練 呂承諺"
            />

            <CoachCard
              name="范哲瑋"
              title="肌力與體能教練"
              image="/coach-wei.jpg"
              lineId="fan_jhewei"
              phone="0979-509-068"
              certifications={[
                "怪獸訓練證照：抗老化肌力與體能教練認證",
                "怪獸訓練證照：B級肌力與體能教練認證",
                "中華民國運動教練學會-丙級肌力與體能教練（何立安教官授課）",
                "亞洲教練科學會-肌力與體能B級教練證",
                "台灣保健運動協會-硬式壺鈴授證教練",
              ]}
              education={[
                "KAT-私人教練培訓班",
                "G動學 動作概論呼吸與核心",
                "怪獸訓練-動作控制、學習、檢測與矯正",
                "怪獸訓練-體能教練俱樂部第十一期",
                "怪獸訓練-體能教練研究班第十三、十四期",
                "怪獸訓練-課程設計、技術、課表、週期及身心準備",
              ]}
              expertise={[
                "肌力與體能訓練",
                "銀髮族抗老化訓練",
                "循序漸進建立肌力",
                "提升日常動作能力",
              ]}
              achievements={[
                "42公里 馬陵生態園區山地馬拉松 分組第二名",
                "25公里 北北基山地超半程馬拉松 分組第三名",
                "一日桃園高雄單日騎行 365 公里",
                "單車北進、單車西進武嶺",
                "2023年 第一屆台灣大力士比賽完賽",
              ]}
              altText="桃園銀髮族抗老化教練 范哲瑋"
            />

            <CoachCard
              name="陳麒智"
              title="私人教練"
              image="/coach-zhi.jpg"
              lineId="歡迎洽詢官方LINE"
              phone=""
              certifications={[
                "ACE 美國國家運動協會私人教練認證",
                "AFAA 美國有氧體適能協會兒童體適能研習證書",
                "TRX-STC 懸吊訓練師",
                "Afaa-WT國際重量訓練指導員",
                "台灣運動保健協會-硬式壺鈴教練",
                "G動學 (上肢整合、下肢整合、動作概論呼吸與核心)",
                "Dr.John Rusin無痛表現訓練",
                "馬力舉重 Level 1",
                "怪獸訓練中心 (動作控制、課程設計、年長者訓練研習)",
              ]}
              expertise={[
                "肌力與體能訓練",
                "兒童體適能",
                "懸吊訓練",
                "壺鈴訓練",
                "動作控制與矯正",
              ]}
              achievements={[
                "2012 全國業餘泰拳錦標賽 銀牌",
                "2013 海峽兩岸暨港澳地區泰拳邀請賽國家代表選手第四名",
                "2013 全國散打搏擊錦標賽 銀牌",
                "2013 桃園市市長盃博擊錦標賽 銀牌",
                "2013 北大盃全國大專散打搏擊錦標賽 銀牌",
                "2014 WAKO 踢拳道全國錦標賽 銅牌",
                "2014 全國業餘泰拳錦標賽 銅牌",
                "2015 桃園市市長盃博擊錦標賽 銀牌",
                "2015 WAKO踢拳道國錦標賽 金牌",
                "2022 總統盃單項臥舉 銅牌",
                "2023 新北市出力館盃單項臥舉 銅牌",
              ]}
              altText="桃園壺鈴與私人教練 陳麒智"
            />

            <CoachCard
              name="張立"
              title="全立格鬥館長 / 格鬥教練"
              image="/coach-li.jpg"
              lineId="@989qoqeb"
              phone=""
              certifications={["中華民國泰拳C級教練", "ACE-CPT私人教練證照"]}
              expertise={["泰拳", "散打", "MMA綜合格鬥", "肌力訓練"]}
              achievements={[
                "2011 全國散打56公斤冠軍",
                "2011 陽明盃散打56公斤冠軍",
                "2012 參加IFMA世界業餘泰拳60公斤",
                "2012 全國業餘泰拳54公斤亞軍",
                "2013 全國業餘泰拳60公斤亞軍",
                "2014 參加IFMA世界大學泰拳比賽",
                "2014 兩岸四地泰拳邀請賽54公斤銀牌",
                "2015 兩岸四地泰拳邀請賽57公斤銅牌",
                "2015 全國業餘泰拳60公斤冠軍",
                "2017 桃園縣縣長盃60公斤冠軍",
                "2020-2024 WOTD MMA雛量級7連勝",
                "2024 參加AMMA雛量級亞錦賽",
                "2025 參加AMMA雛量級國手選拔冠軍",
                "2026 亞洲格鬥錦標賽國手",
              ]}
              customAction={{
                text: "想練MMA? 去全立格鬥找張立",
                url: "https://www.google.com/maps/place/%E5%85%A8+%E7%AB%8B+%E6%A0%BC+%E9%AC%A5/@24.9630095,121.2603245,985m/data=!3m2!1e3!4b1!4m6!3m5!1s0x346819f83462c0b1:0x52cc93ee6224fa3c!8m2!3d24.9630047!4d121.2628994!16s%2Fg%2F11x0c6ypq0?authuser=0&entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D",
              }}
              isSpecial={true}
              altText="桃園MMA散打教練 張立 (全立格鬥館長)"
            />
          </div>
        </div>
      </section>

      <StudioStory />

      <section id="about" className="studio-about editorial-section">
        <div className="editorial-shell">
          <StudioHeading number="06" english="OUR PHILOSOPHY" title="我們為什麼重視肌力？" description="我們位於桃園市桃園區壽星街（近桃園市政府），由五位專項教練組成團隊，重視教學品質與學員的實際進步，依照不同需求安排訓練。" />
          <div className="studio-manifesto">
            <p>「肌力訓練是我們最重視的事情，<strong>我們幫助別人變強壯，</strong>無論年齡都應該要訓練累積肌力財富。」</p>
            <div><span>B.S 力線體</span><small>STRENGTH FOR LIFE</small></div>
          </div>

          <details className="studio-more-info about-more">
            <summary><span>認識我們的訓練專業</span><ChevronDown size={20} aria-hidden="true" /></summary>
          <div className="studio-about-grid grid md:grid-cols-3 gap-8 mt-12">
            <FeatureCard
              image="/Pistol Squat.jpg"
              title="肌力與體能專業"
              description="我們不只追求體態線條，更重視身體的實質強壯。透過科學化的壓力刺激（訓練），有助於提升肌力與動作能力，支持日常活動與運動表現；課程會依照每個人的狀況調整。"
              altText="桃園肌力訓練與體能專業教學"
            />
            <FeatureCard
              image="/fight.webp"
              title="桃園格鬥與防身"
              description="結合散打、泰拳與綜合格鬥（MMA）元素，提供高強度的體能訓練與實用的防身技巧。不僅能釋放壓力，更能訓練反應速度與協調性。"
              altText="桃園散打泰拳MMA格鬥教學"
            />
            <FeatureCard
              image="/oldtraning.webp"
              title="全年齡層與銀髮族教學"
              description="從兒童體適能到銀髮族抗老化訓練。我們深知不同年齡層的需求，提供安全且循序漸進的指導，讓運動成為全家人的健康習慣。"
              altText="桃園銀髮族抗老化肌力訓練"
            />
          </div>
          </details>
        </div>
      </section>

      <StudioEditorial posts={BLOG_POSTS} />

      <section id="faq" className="studio-faq editorial-section">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              常見問題 FAQ
            </h2>
            <p className="text-gray-400">
              解答您對桃園 B.S 力線體訓練的所有疑問
            </p>
          </div>

          <div className="space-y-4">
            <FaqItem
              question="我完全沒有運動經驗，可以參加嗎？"
              answer="當然可以！我們的初階肌力班和一對一教練課程，都是專為新手與零基礎的學員設計的。教練會從最基礎的呼吸和動作模式開始教起，陪您循序漸進地學習，依照動作能力調整難度。"
            />
            <FaqItem
              question="請問附近好停車嗎？"
              answer="可以，附近有 Times 桃園仁愛路停車場，以及文中路 7-ELEVEN 文中門市旁的全方位停車場文中站。下方有兩個停車場的導航連結，以及從文中站走到工作室的紅線捷徑圖。"
              linkTo="parking"
              linkLabel="查看停車位置與步行路線"
              scrollToSection={scrollToSection}
            />
            <FaqItem
              question="上課需要準備什麼裝備？"
              answer="您只需要穿著舒適的運動服裝、赤足訓練或是準備乾淨的室內運動鞋，並攜帶毛巾即可（工作室內備有飲水機及廁所）。如果是格鬥課程，工作室會提供公用拳套，若有個人衛生考量也可自行購買。"
            />
            <FaqItem
              question="請問收費方式？需要綁約嗎？"
              answer="我們的價格公開透明，私人課程與團體課程分開計費，無強迫推銷，詳細方案請參考上方的「課程與費用」區塊，皆不需綁定長期年約。"
              linkTo="schedule"
              scrollToSection={scrollToSection}
            />
          </div>
        </div>
      </section>

      <section id="location" className="studio-location editorial-section relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  聯絡桃園 B.S 力線體
                </h2>
                <div className="w-16 h-1 bg-orange-600 rounded-full mb-6"></div>
                <p className="text-gray-400 text-lg">
                  歡迎預約參觀或諮詢課程，我們專業的五位教練團隊將儘速為您安排。
                </p>
              </div>

              <div className="space-y-6 bg-neutral-900/50 p-8 rounded-2xl border border-neutral-700/50">
                <div className="mb-8">
                  <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                    <MessageCircle size={20} className="text-orange-500" />
                    線上私訊 / 追蹤上課日常
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <a
                      href="https://www.facebook.com/profile.php?id=100083143876394"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-[#1877F2]/10 border border-[#1877F2]/30 hover:bg-[#1877F2] hover:text-white transition-all group"
                    >
                      <Facebook
                        size={40}
                        className="text-[#1877F2] group-hover:text-white"
                      />
                      <span className="font-bold text-[#1877F2] group-hover:text-white">
                        Facebook
                      </span>
                      <span className="text-xs opacity-60">粉專私訊</span>
                    </a>
                    <a
                      href="https://www.instagram.com/b.s_bigandstrong/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-[#E4405F]/10 border border-[#E4405F]/30 hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#FCAF45] hover:text-white transition-all group"
                    >
                      <Instagram
                        size={40}
                        className="text-[#E4405F] group-hover:text-white"
                      />
                      <span className="font-bold text-[#E4405F] group-hover:text-white">
                        Instagram
                      </span>
                      <span className="text-xs opacity-60">追蹤上課日常</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-neutral-700/50">
                  <div className="flex items-start gap-4">
                    <div className="bg-neutral-700 p-2 rounded-lg text-gray-300 shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">地址</h4>
                      <p className="text-gray-400">桃園市桃園區壽星街60號1樓</p>
                      <p className="text-gray-400 mt-3">週日至週五 10:00–21:30<br />週六 10:00–15:30</p>
                      <p className="text-gray-500 text-sm mt-1">課程請先透過 LINE 預約。</p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=B.S+力線體"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm text-orange-500 hover:text-orange-400 hover:underline mt-1 inline-block transition-colors"
                      >
                        在 Google Maps 上查看
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-neutral-700 p-2 rounded-lg text-gray-300 shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">電話</h4>
                      <p className="text-gray-400 font-mono">0936-624-385</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-neutral-700 p-2 rounded-lg text-gray-300 shrink-0">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">LINE</h4>
                      <p className="text-gray-400">ID: rockon12319</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[500px] w-full bg-neutral-700 rounded-2xl overflow-hidden shadow-2xl relative border border-neutral-600">
              <iframe
                title="B.S Gym 桃園健身房地圖"
                src="https://maps.google.com/maps?q=桃園市桃園區壽星街60號&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="filter grayscale contrast-125 hover:filter-none transition-all duration-700"
              ></iframe>
            </div>
          </div>

          <div id="parking" className="mt-16 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-orange-400 font-bold mb-3">
                  <Car size={22} aria-hidden="true" />
                  開車來上課
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  附近停車場資訊
                </h3>
                <p className="text-gray-400 text-base md:text-lg">
                  先選停車場開啟導航，停好車後再步行前往 B.S 力線體。
                </p>
              </div>
              <p className="text-sm text-gray-400 bg-neutral-900/70 border border-neutral-700 rounded-full px-4 py-2 self-start md:self-auto">
                車位與收費請以停車場現場公告為準
              </p>
            </div>

            <details className="studio-more-info parking-more">
              <summary><span>Times 仁愛路／全方位文中站 · 停車場導航與步行圖</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
              <div className="space-y-4">
                <article className="bg-neutral-900 rounded-2xl border border-orange-500/30 p-6 shadow-xl">
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-500 text-white font-black text-lg shrink-0">
                      1
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Times 桃園仁愛路停車場
                      </h4>
                      <p className="text-gray-300 mb-3">
                        桃園市桃園區仁愛路 42 號
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5 text-sm">
                        <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 border border-orange-500/20">
                          24 小時開放
                        </span>
                        <span className="px-3 py-1 rounded-full bg-neutral-800 text-gray-300 border border-neutral-700">
                          仁愛路方向
                        </span>
                      </div>
                      <a
                        href="https://maps.app.goo.gl/1xbPx12t5L8hD2XQ8"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold px-5 py-3 rounded-xl transition-colors"
                      >
                        <Navigation size={18} aria-hidden="true" />
                        開啟 Google 地圖導航
                      </a>
                    </div>
                  </div>
                </article>

                <article className="bg-neutral-900 rounded-2xl border border-green-500/30 p-6 shadow-xl">
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-neutral-950 font-black text-lg shrink-0">
                      2
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xl font-bold text-white mb-2">
                        全方位停車場文中站
                      </h4>
                      <p className="text-gray-300 mb-1">
                        桃園市桃園區文中路 51 號一帶
                      </p>
                      <p className="text-green-300 text-sm font-medium mb-3">
                        7-ELEVEN 文中門市旁，可走下方紅線小路
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5 text-sm">
                        <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 border border-green-500/20">
                          24 小時開放
                        </span>
                        <span className="px-3 py-1 rounded-full bg-neutral-800 text-gray-300 border border-neutral-700">
                          有步行捷徑
                        </span>
                      </div>
                      <a
                        href="https://maps.app.goo.gl/Je1UFWhzWnZYaZoR6"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-5 py-3 rounded-xl transition-colors"
                      >
                        <Navigation size={18} aria-hidden="true" />
                        開啟 Google 地圖導航
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              <figure className="bg-neutral-900 rounded-2xl border border-neutral-700 overflow-hidden shadow-2xl">
                <img
                  src="/parking-route-wenzhong.png"
                  alt="從全方位停車場文中站沿小路步行至 B.S 力線體的紅線路線圖"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
                <figcaption className="p-5 md:p-6 border-t border-neutral-700">
                  <div className="flex items-start gap-3">
                    <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                      <Footprints size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">
                        紅線就是步行捷徑
                      </h4>
                      <p className="text-gray-400 leading-relaxed">
                        從全方位停車場文中站停好車後，沿紅線小路走到 B.S
                        力線體，可以少繞一大圈。
                      </p>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </div>
            </details>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="studio-contact editorial-section relative overflow-hidden"
        style={{ backgroundImage: 'linear-gradient(90deg,rgba(18,19,16,.97),rgba(18,19,16,.8)),url("/GroupCourses1.webp")' }}
      >
        <div className="editorial-shell text-center relative z-10">
          <p className="studio-kicker contact-kicker"><span aria-hidden="true" /> YOUR NEXT STEP</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 tracking-tight">
            準備好開始累積肌力了嗎？
          </h2>
          <p className="text-orange-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            無論您的目標是增強肌力、格鬥競技或是健康抗老，B.S
            力線體的教練團隊都願意陪您循序漸進地練習。
          </p>

          <div className="max-w-4xl mx-auto">
            <a href="https://line.me/ti/p/~rockon12319" target="_blank" rel="noopener noreferrer" aria-describedby="contact-booking-guide" className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-green-700 hover:bg-green-800 px-8 py-5 text-lg font-bold text-white shadow-xl mb-2"><MessageCircle size={24} aria-hidden="true" />加 LINE 詢問課程與預約體驗</a>
            <BookingGuide id="contact-booking-guide" light />
            <p className="text-base text-white mt-5 mb-6"><a href="/#senior-training" className="underline underline-offset-4 py-2 inline-block">替爸媽詢問？先了解長輩課程與體驗流程</a></p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
              <a
                href="https://www.facebook.com/profile.php?id=100083143876394"
                target="_blank"
                rel="noreferrer noopener"
                className="flex-1 bg-white text-[#1877F2] px-8 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                <Facebook size={28} /> FB 粉專預約
              </a>
              <a
                href="https://www.instagram.com/b.s_bigandstrong/"
                target="_blank"
                rel="noreferrer noopener"
                className="flex-1 bg-white text-[#E4405F] px-8 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                <Instagram size={28} /> IG 私訊預約
              </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:0936624385"
                className="sm:w-auto bg-black/20 text-white px-6 py-3 rounded-lg font-medium hover:bg-black/30 transition-colors flex items-center justify-center gap-2 border border-white/10"
              >
                <Phone size={18} /> 撥打電話
              </a>
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 -translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black rounded-full mix-blend-overlay filter blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>
      </section>
    </>
  );
};

// Sub-components

const BookingGuide = ({ id, light = false }) => (
  <div id={id} className={`mt-4 max-w-2xl rounded-xl p-4 md:p-5 text-left text-base leading-relaxed ${light ? "mx-auto bg-black/20 text-white" : "bg-neutral-900/80 border border-white/15 text-gray-200"}`}>
    <p>加好友後，請傳送想體驗的課程、年齡、居住地區與方便時段，教練會協助確認適合的課程。</p>
    <p className="mt-3 font-bold text-white">桃園市桃園區壽星街 60 號</p>
    <p className="mt-1">從其他地區前來，建議先確認交通是否方便，再與教練約定體驗時間。<a href="/#location" className={`underline underline-offset-4 ${light ? "text-white" : "text-orange-300"}`}>查看地圖與停車資訊</a></p>
  </div>
);

const FeatureCard = ({ image, title, description, altText }) => (
  <div className="bg-neutral-800 rounded-2xl border border-neutral-700/50 hover:border-orange-500/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/10 group h-full flex flex-col overflow-hidden">
    <div className="w-full h-96 overflow-hidden relative">
      <img
        src={image}
        alt={altText}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-800 to-transparent opacity-80"></div>
    </div>

    <div className="p-8 pt-6 flex-grow flex flex-col relative z-10">
      <h3 className="text-xl font-bold mb-4 text-white group-hover:text-orange-500 transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 leading-relaxed text-justify flex-grow">
        {description}
      </p>
    </div>
  </div>
);

const SCHEDULE_ACCENT_CLASSES = {
  orange: "border-orange-500",
  green: "border-green-500",
  red: "border-red-500",
};

const ScheduleItem = ({ day, classes, accent = "orange" }) => (
  <div
    data-schedule-day={day}
    className={`p-4 rounded-xl border-l-4 bg-neutral-800 hover:bg-neutral-700/80 transition-colors ${
      SCHEDULE_ACCENT_CLASSES[accent] || SCHEDULE_ACCENT_CLASSES.orange
    }`}
  >
    <span className="font-bold text-lg text-white block mb-3">{day}</span>

    <div className="divide-y divide-neutral-700/70">
      {classes.map(({ time, title, coach, beginnerFriendly }) => (
        <div
          data-schedule-class={title}
          key={`${day}-${time}-${title}`}
          className="grid grid-cols-[minmax(6.5rem,auto)_1fr] items-center gap-3 py-3 first:pt-0 last:pb-0"
        >
          <span className="text-gray-300 font-mono text-sm whitespace-nowrap">
            {time}
          </span>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <span className="px-3 py-1 rounded-full text-sm font-bold bg-neutral-700 text-white whitespace-nowrap">
              {title}
            </span>
            <span className="text-sm text-orange-200 whitespace-nowrap" data-schedule-coach>{coach}</span>

            {beginnerFriendly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-green-500/40 bg-green-500/10 text-green-300 text-xs font-bold whitespace-nowrap">
                <Flower2 size={14} aria-hidden="true" />
                新手友善
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CoachCard = ({
  name,
  title,
  image,
  certifications,
  education,
  expertise,
  lineId,
  phone,
  achievements,
  customAction,
  isSpecial,
  imgPosition,
  altText,
}) => (
  <div
    className={`coach-card bg-neutral-800 rounded-2xl overflow-hidden border transition-all hover:shadow-xl group flex flex-col h-full ${
      isSpecial
        ? "border-orange-500 shadow-orange-500/20 shadow-lg transform hover:-translate-y-2"
        : "border-neutral-700/50 hover:border-orange-500/30"
    }`}
  >
    <div className="coach-portrait">
      <div className="coach-profile-photo">
      <img
        src={image}
        alt={altText}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-95 group-hover:brightness-100 ${
          imgPosition || "object-top"
        }`}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/800x600?text=Coach+Image";
        }}
      />
      </div>
      <div className="coach-profile-heading">
        <h3>{name}</h3>
        <p className="coach-profile-title">{title}</p>
        {certifications?.[0] && <p className="coach-highlight">{certifications[0]}</p>}
      </div>
    </div>

    <div className="coach-card-body">
      <details className="coach-credentials">
        <summary className="cursor-pointer text-orange-400 font-semibold list-none flex items-center justify-between gap-2">
          <span className="coach-expand">查看專長與完整資歷</span><span className="coach-collapse">收合教練介紹</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="coach-credentials-body space-y-5">
      {/* 專長區塊 */}
      <div className="flex-grow">
        <h4 className="flex items-center gap-2 font-bold text-white mb-3">
          <Activity size={18} className="text-blue-500" /> 專長領域
        </h4>
        <div className="flex flex-wrap gap-2">
          {expertise.map((exp, i) => (
            <span
              key={i}
              className="text-xs bg-neutral-700 text-gray-200 px-2 py-1 rounded border border-neutral-600"
            >
              {exp}
            </span>
          ))}
        </div>
      </div>


      {/* 證照區塊 */}
      {certifications && certifications.length > 0 && (
        <div>
          <h4 className="flex items-center gap-2 font-bold text-white mb-3">
            <Award size={18} className="text-yellow-500" /> 主要證照
          </h4>
          <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
            {certifications.map((cert, i) => (
              <li key={i}>{cert}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 進修區塊 */}
      {education && education.length > 0 && (
        <div>
          <h4 className="flex items-center gap-2 font-bold text-white mb-3">
            <BookOpen size={18} className="text-green-500" /> 進修課程
          </h4>
          <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
            {education.map((edu, i) => (
              <li key={i}>{edu}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 經歷戰績區塊 */}
      {achievements && achievements.length > 0 && (
        <div>
          <h4 className="flex items-center gap-2 font-bold text-white mb-3">
            <Trophy size={18} className="text-orange-500" /> 特殊戰績 / 經歷
          </h4>
          <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside md:max-h-56 md:overflow-y-auto pr-2 custom-scrollbar">
            {achievements.map((ach, i) => (
              <li key={i} className="py-0.5">
                {ach}
              </li>
            ))}
          </ul>
        </div>
      )}


        <div className="coach-contact-info">
        <div className="flex justify-between items-center text-sm mb-2">
          <span className="text-gray-500">LINE ID</span>
          <span className="text-white font-mono bg-neutral-900 px-2 py-1 rounded select-all text-xs md:text-sm">
            {lineId}
          </span>
        </div>
        {phone && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">電話</span>
            <a
              href={`tel:${phone.replace(/-/g, "")}`}
              className="text-orange-500 hover:underline font-mono"
            >
              {phone}
            </a>
          </div>
        )}
        </div>
        </div>
      </details>
      <div className="coach-booking">
        {!customAction && <a href={`https://line.me/ti/p/~${lineId && !lineId.includes("歡迎") ? lineId : "rockon12319"}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white py-2.5 px-4 rounded-xl font-bold"><MessageCircle size={18} aria-hidden="true" /> 預約 {name} 教練</a>}
        {customAction && (
          <div>
            <a
              href={customAction.url}
              target="_blank"
              rel="noreferrer noopener"
              className="block w-full text-center bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <MapPin size={18} />
              {customAction.text}
            </a>
          </div>
        )}
      </div>
    </div>
  </div>
);

const ReviewCard = ({ name, tag, content, source }) => (
  <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-700/50 hover:border-orange-500/30 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h4 className="font-bold text-white">{name}</h4>
        <span className="text-xs text-orange-500 border border-orange-500/30 px-2 py-0.5 rounded-full bg-orange-500/10">
          {tag}
        </span>
      </div>
      <div className="flex gap-0.5 text-yellow-500">
        <Star size={14} fill="currentColor" />
        <Star size={14} fill="currentColor" />
        <Star size={14} fill="currentColor" />
        <Star size={14} fill="currentColor" />
        <Star size={14} fill="currentColor" />
      </div>
    </div>
    <blockquote className="text-gray-300 text-base leading-relaxed">「{content}」</blockquote>
    <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-5 text-sm text-orange-400 hover:underline" aria-label={`閱讀 ${name} 的 Google 評論原文`}>Google 評論原文 <ExternalLink size={14} aria-hidden="true" /></a>
    <p className="mt-2 text-xs text-gray-500">原文節錄 · 查閱於 2026/09/08</p>
  </div>
);

const FaqItem = ({
  question,
  answer,
  linkTo,
  linkLabel = "前往查看詳細費用",
  scrollToSection,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollClick = () => {
    if (scrollToSection && linkTo) {
      scrollToSection(linkTo);
    }
  };

  return (
    <div className="border-b border-neutral-700 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex justify-between items-center text-left hover:text-orange-500 transition-colors"
      >
        <span className="font-bold text-lg">{question}</span>
        <ChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-64 opacity-100 mb-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="text-gray-400 leading-relaxed bg-neutral-900/50 p-4 rounded-lg">
          {answer}
          {linkTo && (
            <div className="mt-2">
              <button
                onClick={handleScrollClick}
                className="text-orange-500 hover:text-orange-400 font-bold text-sm flex items-center gap-1"
              >
                {linkLabel} <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BSGymWebsite;
