import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPost, atualizarPost } from '../services/api';
import PostForm from '../components/PostForm';
import { useAuth } from '../context/AuthContext';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarPost();
  }, [id]);

  const carregarPost = async () => {
    try {
      const response = await getPost(id);
      
      // Verificar se o usuário é o autor
      if (response.data.autor._id !== user?.id) {
        alert('Você não tem permissão para editar este post');
        navigate('/');
        return;
      }

      setPost(response.data);
    } catch (error) {
      alert('Erro ao carregar post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      await atualizarPost(id, formData);
      alert('Post atualizado com sucesso!');
      navigate(`/post/${id}`);
    } catch (error) {
      alert(error.response?.data?.erro || 'Erro ao atualizar post');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Editar Post
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <PostForm 
            onSubmit={handleSubmit} 
            initialData={post}
            isEditing={true}
          />
        </div>
      </div>
    </div>
  );
};

export default EditPost;