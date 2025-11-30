import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, deletarPost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarPost();
  }, [id]); //id que aparece na url

  const carregarPost = async () => {
    try {
      const response = await getPost(id);
      setPost(response.data);
    } catch (error) {
      alert('Erro ao carregar post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Tem certeza que deseja deletar este post?')) return;

    try {
      await deletarPost(id);
      alert('Post deletado com sucesso!');
      navigate('/');
    } catch (error) {
      alert('Erro ao deletar post');
    }
  };

  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">Post não encontrado</p>
      </div>
    );
  }

  const isAutor = user && user.id === post.autor?._id; // Verifica se o usuário logado é o autor

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Voltar para home
        </Link>

        <article className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {post.categoria}
            </span>

            {isAutor && (
              <div className="flex gap-2">
                <Link
                  to={`/editar-post/${post._id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded transition"
                >
                  Editar
                </Link>
                <button
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
                >
                  Deletar
                </button>
              </div>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {post.titulo}
          </h1>

          <div className="flex items-center gap-4 text-gray-600 mb-6 pb-6 border-b">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                {post.autor?.nome?.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold">{post.autor?.nome || 'Anônimo'}</span>
            </div>
            <span>•</span>
            <span>{formatarData(post.dataCriacao)}</span>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
              {post.conteudo}
            </p>
          </div>

          {post.dataAtualizacao !== post.dataCriacao && (
            <p className="text-sm text-gray-500 mt-6 pt-6 border-t">
              Última atualização: {formatarData(post.dataAtualizacao)}
            </p>
          )}
        </article>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <CommentSection postId={post._id} />
        </div>
      </div>
    </div>
  );
};

export default PostDetail;