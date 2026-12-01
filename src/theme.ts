export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const DURATION = 1146; // 38.2s

export const FONT_SANS =
  '"Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC","Heiti SC",sans-serif';
export const FONT_SERIF =
  '"Noto Serif SC","Source Han Serif SC","Songti SC","SimSun","STSong",serif';
export const FONT_HAND = '"Kaiti SC","STKaiti","KaiTi","SimKai",serif';

export const C = {
  woodDeep: '#1b0e06',
  wood: '#5d3a1f',
  woodLight: '#9a6a3c',
  woodShadow: '#0e0703',
  paper: '#ece0c6',
  paperLight: '#f4ead4',
  paperShade: '#ded0b0',
  paperEdge: '#c9b797',
  ink: '#2b2117',
  inkSoft: '#5c4a35',
  tealDeep: '#0c3540',
  teal: '#0f4150',
  tealLight: '#1d5a66',
  gold: '#e7bf68',
  goldDeep: '#c79a44',
  red: '#bf3b2a',
  redSoft: '#d9644f',
  yellow: '#edbd52',
  green: '#3f7a63',
  blue: '#3d6ba0',
  purple: '#74549b',
  cream: '#f7efdc',
};

export const SUBTITLES: {from: number; to: number; text: string}[] = [
  {from: 0, to: 108, text: '我通常不会给 Omni 模型直接写提示词'},
  {from: 120, to: 186, text: '而是反复和 Gemini 对话'},
  {from: 186, to: 252, text: '产生一套视频生成提示词'},
  {from: 252, to: 342, text: '例如我会从不同的角度进行约束'},
  {from: 342, to: 432, text: '例如世界观和故事背景层面'},
  {from: 432, to: 522, text: '这条片子的时间跨度'},
  {from: 522, to: 612, text: '每个镜头都有哪些特殊的时代背景'},
  {from: 612, to: 657, text: '不同的镜头分别应用'},
  {from: 657, to: 708, text: '什么样的画面风格'},
  {from: 708, to: 756, text: '同时剪辑节奏和声音'},
  {from: 756, to: 780, text: '设计也会一同定义'},
  {from: 780, to: 882, text: '跨模态的约束往往能让 AI'},
  {from: 882, to: 972, text: '产出不同于平均水平的内容'},
  {from: 972, to: 1038, text: '在内容不再稀缺的今天'},
  {from: 1038, to: 1110, text: '足够多的约束意味着独特性'},
  {from: 1110, to: 1146, text: '也能让一条视频脱颖而出'},
];
