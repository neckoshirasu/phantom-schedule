type EventCardProps = {
  title: string;
  date: string;
  location: string;
};

export default function EventCard({
  title,
  date,
  location
}: EventCardProps) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "16px",
        marginBottom: "12px",
        borderRadius: "8px",
      }}
    >
      <h3>{title}</h3>
      <p>{date}</p>
      <p>{location}</p>
    </div>
  );
}