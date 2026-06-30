import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./components/Header.jsx";
import CardGrid from "./components/CardGrid.jsx";

function App() {
  const [cards, setCards] = useState([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);

  useEffect(() => {
    try {
      fetchData().then((data) => {
        if (data.length > 0) setCards(data);
      });
    } catch (e) {
      console.error(e.error);
    }

    return () => {};
  }, []);

  return (
    <>
      <Header best={bestScore} current={currentScore} />
      {cards.length > 0 && <CardGrid cards={cards} click={handleClick} />}
    </>
  );

  function handleClick(cardID) {
    if (clickedCards.includes(cardID)) {
      if (currentScore > bestScore) {
        setBestScore(currentScore);
      }
      // Game Over
      alert("Game Over!");
      setCurrentScore(0);
      setClickedCards([]);
      return;
    }

    // Unique card clicked
    const newClickedCards = [...clickedCards, cardID];
    if (newClickedCards.length === 10) {
      alert("You Win!");
      setBestScore(10);
      setCurrentScore(0);
      setClickedCards([]);
      return;
    }

    shuffleCards();
    setCurrentScore((prev) => prev + 1);
    setClickedCards(newClickedCards);
  }

  function shuffleCards() {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
  }
}

async function fetchData() {
  try {
    const allPokemon = await fetchPokemon();
    const pokemonData = await fetchPokemonData(allPokemon);
    return pokemonData.length > 0 ? pokemonData : [];
  } catch (e) {
    console.log(e);
  }
}

function fetchPokemon() {
  return fetch("https://pokeapi.co/api/v2/pokemon?limit=10").then((response) =>
    response.json(),
  );
}

async function fetchPokemonData(allPokemon) {
  let resultObj = [];
  await Promise.all(
    allPokemon.results.map((pokemon) =>
      fetch(pokemon.url).then((res) => res.json()),
    ),
  ).then((data) => {
    data.forEach((item) => {
      let obj = {
        id: item.id,
        name: item.name,
        image_url: item.sprites?.other.dream_world.front_default,
      };
      resultObj.push(obj);
    });
  });
  return resultObj;
}

export default App;
