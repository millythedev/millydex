// i love T
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchAllPokemon, REGIONS } from './utils/api';
import { Pokemon } from './types/pokemon';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PokemonList from './components/PokemonList';
import PokemonDetail from './components/PokemonDetail';

// loads all 386 pokemon once, after that everything is just filtering that list
function App() {
  // allPokemon never changes after loading, filteredPokemon is what actually shows on screen
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);
  // search, type and region all stack on top of each other
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemonId, setSelectedPokemonId] = useState<number | null>(null);

  // comes from the IndexedDB cache if it's less than a day old, otherwise hits pokeapi
  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setIsLoading(true);
        const data = await fetchAllPokemon();
        setAllPokemon(data);
        setFilteredPokemon(data);
      } catch (err) {
        setError('Failed to load Pokémon data. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadPokemon();
  }, []);

  // rerun the filters any time the search, type or region changes
  useEffect(() => {
    let filtered = allPokemon;

    // Filter by region (just a dex number range)
    const region = REGIONS.find(r => r.name === selectedRegion);
    if (region && region.name !== 'all') {
      filtered = filtered.filter(pokemon => pokemon.id >= region.start && pokemon.id <= region.end);
    }

    // Filter by type if not 'all'
    if (selectedType !== 'all') {
      filtered = filtered.filter(pokemon =>
        pokemon.types.some(t => t.type.name === selectedType)
      );
    }

    // Filter by search term, works with names or numbers like 25 / #025
    const term = searchTerm.trim().toLowerCase();
    if (term !== '') {
      const asNumber = parseInt(term.replace('#', ''), 10);
      filtered = filtered.filter(pokemon =>
        pokemon.name.toLowerCase().includes(term) ||
        pokemon.id === asNumber
      );
    }

    setFilteredPokemon(filtered);
  }, [searchTerm, selectedType, selectedRegion, allPokemon]);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
  };

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
  };

  const handleSelectPokemon = (id: number) => {
    setSelectedPokemonId(id);
  };

  const handleCloseDetail = () => {
    setSelectedPokemonId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-blue-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute w-64 h-64 bg-red-200 rounded-full opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ top: '10%', left: '5%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-200 rounded-full opacity-20"
          animate={{
            x: [0, -150, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ top: '30%', right: '10%' }}
        />
        <motion.div
          className="absolute w-72 h-72 bg-yellow-200 rounded-full opacity-20"
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ bottom: '15%', left: '15%' }}
        />
      </div>

      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <SearchBar 
          searchTerm={searchTerm} 
          selectedType={selectedType}
          selectedRegion={selectedRegion}
          onSearchChange={handleSearchChange}
          onTypeChange={handleTypeChange}
          onRegionChange={handleRegionChange}
        />
        
        {error ? (
          <div className="text-center p-8 bg-red-100 rounded-lg text-red-700">
            <p className="font-medium text-lg">{error}</p>
            <button 
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <PokemonList 
              pokemonList={filteredPokemon} 
              onSelectPokemon={handleSelectPokemon}
              isLoading={isLoading}
            />
          </AnimatePresence>
        )}
      </main>

      {selectedPokemonId && (
        <PokemonDetail 
          pokemonId={selectedPokemonId} 
          onClose={handleCloseDetail} 
        />
      )}
    </div>
  );
}

export default App;