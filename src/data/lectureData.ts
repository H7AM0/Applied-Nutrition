export interface MindMapNode {
  label: string;
  arabic: string;
  children?: MindMapNode[];
}

export interface ConfusionRow {
  aspect: string;
  termA: string;
  termB: string;
  arabicAspect?: string;
  arabicTermA?: string;
  arabicTermB?: string;
}

export interface ConfusionTable {
  termA: string;
  termB: string;
  arabicA: string;
  arabicB: string;
  rows: ConfusionRow[];
}

export interface MCQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface MatchQuestion {
  id: string;
  pairs: { left: string; right: string }[];
}

export interface FillQuestion {
  id: string;
  sentence: string;
  answer: string;
  hint?: string;
}

export interface Lecture {
  id: number;
  title: string;
  arabicTitle: string;
  color: string;
  icon: string;
  mindMap: MindMapNode[];
  confusionTables: ConfusionTable[];
  mcqs: MCQuestion[];
  matching: MatchQuestion[];
  fillBlanks: FillQuestion[];
}

import { lecture1 } from "./lectures/lec1";
import { lecture2 } from "./lectures/lec2";
import { lecture3 } from "./lectures/lec3";
import { lecture4 } from "./lectures/lec4";
import { lecture5 } from "./lectures/lec5";
import { lecture6 } from "./lectures/lec6";
import { lecture7 } from "./lectures/lec7";
import { lecture8 } from "./lectures/lec8";
import { lecture9 } from "./lectures/lec9";
import { lecture10 } from "./lectures/lec10";
import { lecture11 } from "./lectures/lec11";

export const lectures: Lecture[] = [
  lecture1,
  lecture2,
  lecture3,
  lecture4,
  lecture5,
  lecture6,
  lecture7,
  lecture8,
  lecture9,
  lecture10,
  lecture11,
];
