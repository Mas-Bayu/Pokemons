import pokemonJSON from "../../data/pokemon.json";
import "./PokemonList.css";
import { useState } from "react";
import PokemonItem from "../PokemonItem/PokemonItem";

function PokemonList() {
  const [pokemons] = useState(pokemonJSON);
  const [search, setSearch] = useState("");
  const [filterPokemons, setFilterPokemons] = useState(pokemonJSON);

  const handleSearch = (e) => {
    let search = pokemons.filter((item) => {
      return item.name.toLowerCase().includes(e.target.value.toLowerCase());
    });
    setFilterPokemons(search);
  };

  return (
    <>
    <input
    type="text"
    placeholder="Search..."
    className="search"
    onChange={handleSearch}
    />

    <div className="list-pokemon">
      {filterPokemons.length == 0 ? (
        <div> data not found</div>
      ) : (
        filterPokemons.map((item) => (
          <PokemonItem
          key={item.id}
          pokemon={item}
          />
        ))
      )}
    </div>

    <div>
      <div className="list-pokemon">
        {filterPokemons.map((item) => (
          <PokemonItem key={item.id} pokemon={item} />
        ))}
      </div>
    </div>
    </>
  );
}

export default PokemonList;