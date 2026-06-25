import { events } from "../data/sampleEvents";
import EventCard from "../components/EventCard";

export default function Home() {

  return (
    <main>
      <h1>推し活マネージャー</h1>

      <h2>イベント一覧</h2>
      <div>
        {events.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            date={event.date}
            location={event.location}
          />
        ))}
      </div>
    </main>
  );
}