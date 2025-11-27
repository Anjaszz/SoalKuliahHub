import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { questionService } from '../services/api';
import type { Post } from '../types/index';
import './QuestionDetail.css';

const QuestionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchPost(id);
    }
  }, [id]);

  const fetchPost = async (postId: string) => {
    try {
      setLoading(true);
      const data = await questionService.getQuestionById(postId);
      setPost(data);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="question-detail">
        <div className="container">
          <div className="loading">Memuat...</div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="question-detail">
        <div className="container">
          <div className="no-data retro-card">
            <p>Post tidak ditemukan</p>
            <button className="retro-button-primary" onClick={() => navigate('/')}>
              Kembali ke Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="question-detail">
      <div className="container">
        <button className="back-button retro-button" onClick={() => navigate('/')}>
          ← Kembali
        </button>

        <div className="detail-card retro-card">
          <div className="detail-header">
            <h1>{post.title}</h1>
            <div className="detail-meta">
              <span className="meta-badge">{post.subject}</span>
              <span className="meta-badge">{post.category}</span>
            </div>
            {post.description && (
              <p className="post-description">{post.description}</p>
            )}
          </div>

          {/* Multiple Choice Questions */}
          {post.type === 'multiple-choice' && post.multipleChoiceQuestions && (
            <div className="questions-section">
              <h2>Soal Pilihan Ganda</h2>
              {post.multipleChoiceQuestions.map((item, index) => (
                <div key={index} className="question-item">
                  <div className="question-number">{index + 1}</div>
                  <div className="question-content">
                    <p className="question-text">{item.question}</p>
                    <div className="answer-section">
                      <strong>Jawaban:</strong>
                      <p className="answer-text">{item.answer}</p>
                      {item.explanation && (
                        <div className="explanation-box">
                          <strong>Penjelasan:</strong>
                          <p>{item.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Essay Questions */}
          {post.type === 'essay' && post.essayQuestions && (
            <div className="questions-section">
              <h2>Soal Essay</h2>
              {post.essayQuestions.map((item, index) => (
                <div key={index} className="question-item">
                  <div className="question-number">{index + 1}</div>
                  <div className="question-content">
                    <p className="question-text">{item.question}</p>
                    <div className="answer-section">
                      <strong>Jawaban:</strong>
                      <p className="essay-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Document Link */}
          {post.type === 'document' && (
            <div className="document-section">
              <h2>
                {post.documentType === 'makalah'
                  ? 'Makalah'
                  : post.documentType === 'laporan'
                  ? 'Laporan'
                  : 'Dokumen'}
              </h2>
              {post.documentUrl && (
                <div className="document-link-section">
                  <p className="document-info">
                    Klik link di bawah untuk membuka dokumen:
                  </p>
                  <a
                    href={post.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="document-link retro-button-primary"
                  >
                    📄 Buka Dokumen
                  </a>
                  <p className="document-url">{post.documentUrl}</p>
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="tags-section">
              <h4>Tags:</h4>
              <div className="tags-list">
                {post.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionDetail;
