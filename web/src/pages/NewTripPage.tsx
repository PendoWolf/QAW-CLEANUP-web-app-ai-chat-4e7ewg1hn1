import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { tripsApi, type NewTrip } from "../api/trips";
import { tripTrackProperties, trackEvent } from "../analytics/pendo";
import { TripForm } from "../components/TripForm";

/** Plans a new trip, then goes back to the trip list. */
export function NewTripPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const createTrip = async (trip: NewTrip) => {
    try {
      setError(null);
      const created = await tripsApi.create(trip);
      // Confirms the trip was saved, which the Add trip click alone can't show.
      trackEvent("trip_created", { tripId: created.id, ...tripTrackProperties(trip) });
      navigate("/trips");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <TripForm heading="Plan a trip" submitLabel="Add trip" onSubmit={createTrip} />
      {error && <p className="error">{error}</p>}
    </>
  );
}
