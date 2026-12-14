
function Cabecalho({ totalFavoritos }) {
  return (
    <header className="bg-blue-600 text-white p-6 shadow-md">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl font-bold">
          Séries do Mundo
        </h1>

        <p className="mt-2 text-blue-100">
          Descobre séries incríveis de todo o mundo!
        </p>

        <p className="mt-3 font-semibold">
          Favoritos: {totalFavoritos}
        </p>
      </div>
    </header>
  )
}

export default Cabecalho