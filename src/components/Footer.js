function Footer () {
    return (
        <>
         <section className="footer__category">
      <ul>
        <li>Udemy Business</li>
        <li>Teach on Udemy</li>
        <li>Get the app</li>
        <li>About us</li>
        <li>Contact Us</li>
      </ul>

      <ul>
        <li>Careers</li>
        <li>Blog</li>
        <li>Help and Support</li>
        <li>Affiliate</li>
        <li>Investors</li>
      </ul>
    </section>

    <section className="footer__logo">
      <a href="index.html">
        <img
          className="nav-bar__s1-logo"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcbC9JNrtvj6sdkH2pDn8Xg2u5uy_TTZ8Mzg&s"
          alt="Udemy Logo"
        />
      </a>

      <p>&copy; Udemy, Inc.</p>
    </section>
        </>
    )
}

export default Footer