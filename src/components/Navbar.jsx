import './Navbar.css'
import { useEffect, useState } from 'react'

export default function Navbar() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 700) setOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (

            <nav className="navbar">
                <div className='navbar-inner'>
                    <button
                        className="navbar-toggle"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="navbar-menu"
                        >
                        ☰
                    </button>
                    <ul id="navbar-menu" className={`navbar-list ${open ? "open" : ""}`}>
                    <li className="navbar-item"><a href="/" onClick={() => setOpen(false)}>Home</a></li>
                    <li className="navbar-item"><a href="/characters" onClick={() => setOpen(false)}>Characters</a></li>
                    <li className="navbar-item"><a href="/locations" onClick={() => setOpen(false)}>Locations</a></li>
                    <li className="navbar-item"><a href="/episodes" onClick={() => setOpen(false)}>Episodes</a></li>
                    </ul>
                </div>
            </nav>

    )
}