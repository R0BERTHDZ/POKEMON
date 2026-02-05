import Link from "next/link";
import { getPokemon } from "@/lib/api";
import { notFound } from "next/navigation";

interface Props {
  params: {
    id: string;
  };
}

export default async function PokemonDetail({ params }: Props) {
  const { id } = await params;
  const pokemon = await getPokemon(id);

  // Si no existe el pokemon (ej: id 9999), mostramos página 404
  if (!pokemon) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6 flex items-center justify-center">
      <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full border border-gray-700">
        
        {/* Botón de volver */}
        <div className="p-6 border-b border-gray-700">
          <Link 
            href="/" 
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors flex items-center gap-2"
          >
            &larr; Volver a la lista
          </Link>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Imagen */}
          <div className="md:w-1/2 bg-gray-700 p-10 flex items-center justify-center">
            <img
              src={
                pokemon.sprites.other?.["official-artwork"]?.front_default ||
                pokemon.sprites.front_default
              }
              alt={pokemon.name}
              className="w-64 h-64 object-contain drop-shadow-lg animate-bounce-slow"
            />
          </div>

          {/* Información */}
          <div className="md:w-1/2 p-8">
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-4xl font-bold capitalize text-gray-100">
                {pokemon.name}
              </h1>
              <span className="text-2xl font-mono text-gray-400">#{pokemon.id}</span>
            </div>

            {/* Tipos */}
            <div className="flex gap-2 mb-6">
              {pokemon.types.map((t) => (
                <span
                  key={t.type.name}
                  className="px-3 py-1 bg-blue-900 text-blue-100 rounded-full text-sm font-bold capitalize"
                >
                  {t.type.name}
                </span>
              ))}
            </div>

            {/* Estadísticas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-300 border-b border-gray-700 pb-2">Estadísticas Base</h3>
              {pokemon.stats.map((s) => (
                <div key={s.stat.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize text-gray-400">{s.stat.name}</span>
                    <span className="font-bold text-gray-200">{s.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
