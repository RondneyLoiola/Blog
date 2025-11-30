import { useState, useEffect } from 'react';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paginacao, setPaginacao] = useState({
    paginaAtual: 1,
    totalPaginas: 1
  });

  useEffect(() => {
    carregarPosts();
  }, [paginacao.paginaAtual]); // Carrega os posts quando a página atual muda

  const carregarPosts = async () => {
    setLoading(true);
    try {
      const response = await getPosts(paginacao.paginaAtual);
      setPosts(response.data.posts);
      setPaginacao({
        paginaAtual: response.data.paginaAtual,
        totalPaginas: response.data.totalPaginas
      });
    } catch (error) {
      console.error('Erro ao carregar posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const mudarPagina = (novaPagina) => {
    setPaginacao({ ...paginacao, paginaAtual: novaPagina });
    window.scrollTo(0, 0); // Volta para o topo da tela
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Últimos Posts
      </h1>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">
            Nenhum post encontrado. Seja o primeiro a criar um!
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          {/* Paginação */}
          {paginacao.totalPaginas > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <button
                onClick={() => mudarPagina(paginacao.paginaAtual - 1)}
                disabled={paginacao.paginaAtual === 1}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300"
              >
                Anterior
              </button>

              <span className="text-gray-600">
                Página {paginacao.paginaAtual} de {paginacao.totalPaginas}
              </span>

              <button
                onClick={() => mudarPagina(paginacao.paginaAtual + 1)}
                disabled={paginacao.paginaAtual === paginacao.totalPaginas}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300"
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;