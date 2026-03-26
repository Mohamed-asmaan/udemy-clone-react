function Topics() {
    return (
        <>
          <section className="topics">
    <div className="topics__input">
      <h2 className="topics__title">Topics Recommended for You</h2>
      <input type="text" placeholder="Topic suggestions" />
    </div>

    <ul className="topics_list">
      <li className="topics__button">Website</li>
      <li className="topics__button">Javascript</li>
      <li className="topics__button">Css</li>
      <li className="topics__button">Mongo DB</li>
      <li className="topics__button">Azure</li>
      <li className="topics__button">Docker</li>
      <li className="topics__button">Github</li>
      <li className="topics__button">React.js</li>
      <li className="topics__button">Chatgpt</li>
    </ul>
  </section>
        </>
    )
}

export default Topics