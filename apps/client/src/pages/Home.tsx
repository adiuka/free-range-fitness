import { Link } from 'react-router';

const features = [
  { title: 'Find Spots', text: 'See outdoor workout areas near you.'},
  { title: 'Filter equipment', text: 'Pull-up bars, dip bars and more.' },
  { title: 'Open source', text: 'Built in the open, for everyone.' },
];

const Home = () => {
	return (
		<>
			<section className="py-12 text-center md:py-24">
        <h1 className="text-4xl font-bold md:text-6xl">Train outside, anywhere</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Find outdoor workout areas with the equipment you need.
        </p>
        <Link to="/spots" className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-medium text-white">
          Find spots
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((f) => (
          <article key={f.title} className="rounded-xl border border-primary/20 p-6">
            <h2 className="text-xl font-semibold text-primary">{f.title}</h2>
            <p className="mt-2">{f.text}</p>
          </article>
        ))}
      </section>
		</>
	)
}

export default Home;
