import React from "react";
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

export type ReelScene = {
  label?: string;
  title: string;
  value?: string;
  body?: string;
  image?: string;
  durationSec?: number;
  opinion?: boolean;
};

export type GndcReelProps = {
  logo?: string;
  brand?: string;
  brandColor?: string;
  source?: string;
  intro: {eyebrow?: string; title: string; subtitle?: string; image?: string; durationSec?: number};
  scenes: ReelScene[];
  outro: {title?: string; question: string; image?: string; durationSec?: number};
};

export const reelDefaults: GndcReelProps = {
  logo: "assets/logo-placeholder.svg",
  brand: "GÓC NHÌN ĐA CHIỀU",
  brandColor: "#c9232c",
  source: "Nguồn: dữ liệu mẫu",
  intro: {eyebrow: "TIN NỔI BẬT", title: "TEMPLATE VIDEO REEL", subtitle: "Thay nội dung tại examples/reel.json", image: "assets/sample-cover.svg", durationSec: 4},
  scenes: [
    {label: "DỮ KIỆN 01", title: "Một con số nổi bật", value: "1.234", body: "Giải thích ngắn, cụ thể và có nguồn.", durationSec: 4},
    {label: "GÓC NHÌN", title: "Điều người xem cần lưu ý", body: "Nêu nhận định dựa trên dữ kiện, không biến suy luận thành sự thật.", durationSec: 4, opinion: true},
  ],
  outro: {title: "Ý KIẾN CỦA BẠN?", question: "Bạn đánh giá câu chuyện này như thế nào?", image: "assets/sample-cover.svg", durationSec: 3},
};

const sec = (n?: number) => Math.max(1, n ?? 4);
const totalSeconds = (p: GndcReelProps) => sec(p.intro.durationSec) + p.scenes.reduce((a, s) => a + sec(s.durationSec), 0) + sec(p.outro.durationSec);

export const calculateReelMetadata = ({props}: {props: GndcReelProps}) => ({durationInFrames: Math.ceil(totalSeconds({...reelDefaults, ...props}) * 30)});

const Backdrop: React.FC<{image?: string; color: string}> = ({image, color}) => (
  <AbsoluteFill style={{background: "#17120f"}}>
    {image ? <Img src={staticFile(image)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> : null}
    <AbsoluteFill style={{background: "linear-gradient(to bottom,#0008,#090604e8 76%,#090604)", boxShadow: `inset 0 -18px 0 ${color}`}} />
  </AbsoluteFill>
);

const Enter: React.FC<React.PropsWithChildren<{delay?: number}>> = ({children, delay = 0}) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [delay, delay + 16], [55, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const opacity = interpolate(f, [delay, delay + 12], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <div style={{transform: `translateY(${y}px)`, opacity}}>{children}</div>;
};

const Header: React.FC<Pick<GndcReelProps, "logo" | "brand" | "brandColor">> = ({logo, brand, brandColor}) => (
  <div style={{position: "absolute", left: 58, right: 58, top: 52, height: 104, display: "flex", alignItems: "center", gap: 22}}>
    {logo ? <Img src={staticFile(logo)} style={{width: 92, height: 92, objectFit: "contain"}} /> : null}
    <div style={{fontSize: 28, letterSpacing: 2, fontWeight: 800, color: "white", borderLeft: `5px solid ${brandColor}`, paddingLeft: 20}}>{brand}</div>
  </div>
);

const Intro: React.FC<{data: GndcReelProps}> = ({data}) => (
  <AbsoluteFill>
    <Backdrop image={data.intro.image} color={data.brandColor!} />
    <Header {...data} />
    <div style={{position: "absolute", left: 72, right: 72, bottom: 250}}>
      <Enter><div style={{color: data.brandColor, fontSize: 35, fontWeight: 900, letterSpacing: 3}}>{data.intro.eyebrow}</div></Enter>
      <Enter delay={8}><div style={{color: "white", fontSize: 88, lineHeight: 1.04, fontWeight: 900, marginTop: 22, whiteSpace: "pre-line"}}>{data.intro.title}</div></Enter>
      <Enter delay={18}><div style={{color: "#eee", fontSize: 39, lineHeight: 1.3, marginTop: 30}}>{data.intro.subtitle}</div></Enter>
    </div>
  </AbsoluteFill>
);

const Scene: React.FC<{data: GndcReelProps; scene: ReelScene; index: number}> = ({data, scene, index}) => (
  <AbsoluteFill>
    <Backdrop image={scene.image ?? data.intro.image} color={data.brandColor!} />
    <Header {...data} />
    <div style={{position: "absolute", left: 64, right: 64, top: 300}}>
      <Enter><div style={{color: scene.opinion ? "#ffd166" : data.brandColor, fontSize: 33, fontWeight: 900, letterSpacing: 2}}>{scene.label ?? `DỮ KIỆN ${String(index + 1).padStart(2, "0")}`}</div></Enter>
      <Enter delay={8}><div style={{fontSize: 65, lineHeight: 1.1, color: "white", fontWeight: 900, marginTop: 25}}>{scene.title}</div></Enter>
      {scene.value ? <Enter delay={18}><div style={{fontSize: 138, lineHeight: 1, color: "#ffd166", fontWeight: 900, marginTop: 75}}>{scene.value}</div></Enter> : null}
      <Enter delay={28}><div style={{background: "#fff", color: "#17120f", borderRadius: 30, padding: "42px 46px", fontSize: 40, lineHeight: 1.35, fontWeight: 700, marginTop: scene.value ? 55 : 85, boxShadow: "0 24px 50px #0008"}}>{scene.body}</div></Enter>
    </div>
    <div style={{position: "absolute", left: 65, bottom: 280, color: "#ddd", fontSize: 25}}>{data.source}</div>
  </AbsoluteFill>
);

const Outro: React.FC<{data: GndcReelProps}> = ({data}) => (
  <AbsoluteFill>
    <Backdrop image={data.outro.image ?? data.intro.image} color={data.brandColor!} />
    <Header {...data} />
    <div style={{position: "absolute", left: 70, right: 70, top: 570, textAlign: "center"}}>
      <Enter><div style={{fontSize: 40, fontWeight: 900, letterSpacing: 3, color: data.brandColor}}>{data.outro.title}</div></Enter>
      <Enter delay={10}><div style={{fontSize: 68, lineHeight: 1.15, color: "white", fontWeight: 900, marginTop: 40}}>{data.outro.question}</div></Enter>
      <Enter delay={24}><div style={{display: "inline-block", marginTop: 80, padding: "27px 52px", borderRadius: 999, background: "white", color: "#991920", fontSize: 34, fontWeight: 900}}>THEO DÕI · BÌNH LUẬN · CHIA SẺ</div></Enter>
    </div>
  </AbsoluteFill>
);

export const GndcReel: React.FC<GndcReelProps> = (props) => {
  const data = {...reelDefaults, ...props, intro: {...reelDefaults.intro, ...props.intro}, outro: {...reelDefaults.outro, ...props.outro}, scenes: props.scenes?.length ? props.scenes : reelDefaults.scenes};
  const {fps} = useVideoConfig();
  let cursor = 0;
  const introFrames = Math.round(sec(data.intro.durationSec) * fps);
  const blocks: React.ReactNode[] = [<Sequence key="intro" from={0} durationInFrames={introFrames}><Intro data={data} /></Sequence>];
  cursor += introFrames;
  data.scenes.forEach((scene, index) => {
    const frames = Math.round(sec(scene.durationSec) * fps);
    blocks.push(<Sequence key={`scene-${index}`} from={cursor} durationInFrames={frames}><Scene data={data} scene={scene} index={index} /></Sequence>);
    cursor += frames;
  });
  const outroFrames = Math.round(sec(data.outro.durationSec) * fps);
  blocks.push(<Sequence key="outro" from={cursor} durationInFrames={outroFrames}><Outro data={data} /></Sequence>);
  return <AbsoluteFill style={{fontFamily: "Arial, sans-serif"}}>{blocks}</AbsoluteFill>;
};
