function Navbar() {
    return (
        <>
  <header className="sticky-nav">
    <nav className="nav-bar">

      <div className="nav-bar__s1">
        <a href="index.html">
          <img
            className="nav-bar__s1-logo"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcbC9JNrtvj6sdkH2pDn8Xg2u5uy_TTZ8Mzg&s"
            alt="Udemy Logo"
          />
        </a>
      </div>

      <div className="nav-bar__s2">
        <form className="nav-bar__s2-form" action="index.html">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="search"
            placeholder="Search for anything here. Tech, Business. Art .."
            aria-label="Search courses"
          />
        </form>
      </div>

      <div className="nav-bar__s3">
        <p>Courses</p>

        <div className="nav-bar__s3-mylearning">
          <p>My Learning</p>
          <div className="nav-bar__s3-mylearning-menu">
            <p>You did not purchased anything yet</p>
          </div>
        </div>

        <svg className="nav-bar__s3-icons" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M1 1a1 1 0 1 0 0 2h1.78a.694.694 35.784 0 1 .657.474l3.297 9.893c.147.44.165.912.053 1.362l-.271 1.087C6.117 17.41 7.358 19 9 19h12a1 1 0 1 0 0-2H9c-.39 0-.64-.32-.545-.697l.205-.818A.64.64 142.028 0 1 9.28 15H20a1 1 0 0 0 .95-.684l2.665-8A1 1 0 0 0 22.666 5H6.555a.694.694 35.783 0 1-.658-.474l-.948-2.842A1 1 0 0 0 4 1zm7 19a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
        </svg>

        <svg className="nav-bar__s3-icons" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
          <path d="M413.418 360.813c-32.254-27.266-50.75-67.118-50.75-109.336V192c0-75.07-55.766-137.215-128-147.625V21.332C234.668 9.535 225.109 0 213.332 0 201.559 0 192 9.535 192 21.332v23.043C119.742 54.785 64 116.93 64 192v59.477c0 42.218-18.496 82.07-50.945 109.503A37.272 37.272 0 0 0 0 389.332c0 20.59 16.746 37.336 37.332 37.336h352c20.59 0 37.336-16.746 37.336-37.336 0-10.922-4.758-21.246-13.25-28.52zM213.332 512c38.637 0 70.957-27.543 78.379-64H134.953c7.426 36.457 39.746 64 78.379 64zm0 0" />
        </svg>

        <svg className="nav-bar__s3-icons" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
          <path d="M422.95 424.17c0 21.69-17.65 39.33-39.35 39.33H128.38c-21.68 0-39.33-17.64-39.33-39.33 0-92.06 74.9-166.95 166.95-166.95s166.95 74.89 166.95 166.95zM256 48.5c-47.9 0-86.86 38.97-86.86 86.86 0 47.9 38.96 86.86 86.86 86.86s86.86-38.96 86.86-86.86c0-47.89-38.96-86.86-86.86-86.86z" />
        </svg>
      </div>

      <div className="nav-bar__s4">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M3.5 7.5h17a1.5 1.5 0 1 0 0-3h-17a1.5 1.5 0 1 0 0 3zM20.5 10.5h-17a1.5 1.5 0 1 0 0 3h17a1.5 1.5 0 1 0 0-3zM20.5 16.5h-17a1.5 1.5 0 1 0 0 3h17a1.5 1.5 0 1 0 0-3z" />
        </svg>
      </div>

    </nav>
  </header>
        </>
    )
}

export default Navbar