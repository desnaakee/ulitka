import { galleryCaptions } from "@/data/content";
import Reveal from "./Reveal";
import PhotoIcon from "./PhotoIcon";

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="container">
        <div className="sec-head">
          <Reveal className="kicker">Атмосфера</Reveal>
          <Reveal as="h2">Как выглядит «Улитка»</Reveal>
          <Reveal as="p">
            Фотографии интерьера, зала и блюд появятся здесь после фотосъёмки.
            Рамки ниже показывают сетку и оформление будущей галереи.
          </Reveal>
        </div>
        <div className="gallery">
          {galleryCaptions.map((caption) => (
            <Reveal key={caption} className="ph">
              <PhotoIcon />
              <span>{caption}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
