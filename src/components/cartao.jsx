function Cartao({ serie, favorito, onFavorito }) {
  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden border border-blue-100">
      <img
        src={
          serie.image?.medium || "https://placehold.co/300x450?text=Sem+Imagem"
        }
        alt={serie.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{serie.name}</h2>

        <p className="text-gray-600 mt-2">
          Géneros: {serie.genres?.join(", ") || "Não disponível"}
        </p>

        <p className="text-gray-600 mt-1">
          Classificação: {serie.rating?.average || "Não disponível"}
        </p>

        <p className="text-gray-600 mt-1">
          Estado: {serie.status || "Não disponível"}
        </p>

        <button
          type="button"
          onClick={() => onFavorito(serie)}
          aria-pressed={favorito}
          className={`mt-4 w-full py-2 rounded-lg text-white font-semibold ${
            favorito
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {favorito ? "Guardado" : "Guardar"}
        </button>
      </div>
    </article>
  );
}

export default Cartao;
