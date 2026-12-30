import { Link } from 'react-router';

type NavigationComponentProps = {
	label: string;
	link?: string;
}

const NavigationComponent = ({ label, link='/' }: NavigationComponentProps) => {
  return (
		<>
			<Link className='hover:bg-blue-100 rounded-full py-2 px-3' to={link ? link : '/'}>{label}</Link> 
		</>
	);
};

export default NavigationComponent;