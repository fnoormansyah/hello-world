"use client";

import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => null,
});

export default function SceneMount() {
  return (
    <div className="absolute inset-0 z-10">
      <Scene3D />
    </div>
  );
}
