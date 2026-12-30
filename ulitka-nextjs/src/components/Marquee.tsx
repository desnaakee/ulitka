import { Fragment } from "react";
import { marqueeWords } from "@/data/content";

export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((word, i) => (
          <Fragment key={i}>
            <span>{word}</span>
            <b>✦</b>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
