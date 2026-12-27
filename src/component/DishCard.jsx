
import React from 'react'

const DishCard = ({ name, price, soldOut, popular, image, onAddToCart }) => {
  return (
    <div className="card">

      <div className="image-container">
        <img src={image} alt={name} className="dish-image" />

        {popular && (
          <span className="popular">🔥 Popular</span>
        )}

        {soldOut && (
          <span className="soldout-label">Sold Out</span>
        )}
      </div>

      <div className="card-content">

        <h3>{name}</h3>

        <p className="price">
          {price.toLocaleString()} <span>Riel</span>
        </p>

        {soldOut ? (
          <button className="soldout-btn" disabled>
            Sold Out
          </button>
        ) : (
          <button className="add-btn" onClick={onAddToCart}>
            + Add to Cart
          </button>
        )}

      </div>

    </div>
  )
}

export default DishCard
