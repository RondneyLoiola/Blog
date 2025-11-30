import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getMeusPosts, deletarPost } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyPosts = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paginacao, setPaginacao] = useState({
    paginaAtual: 1,
    totalPaginas: 1
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    carregarMeusPosts();
  }, [user, navigate, paginacao.paginaAtual]);

  const carregarMeusPosts = async () => {
    setLoading(true);
    try {
      const response = await getMeusPosts(paginacao.paginaAtual);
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

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este post?')) return;

    try {
      await deletarPost(id);
      alert('Post deletado com sucesso!');
      carregarMeusPosts();
    } catch (error) {
      alert('Erro ao deletar post');
    }
  };

  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const mudarPagina = (novaPagina) => {
    setPaginacao({ ...paginacao, paginaAtual: novaPagina });
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando seus posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Meus Posts</h1>
        <Link
          to="/criar-post"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition font-semibold"
        >
          + Novo Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <p className="text-gray-500 text-xl mb-4">
            Você ainda não tem posts publicados.
          </p>
          <Link
            to="/criar-post"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            Criar Meu Primeiro Post
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Link
                        to={`/post/${post._id}`}
                        className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition"
                      >
                        {post.titulo}
                      </Link>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {post.categoria}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {post.conteudo}
                    </p>

                    <p className="text-sm text-gray-500">
                      Publicado em {formatarData(post.dataCriacao)}
                    </p>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Link
                      to={`/editar-post/${post._id}`}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded transition"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Paginação */}
          {paginacao.totalPaginas > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <button
                onClick={() => mudarPagina(paginacao.paginaAtual - 1)}
                disabled={paginacao.paginaAtual === 1}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 transition"
              >
                Anterior
              </button>

              <span className="text-gray-600">
                Página {paginacao.paginaAtual} de {paginacao.totalPaginas}
              </span>

              <button
                onClick={() => mudarPagina(paginacao.paginaAtual + 1)}
                disabled={paginacao.paginaAtual === paginacao.totalPaginas}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 transition"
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

export default MyPosts;