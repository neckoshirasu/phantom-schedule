import { events } from "../data/sampleEvents";

export default function Home() {

  return (
    <main>
      <h1>推し活マネージャー</h1>

      <h2>イベント一覧</h2>

      <ul>
        {events.map((event) => (
          <li>
            {event.title} {event.date}
          </li>
        ))}
      </ul>
    </main>
  );
}