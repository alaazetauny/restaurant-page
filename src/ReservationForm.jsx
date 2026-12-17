export default function ReservationForm() {
  return (
    <form>
      <div>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />
      </div>

      <div>
        <label htmlFor="email">E-Mail:</label>
        <input type="email" id="email" name="email" required />
      </div>

      <div>
        <label htmlFor="date">Datum:</label>
        <input type="date" id="date" name="date" required />
      </div>

      <div>
        <label htmlFor="time">Uhrzeit:</label>
        <input type="time" id="time" name="time" required />
      </div>

      <div>
        <label htmlFor="guests">Anzahl der Personen:</label>
        <input type="number" id="guests" name="guests" min="1" required />
      </div>

      <button type="submit">Reservierung anfragen</button>
    </form>
  );
}
