import { useEffect, useState } from 'react';
import SpotCard from '../components/SpotCard';
import type { Spot } from '../types/spot';

const Spots = () => {
	const [spots, setSpots] = useState<Spot[]>([]);
	const [loading, setloading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const loadSpots = async () => {
			try {
				const res = await fetch('api/spots');
				if (!res.ok) throw new Error('Failed to fetch spots');
				setSpots(await res.json());
			} catch (err) {
				setError(err instanceof Error ? err.message : 'Something went wrong');
			} finally {
				setloading(false);
			}
		}
		loadSpots();
	}, []);

	if (loading) return <p>Loading spots...</p>;
  if (error) return <p>{error}</p>;
	
	return (
		<>
			<h1 className="mb-4 text-2xl font-bold">
        {spots.length} {spots.length === 1 ? 'spot' : 'spots'}
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {spots.map((spot) => (
          <SpotCard key={spot.id} name={spot.name} facilities={spot.facilities} />
        ))}
      </div>	
		</>
	)
}

export default Spots;