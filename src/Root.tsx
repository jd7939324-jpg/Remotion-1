import React from "react";
import { Composition } from "remotion";
import { SalbutamolParesia } from "./SalbutamolParesia";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Estimulo"
        component={SalbutamolParesia}
        durationInFrames={2700}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
