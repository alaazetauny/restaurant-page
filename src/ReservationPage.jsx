import ReservationForm from "./ReservationForm";
import ReservationInfo from "./ReservationInfo";

export default function ReservationPage() {
  return (
    <div>
      <h1>Tisch reservieren</h1>
      <p>Wir freuen uns auf Ihren Besuch!</p>

      <ReservationForm />
      <ReservationInfo />
    </div>
  );
}
