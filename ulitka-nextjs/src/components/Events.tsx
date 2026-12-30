import { events } from "@/data/content";
import Reveal from "./Reveal";

export default function Events() {
  return (
    <section id="events" className="alt">
      <div className="container">
        <div className="sec-head">
          <Reveal className="kicker">Мероприятия</Reveal>
          <Reveal as="h2">Афиша и приватные события</Reveal>
          <Reveal as="p">
            Карточки ниже показывают формат блока: дата, название, описание,
            время. Реальные события заполняются по афише ресторана.
          </Reveal>
        </div>
        <div className="events">
          {events.map((ev, i) => (
            <Reveal key={i} className="ev">
              <div className="ev-date">
                <b>{ev.day}</b>
                <small>{ev.month}</small>
              </div>
              <div className="ev-body">
                <h3>{ev.title}</h3>
                <p>{ev.desc}</p>
                <div className="ev-meta">{ev.meta}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="demo-note">
          Также добавим блок привата: банкеты, дни рождения, корпоративы — с
          условием «по запросу».
        </div>
      </div>
    </section>
  );
}
