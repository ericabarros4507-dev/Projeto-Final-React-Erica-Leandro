
import { useState, useEffect } from 'react'
import Cabecalho from './components/Cabecalho'
import Cartao from './components/cartao'

function App() {


  const [series, setSeries] = useState([])
  const [favoritos, setFavoritos] = useState([])
  const [pesquisa, setPesquisa] = useState('')
  const [soFavoritos, setSoFavoritos] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  // Função pa buska Series
  async function buscarSeries(termo) {
    setCarregando(true)
    setErro('')

    try {
      const resposta = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(termo)}`
      )

      if (!resposta.ok) {
        throw new Error('Erro ao comunicar com a API')
      }

      const dados = await resposta.json()

      setSeries(dados.map(item => item.show))

    } catch (erro) {
      setErro('Não foi possível carregar as séries.')
      setSeries([])
      console.error(erro)

    } finally {
      setCarregando(false)
    }
  }


  useEffect(() => {
    buscarSeries('star')
  }, [])

  // Função pa Pesquisa
  function handleSearch(evento) {
    evento.preventDefault()
    setSoFavoritos(false)
    buscarSeries(pesquisa)
  }

  // Verifica si um Série é favoritu
  function ehFavorito(id) {
    return favoritos.some(
      serie => serie.id === id
    )
  }

  // Adiciona o removi favoritu
  function alternarFavorito(serie) {
    setFavoritos(favoritosAtuais => {
      const jaExiste = favoritosAtuais.some(
        item => item.id === serie.id
      )

      if (jaExiste) {
        return favoritosAtuais.filter(
          item => item.id !== serie.id
        )
      }

      return [...favoritosAtuais, serie]
    })
  }

  // Apresentacao de Lista
  const seriesVisiveis = soFavoritos
    ? favoritos
    : series

  return (
    <div className="min-h-screen flex flex-col">

      {/* Cabeçalho */}
      <Cabecalho
        totalFavoritos={favoritos.length}
      />

      <main className="max-w-6xl w-full mx-auto p-6 flex-1">

        {/* Pesquisa */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >

          <label htmlFor="pesquisa" className="sr-only">
            Pesquisar séries
          </label>

          <input
            id="pesquisa"
            type="search"
            value={pesquisa}
            onChange={(evento) => setPesquisa(evento.target.value)}
            placeholder="Ex.: star, friends, breaking bad..."
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Procurar
          </button>

        </form>

        {/* Botão favoritu */}
        <button
          type="button"
          onClick={() => setSoFavoritos(!soFavoritos)}
          className="bg-gray-800 text-white px-5 py-2 rounded-lg mb-6 hover:bg-gray-700"
        >
          {soFavoritos
            ? 'Mostrar todas'
            : 'Só favoritos'}
        </button>

        {/* Mensagem de carregamento */}
        {carregando && (
          <p role="status" className="text-center text-lg p-6">
            A carregar...
          </p>
        )}

        {/* Mensagem de erro */}
        {erro && (
          <p role="alert" className="text-center text-red-600 p-6">
            {erro}
          </p>
        )}

        {/* Mensagem sem resultados */}
        {!carregando && !erro && seriesVisiveis.length === 0 && (
          <p className="text-center text-gray-600 p-6">
            {soFavoritos
              ? 'Ainda não tens séries favoritas.'
              : 'Nenhuma série encontrada.'}
          </p>
        )}

        {/* Lista de cartões */}
        {!carregando && !erro && seriesVisiveis.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {seriesVisiveis.map((serie) => (
              <Cartao
                key={serie.id}
                serie={serie}
                favorito={ehFavorito(serie.id)}
                onFavorito={alternarFavorito}
              />
            ))}

          </div>
        )}

      </main>

      {/* Rodapé */}
      <footer className="bg-gray-800 text-white text-center p-5">
        <p>
          © 2026 Séries do Mundo | Projeto Final React
        </p>
      </footer>

    </div>
  )
}

export default App
