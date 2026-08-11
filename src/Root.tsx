import React from "react";
import {Composition, Still} from "remotion";
import {GndcImage, imageDefaults} from "./templates/GndcImage";
import {GndcReel, reelDefaults, calculateReelMetadata} from "./templates/GndcReel";

export const Root: React.FC = () => (
  <>
    <Still
      id="GndcImage"
      component={GndcImage}
      width={1024}
      height={1280}
      defaultProps={imageDefaults}
    />
    <Composition
      id="GndcReel"
      component={GndcReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={450}
      defaultProps={reelDefaults}
      calculateMetadata={calculateReelMetadata}
    />
  </>
);
