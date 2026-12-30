import { Link, Outlet } from 'react-router';
import NavigationComponent from '../components/NavigationComponent';

const RootLayout = () => {
  return (
		<>
			<nav className='flex gapx-4 border-b px-4'>
				<NavigationComponent label='Home' />
				<NavigationComponent label='Spots' link='/spots' />
			</nav>
			<main className='mx-auto max-w-7x1 p-4'>
				<Outlet />
			</main>
		</>
	)
};

export default RootLayout;