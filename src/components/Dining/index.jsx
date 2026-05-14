import './index.css'

const diningData = [
  {
    id: 1,
    name: 'Luxury Dining',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
    location: 'Hyderabad',
  },
  {
    id: 2,
    name: 'Family Restaurant',
    image:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9',
    location: 'Chennai',
  },
  {
    id: 3,
    name: 'Candle Light Dinner',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    location: 'Bangalore',
  },
]

const Dining = () => {
  return (
    <div className='dining-container'>
      <h1>Dining Restaurants</h1>

      <div className='dining-grid'>
        {diningData.map((item) => (
          <div
            className='dining-card'
            key={item.id}
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <div className='dining-content'>
              <h2>{item.name}</h2>

              <p>{item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dining