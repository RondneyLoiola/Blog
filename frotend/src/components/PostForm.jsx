import { useState } from 'react';

const PostForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
  const [formData, setFormData] = useState({
    titulo: initialData.titulo || '',
    conteudo: initialData.conteudo || '',
    categoria: initialData.categoria || 'Geral'
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData, 
      [e.target.name]: e.target.value // e.target.name = 'titulo', e.target.value = 'Ola'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // inicia o loading
    try {
      await onSubmit(formData);// espera os dados do form serem enviados
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor='titulo' className="block text-gray-700 font-semibold mb-2">
          Título
        </label>
        <input
          type="text"
          name="titulo"
          value={formData.titulo}
          onChange={handleChange} // chama quando o valor do input mudar
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Digite o título do post"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          Categoria
        </label>
        <select
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="Geral">Geral</option>
          <option value="Tecnologia">Tecnologia</option>
          <option value="Programação">Programação</option>
          <option value="Design">Design</option>
          <option value="Notícias">Notícias</option>
          <option value="Tutorial">Tutorial</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          Conteúdo
        </label>
        <textarea
          name="conteudo"
          value={formData.conteudo}
          onChange={handleChange}
          required
          rows="10"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Escreva o conteúdo do seu post..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition disabled:bg-gray-400"
      >
        {loading ? 'Salvando...' : isEditing ? 'Atualizar Post' : 'Publicar Post'}
      </button>
    </form>
  );
};

export default PostForm;