import { useEffect, useState } from 'react'

import './index.css'

const Orders = () => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const storedOrders =
      JSON.parse(
        localStorage.getItem('orders')
      ) || []

    setOrders(storedOrders)
  }, [])

  const onClickRemove = (id) => {
    const updatedOrders = orders.filter(
      (item) => item.id !== id
    )

    setOrders(updatedOrders)

    localStorage.setItem(
      'orders',
      JSON.stringify(updatedOrders)
    )
  }

  return (
    <div className='orders-container'>
      <h1>Your Cart</h1>

      {orders.length === 0 ? (
        <div className='empty-orders'>
          <img
            src='https://cdn-icons-png.flaticon.com/512/2038/2038854.png'
            alt='empty orders'
          />

          <h2>Your Cart is Empty</h2>

          <p>
            Add food items to view here
          </p>
        </div>
      ) : (
        orders.map((item) => (
          <div
            className='order-card'
            key={item.id}
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <div className='order-content'>
              <h2>{item.name}</h2>

              <p>
                Rating:
                {' '}
                {item.rating}
              </p>

              <p>
                Cuisine:
                {' '}
                {item.cuisine}
              </p>

              <button
                className='remove-btn'
                onClick={() =>
                  onClickRemove(item.id)
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default Orders