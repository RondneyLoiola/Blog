import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
      <div className="flex justify-between items-start mb-3">
        <h2 className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition">
          <Link to={`/post/${post._id}`}>
            {post.titulo}
          </Link>
        </h2>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          {post.categoria}
        </span>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">
        {post.conteudo}
      </p>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>Por: {post.autor?.nome || 'Anônimo'}</span>
        <span>{formatarData(post.dataCriacao)}</span>
      </div>

      <Link
        to={`/post/${post._id}`}
        className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-semibold"
      >
        Ler mais →
      </Link>
    </div>
  );
};

export default PostCard;