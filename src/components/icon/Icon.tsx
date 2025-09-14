import './Icon.css';

type IconProps = {
    icon: string;
    text: string;
}

function Icon({icon, text}: IconProps) {
    return (
        <div className='iconAndText'>
            <img src={`./src/assets/icons/${icon}.png`} alt='icon'/>
            <div className='text'>{text}</div>
        </div>
    );
}

export default Icon