import { useEffect, useState } from 'react'

import { useParams } from 'react-router-dom'

import API_URL from '../../restaurants'

import './index.css'

const RestaurantDetails = () => {
  const { id } = useParams()

  const [restaurant, setRestaurant] =
    useState(null)

  useEffect(() => {
    const getRecipe = async () => {
      const response = await fetch(
        `${API_URL}/${id}`
      )

      const data = await response.json()

      setRestaurant(data)
    }

    getRecipe()
  }, [id])

  const onClickOrderNow = () => {
    const existingOrders =
      JSON.parse(
        localStorage.getItem('orders')
      ) || []

    const updatedOrders = [
      ...existingOrders,
      restaurant,
    ]

    localStorage.setItem(
      'orders',
      JSON.stringify(updatedOrders)
    )

    alert('Added To Cart')
  }

  if (!restaurant) {
    return <h1>Loading...</h1>
  }

  return (
    <div className='details-page'>
      <img
        src={restaurant.image}
        alt={restaurant.name}
      />

      <div className='details-content'>
        <h1>{restaurant.name}</h1>

        <h3>{restaurant.cuisine}</h3>

        <h3>
          Rating: {restaurant.rating}
        </h3>

        <h3>
          Prep Time:
          {' '}
          {restaurant.prepTimeMinutes}
          mins
        </h3>

        <h3>
          Cook Time:
          {' '}
          {restaurant.cookTimeMinutes}
          mins
        </h3>

        <button onClick={onClickOrderNow}>
          Order Now
        </button>
      </div>
    </div>
  )
}

export default RestaurantDetails