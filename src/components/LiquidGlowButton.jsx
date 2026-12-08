import {useState} from 'react';

export default function LiquidGlowButton({children, onClick, className = ''}) {
    const [pos, setPos] = useState({ x: 0, y: 0})
    const [isHovered, setIsHovered] = useState(false);
    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({x: e.clientX - rect.left, y: e.clientY - rect.top});
    };
    return (
        <button
            type="button"
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative overflow-hidden ${className}`}
        >
            <span
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(120px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255, 0.45), transparent 80%)`,
                }}
            />
         <span className='relative z-10' >{children}</span>
        </button>
    );
}