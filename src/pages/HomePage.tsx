import { useState, useEffect } from "react";
import { Link } from "wouter";
import { lectureMeta } from "../data/lectureData";
import { lectureAnsweredCount, lecturePercent } from "../lib/progress";
import { storage } from "../lib/storage";

const colorMap: Record<string, string> = {
  blue:    "from-blue-50 to-sky-50 border-blue-200 hover:border-blue-400 dark:from-blue-950 dark:to-sky-950 dark:border-blue-800 dark:hover:border-blue-600",
  green:   "from-green-50 to-emerald-50 border-green-200 hover:border-green-400 dark:from-green-950 dark:to-emerald-950 dark:border-green-800 dark:hover:border-green-600",
  purple:  "from-purple-50 to-violet-50 border-purple-200 hover:border-purple-400 dark:from-purple-950 dark:to-violet-950 dark:border-purple-800 dark:hover:border-purple-600",
  orange:  "from-orange-50 to-amber-50 border-orange-200 hover:border-orange-400 dark:from-orange-950 dark:to-amber-950 dark:border-orange-800 dark:hover:border-orange-600",
  red:     "from-red-50 to-rose-50 border-red-200 hover:border-red-400 dark:from-red-950 dark:to-rose-950 dark:border-red-800 dark:hover:border-red-600",
  teal:    "from-teal-50 to-cyan-50 border-teal-200 hover:border-teal-400 dark:from-teal-950 dark:to-cyan-950 dark:border-teal-800 dark:hover:border-teal-600",
  emerald: "from-emerald-50 to-green-50 border-emerald-200 hover:border-emerald-400 dark:from-emerald-950 dark:to-green-950 dark:border-emerald-800 dark:hover:border-emerald-600",
  amber:   "from-amber-50 to-yellow-50 border-amber-200 hover:border-amber-400 dark:from-amber-950 dark:to-yellow-950 dark:border-amber-800 dark:hover:border-amber-600",
  rose:    "from-rose-50 to-pink-50 border-rose-200 hover:border-rose-400 dark:from-rose-950 dark:to-pink-950 dark:border-rose-800 dark:hover:border-rose-600",
  indigo:  "from-indigo-50 to-blue-50 border-indigo-200 hover:border-indigo-400 dark:from-indigo-950 dark:to-blue-950 dark:border-indigo-800 dark:hover:border-indigo-600",
};

const badgeMap: Record<string, string> = {
  blue:    "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  green:   "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  purple:  "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  orange:  "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  red:     "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  teal:    "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300",
  emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
  amber:   "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  rose:    "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
  indigo:  "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
};

function readProgress(): Set<number> {
  try {
    const done = new Set<number>();
    for (let i = 1; i <= 11; i++) {
      if (storage.getItem(`ecu_mcq_done_${i}`)) done.add(i);
    }
    return done;
  } catch {
    return new Set();
  }
}

function readScores(): Map<number, string> {
  try {
    const scores = new Map<number, string>();
    for (let i = 1; i <= 11; i++) {
      const s = storage.getItem(`ecu_mcq_score_${i}`);
      if (s) scores.set(i, s);
    }
    return scores;
  } catch {
    return new Map();
  }
}

function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const url = window.location.origin + window.location.pathname;
  const shareText = `📚 Share this study platform with your classmates.\n\nيا صاحبي 👋\nلقيتلك موقع مذاكرة لل Applied Nutrition 🥗\n\nفيه المحاضرات كاملة، مراجعة الدكتور، خرائط ذهنية، نقاط إرباك، وأسئلة MCQ لكل محاضرة + امتحان نهائي!\n\nيلا ادخل وذاكر معانا النهارده 💪\n${url}`;

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  }

  return (
    <div>
      <p className="text-sm font-semibold text-foreground mb-1">ما تخليش حد يذاكر لوحده — كلكم تعدوا سوا 📚</p>
      <p className="text-xs text-muted-foreground mb-3">شارك الموقع مع أصحابك في الدراسة</p>
      <div className="flex flex-wrap gap-2 justify-center">
        <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
          target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 px-4 py-2 bg-[#128c4a] text-white rounded-xl text-sm font-semibold hover:bg-[#0e7a3f] transition-colors">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.197l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.982-3.588c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.939-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.931-6.937 6.931z"/></svg>
          WhatsApp
        </a>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`}
          target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 px-4 py-2 bg-[#0077b5] text-white rounded-xl text-sm font-semibold hover:bg-[#00669c] transition-colors">
          📱 Telegram
        </a>
        <button onClick={copyLink}
          className="flex items-center gap-1.5 px-4 py-2 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-border transition-colors">
          {copied ? "✅ Copied!" : "🔗 Copy Link"}
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [doneLectures, setDoneLectures] = useState<Set<number>>(() => readProgress());
  const [mcqScores, setMcqScores] = useState<Map<number, string>>(() => readScores());
  const [, setProgressTick] = useState(0);
  const [salahFlipped, setSalahFlipped] = useState(false);

  useEffect(() => {
    function onUpdate() {
      setDoneLectures(readProgress());
      setMcqScores(readScores());
      setProgressTick(t => t + 1);
    }
    window.addEventListener("mcq_progress_update", onUpdate);
    return () => window.removeEventListener("mcq_progress_update", onUpdate);
  }, []);

  const doneCount = doneLectures.size;
  const totalQuestions = lectureMeta.reduce((sum, l) => sum + l.mcqCount, 0);
  const answeredTotal = lectureMeta.reduce(
    (sum, l) => sum + lectureAnsweredCount(l.id, l.mcqCount), 0);
  const overallPercent = totalQuestions === 0 ? 0 : Math.round((answeredTotal / totalQuestions) * 100);
  const totalCount = lectureMeta.length;

  return (
    <div className="py-8">
      {/* Hero */}
      <div className="text-center mb-8 relative">
        <div className="ny-sparkles" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>
        <p className="arabic-text text-sm font-bold text-amber-700 dark:text-amber-400 mb-2">🎉 سنة جديدة سعيدة — Happy New Year 🎉</p>
        <p className="arabic-text text-xs text-muted-foreground mb-4">ربنا يجعلها سنة نجاح وتفوق لينا كلنا 🤍</p>
        <div className="text-6xl mb-4">🥗</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary mb-2">ECU Nursing</h1>
        <h2 className="text-xl font-semibold text-foreground mb-2">Applied Nutrition</h2>
        <p className="text-muted-foreground text-sm max-w-lg mx-auto">
          دليل المذاكرة التفاعلي الكامل — 11 محاضرة، خرائط ذهنية، نقاط إرباك، أسئلة تفاعلية، مراجعة الدكتور، وامتحان نهائي
        </p>

        {/* Prayer box */}
        <div className="prayer-border max-w-lg mx-auto mt-6">
          <div className="prayer-inner px-6 py-4">
            <p className="arabic-text text-xl font-bold text-primary text-center leading-relaxed">
              اللهم علمنا ما ينفعنا وانفعنا بما علمتنا وزدنا علماً واجعل هذا العلم حجة لنا لا علينا ووفقنا لما تحب وترضى
            </p>
          </div>
        </div>

        {/* Salah box — tap to flip for a short dua */}
        <button type="button" onClick={() => setSalahFlipped(f => !f)}
          aria-label="الصلاة على النبي — اضغط لقلب الكارت"
          className="flip-card block w-full max-w-lg mx-auto mt-4 text-center cursor-pointer">
          <span className={`flip-inner block ${salahFlipped ? "flipped" : ""}`}>
            <span className="flip-face salah-border block">
              <span className="salah-inner block px-6 py-4">
                <span className="arabic-text block text-base font-bold text-blue-800 dark:text-blue-300 leading-relaxed">
                  اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين
                </span>
                <span className="block text-sm text-blue-700 dark:text-blue-400 mt-1 font-semibold">
                  ﷺ لا تنسوا الصلاة على النبي ﷺ
                </span>
                <span className="arabic-text block text-[11px] text-muted-foreground mt-2">اضغط على الكارت 🤲</span>
              </span>
            </span>
            <span className="flip-face flip-back salah-border block">
              <span className="salah-inner flex flex-col items-center justify-center px-6 py-4 h-full">
                <span className="arabic-text block text-base font-bold text-blue-800 dark:text-blue-300 leading-relaxed">
                  ربنا يوفقنا جميعاً ويجعل تعبنا في ميزان حسناتنا، ويكتب لنا النجاح والتفوق 🤍
                </span>
                <span className="arabic-text block text-[11px] text-muted-foreground mt-2">اضغط تاني للرجوع</span>
              </span>
            </span>
          </span>
        </button>

        {/* Share section */}
        <div className="mt-6">
          <ShareButtons />
        </div>
      </div>


      {/* Fast path — little time before the exam */}
      <div className="mb-8 border-2 border-rose-300 dark:border-rose-700 bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950 dark:to-orange-950 rounded-2xl p-5">
        <h3 className="font-extrabold text-rose-700 dark:text-rose-300 text-lg">⏰ وقتك ضيق؟ ابدأ من هنا</h3>
        <p className="arabic-text text-sm text-muted-foreground mt-1 mb-4">
          خطة أسرع طريق لأعلى درجة: امشِ بالترتيب ده ومتضيعش وقتك.
        </p>
        <ol className="space-y-2.5">
          <li>
            <Link href="/doctor-revision" className="flex items-center gap-3 bg-card/80 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-3 hover:border-rose-400 transition-colors">
              <span className="text-xl font-extrabold text-rose-700 dark:text-rose-400">1</span>
              <span className="text-sm"><b>مراجعة الدكتور</b> — حل الأسئلة التفاعلية وابدأ باللي عليها نجمة ★</span>
            </Link>
          </li>
          <li>
            <Link href="/revision" className="flex items-center gap-3 bg-card/80 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-3 hover:border-rose-400 transition-colors">
              <span className="text-xl font-extrabold text-rose-700 dark:text-rose-400">2</span>
              <span className="text-sm"><b>Final Revision Summary</b> — أهم نقاط كل محاضرة في كروت سريعة</span>
            </Link>
          </li>
          <li>
            <Link href="/exam" className="flex items-center gap-3 bg-card/80 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-3 hover:border-rose-400 transition-colors">
              <span className="text-xl font-extrabold text-rose-700 dark:text-rose-400">3</span>
              <span className="text-sm"><b>Final Exam</b> — اختبر نفسك في 50 سؤال بتصحيح فوري</span>
            </Link>
          </li>
          <li className="flex items-center gap-3 bg-card/80 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-3">
            <span className="text-xl font-extrabold text-rose-700 dark:text-rose-400">4</span>
            <span className="text-sm"><b>المحاضرات</b> — لو لسه في وقت، ارجع للخرائط الذهنية ونقاط الإرباك تحت</span>
          </li>
        </ol>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {/* Essay Sheet - glowing */}
        <Link href="/doctor-revision"
          className="glow-btn flex items-center gap-3 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950 border-2 border-amber-400 dark:border-amber-600 rounded-2xl p-4 card-lift hover:-translate-y-0.5">
          <span className="text-2xl">📄</span>
          <div>
            <div className="font-bold text-blue-700 dark:text-blue-400 text-sm">مراجعة الدكتور</div>
            <div className="text-xs text-muted-foreground">أسئلة تفاعلية + ملفات PDF على التيليجرام</div>
          </div>
        </Link>

        <Link href="/revision"
          className="flex items-center gap-3 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/50 rounded-2xl p-4 card-lift hover:-translate-y-0.5">
          <span className="text-2xl">📋</span>
          <div>
            <div className="font-bold text-primary text-sm">Final Revision</div>
            <div className="text-xs text-muted-foreground">ملخص كل المحاضرات الـ 11</div>
          </div>
        </Link>

        <Link href="/exam"
          className="flex items-center gap-3 bg-gradient-to-r from-rose-50 to-orange-50 dark:from-rose-950 dark:to-orange-950 border border-rose-200 dark:border-rose-800 hover:border-rose-400 rounded-2xl p-4 card-lift hover:-translate-y-0.5">
          <span className="text-2xl">📝</span>
          <div>
            <div className="font-bold text-rose-700 dark:text-rose-400 text-sm">Final Exam</div>
            <div className="text-xs text-muted-foreground">50 MCQ + 10 Fill + 5 Matching</div>
          </div>
        </Link>
      </div>

      {/* Study tools */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <Link href="/search"
          className="flex flex-col items-center gap-1 bg-card border border-border hover:border-primary rounded-2xl p-3 card-lift hover:-translate-y-0.5 text-center">
          <span className="text-2xl">🔍</span>
          <span className="font-bold text-sm text-foreground">بحث سريع</span>
          <span className="text-[11px] text-muted-foreground arabic-text">في كل المحاضرات والأسئلة</span>
        </Link>
        <Link href="/flashcards"
          className="flex flex-col items-center gap-1 bg-card border border-border hover:border-primary rounded-2xl p-3 card-lift hover:-translate-y-0.5 text-center">
          <span className="text-2xl">🃏</span>
          <span className="font-bold text-sm text-foreground">فلاش كاردز</span>
          <span className="text-[11px] text-muted-foreground arabic-text">الأرقام والبصمجة</span>
        </Link>
        <Link href="/starred"
          className="flex flex-col items-center gap-1 bg-card border border-border hover:border-primary rounded-2xl p-3 card-lift hover:-translate-y-0.5 text-center">
          <span className="text-2xl">⭐</span>
          <span className="font-bold text-sm text-foreground">الأسئلة الصعبة</span>
          <span className="text-[11px] text-muted-foreground arabic-text">اللي علّمتها بنجمة</span>
        </Link>
      </div>

      {/* MCQ Progress */}
      <div className="mb-6 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="font-bold text-foreground text-sm">📊 Your MCQ Progress</p>
            <p className="arabic-text text-xs text-muted-foreground mt-0.5">تقدمك في أسئلة المحاضرات — تحسب تلقائياً لما تخلص MCQ كل محاضرة</p>
          </div>
          <div className="text-right flex items-center gap-3">
            <svg className="progress-ring" width="52" height="52" viewBox="0 0 52 52" role="img" aria-label={`تقدمك ${overallPercent}%`}>
              <circle cx="26" cy="26" r="22" fill="none" strokeWidth="5" className="stroke-muted" />
              <circle cx="26" cy="26" r="22" fill="none" strokeWidth="5" strokeLinecap="round"
                className="stroke-primary progress-ring-value"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - overallPercent / 100)} />
            </svg>
            <div>
            <span className="text-2xl font-extrabold text-primary">{overallPercent}%</span>
            <p className="text-xs text-muted-foreground">{answeredTotal}/{totalQuestions} سؤال اتحل</p>
            <p className="text-xs text-muted-foreground">{doneCount}/{totalCount} lectures done</p>
            </div>
          </div>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="progress-fill h-full w-full bg-primary rounded-full"
            style={{ transform: `scaleX(${overallPercent / 100})` }}
          />
        </div>
        {doneCount === totalCount && (
          <p className="text-center text-sm font-bold text-green-700 dark:text-green-400 mt-2">
            🎉 أنت ذاكرت كل المحاضرات! جاهز للامتحان
          </p>
        )}
        {doneCount === 0 && (
          <p className="text-xs text-muted-foreground text-center mt-1">
            ادخل أي محاضرة واجاوب أسئلة الـ MCQ وهيتحسب تلقائي ✨
          </p>
        )}
      </div>

      {/* What's inside each lecture - hint */}
      <div className="mb-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-700 rounded-xl p-3 text-sm text-blue-800 dark:text-blue-300">
        <p className="font-semibold">💡 جوه كل محاضرة هتلاقي:</p>
        <div className="flex flex-wrap gap-2 mt-1.5">
          <span className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded-full">🗺️ خريطة ذهنية</span>
          <span className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded-full">⚡ نقاط إرباك مقارنة</span>
          <span className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded-full">📝 20 سؤال MCQ</span>
          <span className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded-full">🔗 5 Matching</span>
          <span className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded-full">✏️ 5 Fill-in-Blank</span>
        </div>
      </div>

      {/* Lecture Cards */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg text-foreground">📚 11 Lectures</h3>
        <span className="text-xs text-muted-foreground arabic-text">اضغط على أي محاضرة تبدأ</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {lectureMeta.map((lec, lecIndex) => {
          const isDone = doneLectures.has(lec.id);
          const score = mcqScores.get(lec.id);
          const [correct, total] = score ? score.split("/").map(Number) : [0, 0];
          const isPerfect = isDone && correct === total;
          return (
            <Link key={lec.id} href={`/lecture/${lec.id}`}
              style={{ animationDelay: `${Math.min(lecIndex, 8) * 45}ms` }}
              className={`lecture-card card-enter flex items-start gap-3 p-4 rounded-2xl border-2 bg-gradient-to-br ${colorMap[lec.color]}`}
            >
              <div className="relative flex-shrink-0">
                <span className="text-2xl">{lec.icon}</span>
                {isDone && (
                  <span className="absolute -top-1 -right-1 text-xs bg-green-700 text-white rounded-full w-4 h-4 flex items-center justify-center">✓</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5 justify-between">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeMap[lec.color]}`}>
                    Lecture {lec.id}
                  </span>
                  {isDone && score && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isPerfect ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"}`}>
                      {isPerfect ? "🏆" : "✅"} {score}
                    </span>
                  )}
                  {isDone && !score && (
                    <span className="text-xs text-green-700 dark:text-green-400 font-semibold">MCQ ✅</span>
                  )}
                </div>
                <div className="font-semibold text-sm text-foreground leading-tight">{lec.title}</div>
                <div className="arabic-text text-xs text-muted-foreground mt-0.5">{lec.arabicTitle}</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  <span className="text-xs bg-card/85 dark:bg-card/40 px-2 py-0.5 rounded-full text-foreground/80 font-medium">🗺️ Mind Map</span>
                  <span className="text-xs bg-card/85 dark:bg-card/40 px-2 py-0.5 rounded-full text-foreground/80 font-medium">⚡ Confusion</span>
                  <span className="text-xs bg-card/85 dark:bg-card/40 px-2 py-0.5 rounded-full text-foreground/80 font-medium">📝 {lec.mcqCount} MCQ</span>
                  <span className="text-xs bg-card/85 dark:bg-card/40 px-2 py-0.5 rounded-full text-foreground/80 font-medium">🔗 Matching</span>
                  <span className="text-xs bg-card/85 dark:bg-card/40 px-2 py-0.5 rounded-full text-foreground/80 font-medium">✏️ Fill</span>
                </div>
                <div className="mt-2.5">
                  <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
                    <span className="arabic-text">تقدمك في المحاضرة</span>
                    <span className="font-bold">{lecturePercent(lec.id, lec.mcqCount)}%</span>
                  </div>
                  <div className="h-1.5 bg-card/70 dark:bg-card/40 rounded-full overflow-hidden">
                    <div className="progress-fill h-full w-full bg-primary rounded-full"
                      style={{ transform: `scaleX(${lecturePercent(lec.id, lec.mcqCount) / 100})` }} />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Telegram CTA */}
      <div className="mt-8 text-center bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-6">
        <p className="font-bold text-foreground mb-1">📱 Prepared and organized by ECU Nursing Telegram Channel</p>
        <p className="text-sm text-muted-foreground mb-3">انضم لقناة التليجرام للمواد، التحديثات، والدعم</p>
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-xl font-semibold hover:bg-[#00669c] transition-colors">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.022 9.531c-.148.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.009 14.53l-2.96-.924c-.643-.203-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.807.056z"/></svg>
          📢 Join ECU Nursing Telegram Channel
        </a>
      </div>
    </div>
  );
}
