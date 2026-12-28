import { Link, Outlet } from 'react-router';

const RootLayout = () => {
  return (
		<>
			<nav className='flex gap-4 border-b p-4'>
				<Link to="/">Home</Link>
				<Link to="/spots">Spots</Link>
			</nav>
			<main className='mx-auto max-w-7x1 p-4'>
				<Outlet />
			</main>
		</>
	)
};

export default RootLayout;