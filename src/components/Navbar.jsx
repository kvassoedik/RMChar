import './Navbar.css'

export default function Navbar() {
    return (

            <nav className="navbar">
                <ul className="navbar-list">
                    <li className="navbar-item"><a href="/">Home</a></li>
                    <li className="navbar-item"><a href="/characters">Characters</a></li>
                    <li className="navbar-item"><a href="/locations">Locations</a></li>
                    <li className="navbar-item"><a href="/episodes">Episodes</a></li>
                </ul>
            </nav>

    )
}