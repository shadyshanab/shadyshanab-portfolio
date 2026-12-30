import Image from 'next/image';
import s from './ContentPage.module.scss';

interface Props {
    screens: string[];
    alt: string;
    sizes: string;
    /** Behind the phones; the card colour of the page by default. */
    color?: string;
    className?: string;
    preload?: boolean;
}

/** A phone screenshot cropped to a wide frame shows only its top, so apps show whole screens side by side. */
const PhoneScreens = ({ screens, alt, sizes, color, className = '', preload }: Props) => (
    <span className={`${s.shot} ${s.phones} ${className}`} style={{ background: color }}>
        {screens.map((src, i) => (
            <Image key={src} src={src} alt={i === 0 ? alt : ''} width={900} height={1950} sizes={sizes} preload={preload} />
        ))}
    </span>
);

export default PhoneScreens;
