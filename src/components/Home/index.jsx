import { useEffect, useState } from 'react'

import Navbar from '../Navbar'
import Hero from '../Hero'
import RestaurantCard from '../RestaurantCard'

import API_URL from '../../restaurants'

import './index.css'

const Home = () => {
  const [restaurants, setRestaurants] =
    useState([])

  const [search, setSearch] = useState('')

  const [loading, setLoading] =
    useState(true)

  const [sortBy, setSortBy] =
    useState('default')

  useEffect(() => {
    const getRecipes = async () => {
      const response = await fetch(API_URL)

      const data = await response.json()

      setRestaurants(data.recipes)

      setLoading(false)
    }

    getRecipes()
  }, [])

  const filteredRestaurants =
    restaurants.filter((restaurant) =>
      restaurant.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  const sortedRestaurants = [
    ...filteredRestaurants,
  ]

  if (sortBy === 'high') {
    sortedRestaurants.sort(
      (a, b) => b.rating - a.rating
    )
  }

  if (sortBy === 'low') {
    sortedRestaurants.sort(
      (a, b) => a.rating - b.rating
    )
  }

  return (
    <div>
      <Navbar />

      <Hero
        search={search}
        setSearch={setSearch}
      />

      <div className='restaurant-section'>
        <div className='top-section'>
          <h2>Popular Foods</h2>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
          >
            <option value='default'>
              Sort By
            </option>

            <option value='high'>
              Rating High to Low
            </option>

            <option value='low'>
              Rating Low to High
            </option>
          </select>
        </div>

        {loading ? (
          <h1>Loading...</h1>
        ) : (
          <div className='restaurant-grid'>
            {sortedRestaurants.map(
              (restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />
              )
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home