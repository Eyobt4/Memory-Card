import { useState,useEffect } from 'react'
import axios from 'axios'
import './App.css'
import GameBoard from './componets/GameBoard'

function App() {


  useEffect(()=>{

    const fetchPokemon = async ()=>{
    const difficulty = 20
    const url = `https://pokeapi.co/api/v2/berry/?offset=1&limit=${difficulty}`;
    
    try{

        const response = await axios.get(url)
        console.log([response.data.results])

      }
      catch(error){
        console.error("The error is: ",error)
      }

    }
    fetchPokemon();
},[])

  return (
    <>
      <div>
        <h1>Memory Card Game</h1>
        <Headers/>
        <GameBoard/>
      </div>
    </>
  )
}

export default App
