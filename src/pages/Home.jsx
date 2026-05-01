import React, { useEffect, useState } from 'react'
import getGames from '../config/game.api.js'


const Home = () => {

  const [games, setGames] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await getGames();
      console.log(res)

      // console.log("API Response:", res);
      // console.log("Games Data:", res.data.results);

      setGames(res.data.results);
    }

    fetchData();
  }, [])

  return (
    <div>
      <h1>Games</h1>
      {games.map((game) => (
        <p key={game.id}>{game.name}</p>
      ))}
    </div>
  )
}

export default Home