import Link from "next/link";
import { getPokemons } from "@/lib/api";

export default async function Home() {
  // Obtenemos los datos directamente en el servidor
  const pokemons = await getPokemons(25);

  return (
    <main className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-400 mb-10">
          Mis Pokemones
        </h1>
        
        {/* Grid responsivo: 1 columna en móvil (sm), 2 en tablet, 4 en escritorio (lg) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pokemons.map((pokemon) => {
            // Obtenemos el ID desde la URL del pokemon para usarlo en la imagen y el link
            const id = pokemon.url.split("/").filter(Boolean).pop();
            const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

            return (
              <Link 
                href={`/pokemon/${id}`} 
                key={pokemon.name}
                className="bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group border border-gray-700"
              >
                <div className="bg-gray-700 p-4 flex justify-center items-center">
                  <img
                    src={imageUrl}
                    alt={pokemon.name}
                    className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <span className="text-gray-400 text-xs font-mono">#{id}</span>
                  <h2 className="text-lg font-bold capitalize text-gray-100 mt-1">
                    {pokemon.name}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
