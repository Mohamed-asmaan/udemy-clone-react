import heroImg from "../assets/images/udemy-hero-banner.png"


function Hero() {
    return (
        <>
            <section className="hero-section">
                <img
                    className="hero-section__image"
                    src={heroImg}
                    alt="sales-image"
                />

                <div className="hero-section__content">
                    <div>
                        <h1>Udemy Flash Sale! 24 hours to save</h1>
                        <p>
                            Get the top Courses for just 449. Just one day to save but a lifetime to learn
                        </p>
                    </div>

                    <button className="hero-section__content-button">
                        Save now
                    </button>
                </div>
            </section>
        </>
    )
}

export default Hero