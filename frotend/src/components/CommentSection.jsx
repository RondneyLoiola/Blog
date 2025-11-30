import { useState, useEffect } from 'react';
import { getComentarios, criarComentario, deletarComentario } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CommentSection = ({ postId }) => {
  const [comentarios, setComentarios] = useState([]);
  const [novoComentario, setNovoComentario] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    carregarComentarios();
  }, [postId]);

  const carregarComentarios = async () => {
    try {
      const response = await getComentarios(postId);
      setComentarios(response.data);
    } catch (error) {
      console.error('Erro ao carregar comentários:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // verifica se o comentário está vazio
    if (!novoComentario.trim()) return; //trim() remove espaços em branco

    setLoading(true);
    try {
      await criarComentario(postId, { conteudo: novoComentario });
      setNovoComentario(''); // limpa o campo
      carregarComentarios(); // atualiza os comentários
    } catch (error) {
      alert('Erro ao adicionar comentário');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deseja deletar este comentário?')) return;

    try {
      await deletarComentario(id);
      carregarComentarios();
    } catch (error) {
      alert('Erro ao deletar comentário');
    }
  };

  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">
        Comentários ({comentarios.length})
      </h3>

      {user && (
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={novoComentario}
            onChange={(e) => setNovoComentario(e.target.value)}
            placeholder="Escreva um comentário..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
            maxLength="500"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {novoComentario.length}/500
            </span>
            <button
              type="submit"
              disabled={loading || !novoComentario.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition disabled:bg-gray-400"
            >
              {loading ? 'Enviando...' : 'Comentar'}
            </button>
          </div>
        </form>
      )}

      {!user && (
        <p className="text-gray-500 mb-6">
          Faça login para comentar
        </p>
      )}

      <div className="space-y-4">
        {comentarios.map((comentario) => (
          <div key={comentario._id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="font-semibold text-gray-800">
                  {comentario.autor?.nome || 'Anônimo'}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  {formatarData(comentario.dataCriacao)}
                </span>
              </div>
              {user && user.id === comentario.autor?._id && (
                <button
                  onClick={() => handleDelete(comentario._id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Deletar
                </button>
              )}
            </div>
            <p className="text-gray-700">{comentario.conteudo}</p>
          </div>
        ))}

        {comentarios.length === 0 && (
          <p className="text-gray-500 text-center py-8">
            Nenhum comentário ainda. Seja o primeiro a comentar!
          </p>
        )}
      </div>
    </div>
  );
};

export default CommentSection;