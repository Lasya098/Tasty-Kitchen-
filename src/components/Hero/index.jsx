import './index.css'

const Hero = ({ search, setSearch }) => {
  return (
    <div className='hero'>
      <div className='overlay'>
        <h1>Discover The Best Food</h1>

        <input
          type='text'
          placeholder='Search food'
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>
    </div>
  )
}

export default Hero