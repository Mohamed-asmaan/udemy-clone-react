import img1 from "../assets/images/CI-1.webp";
import img2 from "../assets/images/CI-2.jpg";
import img3 from "../assets/images/Cl-3.png";
import img4 from "../assets/images/Cl-4.jpeg";


function Courses() {
    return (
        <>
             <section className="courses courses--recommended">
    <div className="courses__header">
      <h2>Recommended for you</h2>
      <p>Pick the best fit</p>
    </div>

    <div className="courses__list">

      <article className="courses__item">
        <img
          className="courses__img"
          src={img1}
          alt="2026 Python Data Visualization Masterclas"
        />
        <div className="courses__content">
          <h3>2026 Python Data Visualization Masterclass</h3>
          <p>Col Steele</p>
          <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
          <p>₹499 <del>1999</del></p>
          <button className="courses__button">Enroll now</button>
        </div>
      </article>

      <article className="courses__item">
        <img
          className="courses__img"
          src={img2}
          alt="Web Development Bootcamp 2026 | Advance"
        />
        <div className="courses__content">
          <h3>Web Development Bootcamp 2026 | Advance</h3>
          <p>Col Steele</p>
          <p>3.8 <span aria-hidden="true">⭐⭐⭐</span></p>
          <p>₹699 <del>3999</del></p>
          <button className="courses__button">Enroll now</button>
        </div>
      </article>

      <article className="courses__item">
        <img
          className="courses__img"
          src={img3}
          alt="Master UI/UX Designing with Figma"
        />
        <div className="courses__content">
          <h3>Master UI/UX Designing with Figma</h3>
          <p>Col Steele</p>
          <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
          <p>₹1499 <del>11999</del></p>
          <button className="courses__button">Enroll now</button>
        </div>
      </article>

      <article className="courses__item">
        <img
          className="courses__img"
          src={img4}
          alt="Basic to advance java core training"
        />
        <div className="courses__content">
          <h3>Basic to advance java core training</h3>
          <p>Col Steele</p>
          <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
          <p>₹799 <del>1750</del></p>
          <button className="courses__button">Enroll now</button>
        </div>
      </article>

    </div>
  </section>
        </>
    )
}

export default Courses