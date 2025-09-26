import { cn } from "@/lib/utils";

interface ChoreIconProps {
    icon: string;
    className?: string;
}

export const ChoreIcon = ({ icon, className }: ChoreIconProps) => {
    switch (icon) {
        case 'dishes':
            return <DishesIcon className={className} />;
        case 'trash':
            return <TrashIcon className={className} />;
        case 'plant':
            return <PlantIcon className={className} />;
        case 'livingroom':
            return <LivingRoomIcon className={className} />;
        case 'bathroom':
            return <BathroomIcon className={className} />;
        case 'dog':
            return <DogIcon className={className} />;
        default:
            return <DefaultIcon className={className} />;
    }
};

const DishesIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-blue-500", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 30C14 27.2667 14 25.9 14.7071 25.1929C15.4142 24.4858 16.7333 24.4858 19.3714 24.4858H44.6286C47.2667 24.4858 48.5858 24.4858 49.2929 25.1929C50 25.9 50 27.2667 50 30V42C50 46 50 48 48.8284 49.1716C47.6569 50.3431 45.4142 50.3431 41 50.3431H23C18.5858 50.3431 16.3431 50.3431 15.1716 49.1716C14 48 14 46 14 42V30Z" stroke="currentColor" strokeWidth="2" />
        <path d="M22 24V22C22 19.4286 22 18.1429 22.8 17.3714C23.6 16.6 24.8571 16.6 27.3714 16.6H36.6286C39.1429 16.6 40.4 16.6 41.2 17.3714C42 18.1429 42 19.4286 42 22V24" stroke="currentColor" strokeWidth="2" />
        <path d="M14 38H50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 14C10.5 16.5 11 19 11 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 8C7 10.5 8 13.5 8 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const TrashIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-green-600", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 10L26.3333 5H37.6667L40 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 18H54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M50 18L47.3333 55H16.6667L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 28V44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 28V44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const PlantIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-emerald-500", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 50V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M42 58H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M46 50H18C16.8954 50 16 49.1046 16 48V44C16 42.8954 16.8954 42 18 42H46C47.1046 42 48 42.8954 48 44V48C48 49.1046 47.1046 50 46 50Z" stroke="currentColor" strokeWidth="2" />
        <path d="M32 24C32 24 38 22 40 14C42 6 32 4 32 4C32 4 22 6 24 14C26 22 32 24 32 24Z" fill="currentColor" />
        <path d="M32 24C38 27 44 28 44 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 24C26 27 20 28 20 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const LivingRoomIcon = ({ className }: { className?: string }) => (
     <svg className={cn("text-orange-500", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 32H56V42C56 43.1046 55.1046 44 54 44H10C8.89543 44 8 43.1046 8 42V32Z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 44V50" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M52 44V50" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 32V24C8 19.5817 11.5817 16 16 16H48C52.4183 16 56 19.5817 56 24V32" stroke="currentColor" strokeWidth="2" />
        <path d="M18 24C18 21.7909 19.7909 20 22 20H24C26.2091 20 28 21.7909 28 24V32H18V24Z" stroke="currentColor" strokeWidth="2" />
    </svg>
);

const BathroomIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-cyan-500", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 16H46L50 30H14L18 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 30V48C14 49.1046 14.8954 50 16 50H48C49.1046 50 50 49.1046 50 48V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 16V12C24 10.8954 24.8954 10 26 10H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 10V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const DogIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-yellow-600", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 20C36 17.7909 37.7909 16 40 16H44C46.2091 16 48 17.7909 48 20V40L36 52V20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 32V28C16 23.5817 19.5817 20 24 20H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 52H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 44H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52 28H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 30C25.1046 30 26 29.1046 26 28C26 26.8954 25.1046 26 24 26C22.8954 26 22 26.8954 22 28C22 29.1046 22.8954 30 24 30Z" fill="currentColor"/>
    </svg>
);

const DefaultIcon = ({ className }: { className?: string }) => (
    <svg className={cn("text-gray-400", className)} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12L32 2L42 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M52 22L62 32L52 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M62 32H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M42 52L32 62L22 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 62V42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 42L2 32L12 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 32H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
