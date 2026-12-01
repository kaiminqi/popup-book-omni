# 立体书 · Pop-up Book（Remotion 复刻）

用 React + Remotion 复刻一支「立体书 / pop-up book」风格的 38.2 秒横屏短片（16:9）：暖木桌面上的一只 OMNI 纸盒，一本墨青色书封摊开成 V 形，海面、灯塔、四个年代的镜头卡纸一层层弹起，五张约束标签一路被红笔打勾，最后落在「约束越多，作品越能脱颖而出」上。

整片没有使用参考视频的任何素材、字体文件或音轨，全部由 DOM + CSS 3D + 内联 SVG 重新绘制。

- 画幅：1920 × 1080，30 fps，1146 帧（38.2 s）
- 输出：H.264 / yuv420p / CRF 18
- 关键手法：`perspective` + `rotateX` 搭出一个可换俯仰角的桌面世界；纸盒、书页、卡纸都是 3D 平面上的图层，靠 `translateZ` 决定前后关系，靠 `rotateX` 决定「立起来 / 躺下去」

## 快速开始

```bash
npm install        # 依赖已锁定，见 package-lock.json
npm run dev        # Remotion Studio，可逐帧拖动时间轴
npm run render     # 渲染完整成片到 out/popup-book-omni.mp4
npm run still      # 渲染单帧静帧到 out/still.png
npx remotion still PopupBook out/f240.png --frame=240   # 指定帧
```

渲染单帧用于校对构图时很实用：

```bash
npx remotion render PopupBook out/preview.mp4 --scale=0.5 --concurrency=8
```

## 镜头表

| 帧区间 | 时间 | 画面 | 字幕 |
| --- | --- | --- | --- |
| 0–119 | 0.0–4.0s | OMNI 纸盒特写，提示词卡片举高、滑进顶部投料口，木质印章压出一张提示卡 | 我通常不会给 Omni 模型直接写提示词 |
| 120–251 | 4.0–8.4s | 桌面俯视：平摊的书封两侧立着「我」「Gemini」纸片，四个对话气泡弹出；书封抬起露出金色书名与彩色索引签 | 而是反复和 Gemini 对话 / 产生一套视频生成提示词 |
| 252–341 | 8.4–11.4s | 书封立起成 V 形内页，五张约束标签依次贴上折痕 | 例如我会从不同的角度进行约束 / 例如世界观和故事背景层面 |
| 342–431 | 11.4–14.4s | 海面立体插画从书页里升起：月亮、灯塔光束、渔村、崖壁，草地条与小黄衣女孩弹起 | 这条片子的时间跨度 |
| 432–521 | 14.4–17.4s | 四条胶片式镜头卡（1925 / 1965 / 1995 / 2035）依次升起，火车、火箭、老电脑依次落位 | 每个镜头都有哪些特殊的时代背景 |
| 522–611 | 17.4–20.4s | 四格镜头卡逐张高亮，年份与画面细节一一对应 | 每个镜头都有哪些特殊的时代背景 |
| 612–707 | 20.4–23.6s | 卡片翻面换风格：暖调剪影、冷调蓝天、淡彩城市、霓虹夜景 | 不同的镜头分别应用 / 什么样的画面风格 |
| 708–779 | 23.6–26.0s | 留声机与条纹音箱弹起、音符飘浮，五张标签开始逐个打勾 | 同时剪辑节奏和声音 / 设计也会一同定义 |
| 780–959 | 26.0–32.0s | 镜头拉远：纸盒（贴着「平均水平」标签和打叉提示纸）与立体书左右对峙，红色不等号砸下 | 跨模态的约束往往能让 AI / 产出不同于平均水平的内容 |
| 960–1109 | 32.0–37.0s | 机位升到俯视，纸张一张张落到书封上，把「视频生成提示词」盖住 | 在内容不再稀缺的今天 / 足够多的约束意味着独特性 |
| 1110–1145 | 37.0–38.2s | 回到低机位全景，纸张散落一桌，五张标签全部打勾 | 也能让一条视频脱颖而出 |

## 代码结构

```
src/
├─ index.ts                 # registerRoot
├─ Root.tsx                 # <Composition>：1146 帧 / 30fps / 1920×1080
├─ Video.tsx                # 用 <Sequence> 拼起六个场景并叠加字幕层
├─ theme.ts                 # 画幅、字体栈、配色、逐句字幕时间轴
├─ lib/motion.ts            # ramp / easeBack / popUp / stop-motion 抖动
├─ components/
│  ├─ Stage.tsx             # 3D 舞台：perspective + rotateX 机位、Panel/Stand 图元、木纹背景、接触阴影
│  └─ Subtitle.tsx          # 底部白色圆角字幕条
├─ art/
│  ├─ PopupArt.tsx          # 海面立体插画、女孩、火车、火箭、老电脑、留声机、音符、标签
│  ├─ Book.tsx              # 书封、内页、书脊、索引标签与图标
│  ├─ OmniBox.tsx           # OMNI 纸盒、提示词卡片、印章、打勾
│  └─ FilmPanels.tsx        # 胶片式镜头卡与四套场景插画
└─ scenes/
   ├─ BoxScene.tsx          # 纸盒特写
   ├─ TableScene.tsx        # 桌面俯视 → 书封抬起
   ├─ BookScene.tsx         # 立体书主体（海面 / 镜头卡 / 翻面 / 声音）
   ├─ ContrastScene.tsx     # 纸盒 vs 立体书 + 不等号
   └─ TopScene.tsx          # 俯视落纸 + 结尾全景
```

### 3D 机位的实现

`Stage` 里只有一个 `perspective` 容器和一个 `rotateX(-elevation)` 的世界分组：

- `Panel`：桌面上的平面（书页、书封、散落的纸），自身再 `rotateX(90deg)` 躺平；
- `Stand`：从桌面立起来的卡纸 / 插画，靠 `translateZ` 决定前后；
- 把 `elevation` 从 13° 推到 73°，就得到从「几乎平视桌面」到「正上方俯视」的连续机位，镜头之间不需要换场景。

因为纸盒、卡纸都是独立图层，所有「弹出」都用一条 `translateY` 曲线完成：先到 0 之前是 `easeBack` 轻微过冲，再落定，观感接近纸艺立体书被翻开时卡纸弹起的样子。

## 关于音频

参考片自带一条配乐。成片默认**没有音轨**：该曲目版权不属于本项目，仓库里也没有附带音频文件。若要配乐，把自有授权的音频放到 `public/`，在 `Video.tsx` 里加一个 `<Audio src={staticFile('...')} />` 即可，帧率与时长（38.2 s）已对齐。

## 字体

画面里的中文字体走系统字体栈：

- 标题 / 书名 / 杂志感文字：`Noto Serif SC → Source Han Serif SC → Songti SC → SimSun`
- 字幕 / 标签：`Noto Sans SC → Source Han Sans SC → Microsoft YaHei → PingFang SC`
- 手写提示词：`Kaiti SC → STKaiti → KaiTi → SimKai`

在 Windows 上可以直接渲染；macOS 会用华文宋体 / 苹方；Linux 无中文字体时渲染会掉成方框，先装 `fonts-noto-cjk` 再跑即可。没有把任何字体二进制放进仓库，避免授权问题。

## License

代码以 MIT 发布。参考视频的创意与文案版权归原作者所有，本仓库仅作为动效复刻的技术示例。
