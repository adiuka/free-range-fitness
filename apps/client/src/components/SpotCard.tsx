type Spot = {
  id: number;
  name: string;
  facilities: string[];
};

const SpotCard = ({ name, facilities}: Omit<Spot, 'id'>) => {
  return (
		<div className='rounded-xl border border-primary/20 p-4'>
			<h2 className='font-semibold'>{name}</h2>
			<ul className='mt-3 flex flex-wrap gap-2'>
				{facilities.map((facility) => (
					<li key={facility} className='rounded-full bg-primary/10 px-3 py-1 text-sm'>{facility}</li>
				))}
			</ul>
		</div>
	);
}

export default SpotCard;