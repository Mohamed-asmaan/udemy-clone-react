import c1 from "../assets/images/CI-1.webp";
import c2 from "../assets/images/CI-2.jpg";
import c3 from "../assets/images/Cl-3.png";
import c4 from "../assets/images/Cl-4.jpeg";
import c5 from "../assets/images/Cl-5.png";
import c6 from "../assets/images/Cl-6.png";
import c7 from "../assets/images/Cl-7.webp";
import c8 from "../assets/images/Cl-8.webp";





function CoursesPopular() {
    return (
        <>
            <section className="courses courses--popular">
                <div className="courses__header">
                    <h2>Most Popular</h2>
                    <p>Pick the best fit</p>
                </div>

                <div className="courses__list">

                    <article className="courses__item">
                        <div className="courses__content">
                            <img className="courses__img" src={c1} alt="2026 Python Data Visualization Masterclass" />
                            <h3>2026 Python Data Visualization Masterclass</h3>
                            <p>Col Steele</p>
                            <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹499 <del>1999</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c2} alt="Web Development Bootcamp 2026 | Advance" />
                        <div className="courses__content">
                            <h3>Web Development Bootcamp 2026 | Advance</h3>
                            <p>Col Steele</p>
                            <p>3.8 <span aria-hidden="true">⭐⭐⭐</span></p>
                            <p>₹699 <del>3999</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c3} alt="Master UI/UX Designing with Figma" />
                        <div className="courses__content">
                            <h3>Master UI/UX Designing with Figma</h3>
                            <p>Col Steele</p>
                            <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹1499 <del>11999</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c4} alt="Basic to advance java core training" />
                        <div className="courses__content">
                            <h3>Basic to advance java core training</h3>
                            <p>Col Steele</p>
                            <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹799 <del>1750</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c5} alt="Complete React.js Developer Bootcamp" />
                        <div className="courses__content">
                            <h3>Complete React.js Developer Bootcamp</h3>
                            <p>Angela Yu</p>
                            <p>4.7 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹899 <del>2999</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c6} alt="Advanced Node.js & Express Mastery" />
                        <div className="courses__content">
                            <h3>Advanced Node.js & Express Mastery</h3>
                            <p>Maximilian Schwarzmüller</p>
                            <p>4.6 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹749 <del>3499</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c7} alt="Full Stack MERN Project Workshop" />
                        <div className="courses__content">
                            <h3>Full Stack MERN Project Workshop</h3>
                            <p>Stephen Grider</p>
                            <p>4.8 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹1199 <del>4999</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                    <article className="courses__item">
                        <img className="courses__img" src={c8} alt="Modern CSS & Responsive Design Pro" />
                        <div className="courses__content">
                            <h3>Modern CSS & Responsive Design Pro</h3>
                            <p>Jonas Schmedtmann</p>
                            <p>4.9 <span aria-hidden="true">⭐⭐⭐⭐</span></p>
                            <p>₹699 <del>2499</del></p>
                            <button className="courses__button">Enroll now</button>
                        </div>
                    </article>

                </div>
            </section>
        </>
    )
}

export default CoursesPopular