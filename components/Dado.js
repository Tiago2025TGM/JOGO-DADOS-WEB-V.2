export default function Dado({ valor }) {
  return (
    <div className="dice-card">
      <img src={`/dice-${valor}.svg`} alt={`Dado ${valor}`} />
    </div>
  );
}
