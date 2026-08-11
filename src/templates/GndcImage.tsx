import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";

export type GndcImageProps = {
  image: string;
  imagePosition?: string;
  logo?: string;
  accentText?: string;
  headline: string;
  cta?: string;
  brandColor?: string;
};

export const imageDefaults: GndcImageProps = {
  image: "assets/sample-cover.svg",
  imagePosition: "center center",
  logo: "assets/logo-placeholder.svg",
  accentText: "TIÊU ĐIỂM:",
  headline: "TIÊU ĐIỂM: Thay tiêu đề tin tức của bạn tại examples/image.json",
  cta: "Xem video tại bình luận",
  brandColor: "#b30008",
};

const splitAccent = (headline: string, accentText?: string) => {
  if (!accentText || !headline.startsWith(accentText)) return {accent: "", rest: headline};
  return {accent: accentText, rest: headline.slice(accentText.length)};
};

const headlineSize = (text: string) => {
  const n = text.replace(/\s+/g, " ").trim().length;
  if (n > 112) return 41;
  if (n > 92) return 45;
  if (n > 72) return 49;
  return 53;
};

export const GndcImage: React.FC<GndcImageProps> = (props) => {
  const data = {...imageDefaults, ...props};
  const src = staticFile(data.image.replace(/^\//, ""));
  const {accent, rest} = splitAccent(data.headline, data.accentText);
  const red = data.brandColor ?? "#b30008";
  return (
    <AbsoluteFill style={{background: "#171717", overflow: "hidden", fontFamily: "Arial, sans-serif"}}>
      <Img src={src} style={{position: "absolute", inset: -32, width: "calc(100% + 64px)", height: "calc(100% + 64px)", objectFit: "cover", filter: "blur(28px) brightness(.58)", transform: "scale(1.05)"}} />
      <div style={{position: "absolute", inset: "0 0 auto", height: 716, overflow: "hidden", maskImage: "linear-gradient(to bottom,#000 0%,#000 60%,transparent 100%)"}}>
        <Img src={src} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: data.imagePosition}} />
      </div>
      <div style={{position: "absolute", inset: 0, background: `linear-gradient(to bottom,transparent 42%,${red}22 54%,${red}99 76%,${red} 100%)`}} />
      {data.logo ? <Img src={staticFile(data.logo)} style={{position: "absolute", left: 28, top: 26, width: 118, height: 118, objectFit: "contain", filter: "drop-shadow(0 5px 10px #0008)"}} /> : null}
      <div style={{position: "absolute", left: 52, top: 764, width: 920, height: 319, borderRadius: 22, background: "white", boxShadow: "0 18px 34px #4006", display: "flex", alignItems: "center", justifyContent: "center", padding: "58px 38px 40px", boxSizing: "border-box", textAlign: "center", fontSize: headlineSize(data.headline), lineHeight: 1.24, letterSpacing: -1.15, fontWeight: 800, color: "#070707", whiteSpace: "pre-line"}}>
        <div style={{position: "absolute", left: 42, top: 31, width: 78, height: 10, borderRadius: 99, background: red}} />
        <span>{accent ? <span style={{color: red}}>{accent}</span> : null}{rest}</span>
      </div>
      <div style={{position: "absolute", left: 240, top: 1120, width: 544, height: 86, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", background: "white", boxShadow: "0 9px 14px #4007", color: red, fontSize: 34, fontWeight: 800}}>{data.cta}</div>
    </AbsoluteFill>
  );
};
