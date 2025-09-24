function Card({ title, category, image, link }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{category}</p>
      <a href={link} target="_blank" rel="noreferrer">
        <button>Learn More</button>
      </a>
    </div>
  );
}

export default Card;
