export default function ContactForm() {
  return (
    <form>
      <h2>Kontaktformular</h2>

      <div>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />
      </div>

      <div>
        <label htmlFor="email">E-Mail:</label>
        <input type="email" id="email" name="email" required />
      </div>

      <div>
        <label htmlFor="subject">Betreff:</label>
        <input type="text" id="subject" name="subject" />
      </div>

      <div>
        <label htmlFor="message">Nachricht:</label>
        <textarea id="message" name="message" required />
      </div>

      <button type="submit">Nachricht senden</button>
    </form>
  );
}
