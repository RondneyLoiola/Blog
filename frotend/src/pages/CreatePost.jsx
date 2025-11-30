import { useNavigate } from 'react-router-dom';
import { criarPost } from '../services/api';
import PostForm from '../components/PostForm';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

const CreatePost = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleSubmit = async (formData) => {
    try {
      await criarPost(formData);
      alert('Post criado com sucesso!');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.erro || 'Erro ao criar post');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Criar Novo Post
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <PostForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default CreatePost;