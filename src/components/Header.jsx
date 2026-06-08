const Header = ({ searchTerm, setSearchTerm }) => {
    return (
        <header className="header">
            <h1 className="logo">CineScope</h1>
            <input
                type="text"
                placeholder="Search movies..."
                className="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </header>
    )
}

export default Header
