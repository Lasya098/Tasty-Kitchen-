import { Link } from 'react-router-dom'
import './index.css'

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className='card-link'
    >
      <div className='restaurant-card'>
        <img
          src={restaurant.image}
          alt={restaurant.name}
        />

        <div className='card-content'>
          <div className='top-row'>
            <h3>{restaurant.name}</h3>

            <span className='rating'>
              {restaurant.rating}
            </span>
          </div>

          <p>{restaurant.cuisine}</p>

          <div className='bottom-row'>
            <span>{restaurant.mealType?.[0]}</span>

            <span>
              {restaurant.reviewCount} Reviews
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default RestaurantCard