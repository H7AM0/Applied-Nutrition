import { useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import type { MatchQuestion } from "../data/lectureData";

/*
 * Tap-to-match game (لعبة التوصيل): tap a term, then tap its
 * definition. Correct pairs lock green with a check; wrong taps
 * shake red briefly. No dragging — big tap targets for mobile,
 * real buttons for accessibility, reduced-motion respected.
 * Score = pairs matched on the first try.
 */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MatchingGame({ q, title, onComplete }: {
  q: MatchQuestion;
  title: string;
  /** Called once, when every pair is matched. Score = first-try pairs. */
  onComplete?: (score: number, total: number) => void;
}) {
  const [round, setRound] = useState(0);
  const rights = useMemo(
    () => shuffle(q.pairs.map((p, i) => ({ text: p.right, pair: i }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, round],
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongPair, setWrongPair] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState<Set<number>>(new Set());
  const reportedRef = useRef(false);

  const total = q.pairs.length;
  const done = matched.size === total;
  const score = total - mistakes.size;

  function restart() {
    setSelected(null);
    setMatched(new Set());
    setWrongPair(null);
    setMistakes(new Set());
    setRound(r => r + 1);
  }

  function tapRight(pair: number) {
    if (selected === null || matched.has(pair)) return;
    if (pair === selected) {
      const next = new Set(matched).add(pair);
      setMatched(next);
      setSelected(null);
      if (next.size === total) {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 }, scalar: 0.85 });
        }
        if (!reportedRef.current) {
          reportedRef.current = true;
          onComplete?.(score, total);
        }
      }
    } else {
      setMistakes(m => new Set(m).add(selected));
      setWrongPair(pair);
      setTimeout(() => setWrongPair(null), 450);
    }
  }

  const btnBase =
    "w-full text-left text-sm rounded-xl border px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-primary";

  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="font-semibold text-sm text-primary">🔗 {title}</p>
        <button onClick={restart}
          className="flex-shrink-0 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-muted text-foreground hover:bg-border transition-colors"
          aria-label="إعادة اللعبة وخلط التعريفات">
          🔀 العب تاني
        </button>
      </div>
      <p className="arabic-text text-xs text-muted-foreground mb-3">
        اضغط على المصطلح وبعدين تعريفه 👆
      </p>

      <div className="flex items-center gap-2 mb-4" aria-live="polite">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div className="progress-fill h-full w-full bg-green-500 rounded-full"
            style={{ transform: `scaleX(${total === 0 ? 0 : matched.size / total})` }} />
        </div>
        <span className="text-xs font-bold text-foreground">{matched.size}/{total}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2" role="group" aria-label="المصطلحات">
          {q.pairs.map((pair, i) => {
            const isMatched = matched.has(i);
            const isSelected = selected === i;
            return (
              <button key={i} type="button" disabled={isMatched}
                aria-pressed={isSelected}
                onClick={() => setSelected(isSelected ? null : i)}
                className={`${btnBase} font-semibold ${
                  isMatched
                    ? "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300"
                    : isSelected
                      ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/40"
                      : "border-border text-foreground hover:border-primary"
                }`}>
                {pair.left} {isMatched && <span aria-label="صح">✅</span>}
              </button>
            );
          })}
        </div>
        <div className="space-y-2" role="group" aria-label="التعريفات">
          {rights.map(r => {
            const isMatched = matched.has(r.pair);
            const isWrong = wrongPair === r.pair;
            return (
              <button key={r.pair} type="button" disabled={isMatched || selected === null}
                onClick={() => tapRight(r.pair)}
                className={`${btnBase} ${
                  isMatched
                    ? "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300"
                    : isWrong
                      ? "match-shake border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700 text-red-800 dark:text-red-300"
                      : "border-border text-foreground hover:border-primary disabled:opacity-70"
                }`}>
                {r.text} {isMatched && <span aria-label="صح">✅</span>}
              </button>
            );
          })}
        </div>
      </div>

      {done && (
        <p className="arabic-text mt-4 text-center font-bold text-green-700 dark:text-green-400" aria-live="polite">
          🎉 خلصتها! نتيجتك {score}/{total} من أول محاولة
          {score === total ? " — كاملة، ما شاء الله 🏆" : " — العب تاني وحسّنها 💪"}
        </p>
      )}
    </div>
  );
}
