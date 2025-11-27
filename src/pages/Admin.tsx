import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { questionService } from '../services/api';
import type { Post, MultipleChoiceItem, EssayItem } from '../types/index';
import LoginModal from '../components/LoginModal';
import './Admin.css';

const ADMIN_PASSWORD = 'admin123'; // Ganti dengan password yang Anda inginkan

const Admin = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true);

  const [view, setView] = useState<'list' | 'create' | 'edit'>('list');
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<Post>>({
    type: 'multiple-choice',
    title: '',
    subject: '',
    category: '',
    description: '',
    tags: [],
    multipleChoiceQuestions: [],
    essayQuestions: [],
    documentType: 'makalah',
    documentUrl: '',
  });

  const [tagInput, setTagInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Temporary inputs for adding questions
  const [mcQuestion, setMcQuestion] = useState('');
  const [mcAnswer, setMcAnswer] = useState('');
  const [mcExplanation, setMcExplanation] = useState('');

  const [essayQuestion, setEssayQuestion] = useState('');
  const [essayAnswer, setEssayAnswer] = useState('');

  useEffect(() => {
    // Check if already logged in
    const loggedIn = sessionStorage.getItem('adminAuthenticated');
    if (loggedIn === 'true') {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      fetchPosts();
    }
  }, []);

  const handleLogin = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      sessionStorage.setItem('adminAuthenticated', 'true');
      fetchPosts();
    } else {
      alert('Password salah!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLoginModal(true);
    sessionStorage.removeItem('adminAuthenticated');
    navigate('/');
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await questionService.getQuestions();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Yakin ingin menghapus post ini?')) {
      try {
        await questionService.deleteQuestion(id);
        alert('Post berhasil dihapus!');
        fetchPosts();
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Gagal menghapus post');
      }
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormData(post);
    setView('edit');
  };

  const resetForm = () => {
    setFormData({
      type: 'multiple-choice',
      title: '',
      subject: '',
      category: '',
      description: '',
      tags: [],
      multipleChoiceQuestions: [],
      essayQuestions: [],
      documentType: 'makalah',
      documentUrl: '',
    });
    setEditingPost(null);
    setMcQuestion('');
    setMcAnswer('');
    setMcExplanation('');
    setEssayQuestion('');
    setEssayAnswer('');
    setTagInput('');
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Multiple Choice Functions
  const addMultipleChoiceQuestion = () => {
    if (mcQuestion.trim() && mcAnswer.trim()) {
      const newQuestion: MultipleChoiceItem = {
        question: mcQuestion,
        answer: mcAnswer,
        explanation: mcExplanation || undefined,
      };
      setFormData({
        ...formData,
        multipleChoiceQuestions: [
          ...(formData.multipleChoiceQuestions || []),
          newQuestion,
        ],
      });
      setMcQuestion('');
      setMcAnswer('');
      setMcExplanation('');
    }
  };

  const removeMultipleChoiceQuestion = (index: number) => {
    const updated = [...(formData.multipleChoiceQuestions || [])];
    updated.splice(index, 1);
    setFormData({ ...formData, multipleChoiceQuestions: updated });
  };

  // Essay Functions
  const addEssayQuestion = () => {
    if (essayQuestion.trim() && essayAnswer.trim()) {
      const newQuestion: EssayItem = {
        question: essayQuestion,
        answer: essayAnswer,
      };
      setFormData({
        ...formData,
        essayQuestions: [...(formData.essayQuestions || []), newQuestion],
      });
      setEssayQuestion('');
      setEssayAnswer('');
    }
  };

  const removeEssayQuestion = (index: number) => {
    const updated = [...(formData.essayQuestions || [])];
    updated.splice(index, 1);
    setFormData({ ...formData, essayQuestions: updated });
  };

  // Tag Functions
  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...(formData.tags || []), tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags?.filter((tag) => tag !== tagToRemove),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (formData.type === 'multiple-choice' && (!formData.multipleChoiceQuestions || formData.multipleChoiceQuestions.length === 0)) {
      alert('Tambahkan minimal 1 soal pilihan ganda!');
      return;
    }
    if (formData.type === 'essay' && (!formData.essayQuestions || formData.essayQuestions.length === 0)) {
      alert('Tambahkan minimal 1 soal essay!');
      return;
    }
    if (formData.type === 'document' && !formData.documentUrl?.trim()) {
      alert('URL dokumen tidak boleh kosong!');
      return;
    }

    setSubmitting(true);

    try {
      if (view === 'edit' && editingPost?._id) {
        await questionService.updateQuestion(editingPost._id, formData as Post);
        alert('Post berhasil diupdate!');
      } else {
        await questionService.createQuestion(formData as Post);
        alert('Post berhasil ditambahkan!');
      }
      resetForm();
      setView('list');
      fetchPosts();
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Gagal menyimpan post. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (showLoginModal) {
    return <LoginModal onLogin={handleLogin} />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div className="admin-header-content">
            <div>
              <h1>Admin Panel</h1>
              <p>Kelola semua post soal dan materi</p>
            </div>
            <button className="retro-button logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {view === 'list' && (
          <div className="posts-list-view">
            <div className="list-header">
              <h2>Semua Post ({posts.length})</h2>
              <button
                className="retro-button-primary"
                onClick={() => {
                  resetForm();
                  setView('create');
                }}
              >
                + Tambah Post Baru
              </button>
            </div>

            {loading ? (
              <div className="loading">Memuat...</div>
            ) : posts.length === 0 ? (
              <div className="no-data retro-card">
                <p>Belum ada post. Mulai dengan menambah post baru!</p>
              </div>
            ) : (
              <div className="posts-table">
                {posts.map((post) => (
                  <div key={post._id} className="post-item retro-card">
                    <div className="post-item-content">
                      <div className="post-item-header">
                        <h3>{post.title}</h3>
                        <div className="post-badges">
                          <span className="badge-type">{post.type}</span>
                          {post.type !== 'document' && (
                            <span className="badge-count">
                              {post.type === 'multiple-choice'
                                ? `${post.multipleChoiceQuestions?.length || 0} soal`
                                : `${post.essayQuestions?.length || 0} soal`}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="post-item-meta">
                        <span>{post.subject}</span>
                        <span>•</span>
                        <span>{post.category}</span>
                      </div>
                    </div>
                    <div className="post-item-actions">
                      <button
                        className="retro-button edit-btn"
                        onClick={() => handleEdit(post)}
                      >
                        Edit
                      </button>
                      <button
                        className="retro-button delete-btn"
                        onClick={() => handleDelete(post._id!)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(view === 'create' || view === 'edit') && (
          <div className="form-view">
            <div className="form-header">
              <h2>{view === 'edit' ? 'Edit Post' : 'Tambah Post Baru'}</h2>
              <button
                className="retro-button"
                onClick={() => {
                  resetForm();
                  setView('list');
                }}
              >
                ← Kembali ke List
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-form retro-card">
              {/* Basic Info */}
              <div className="form-group">
                <label>Tipe Konten</label>
                <select
                  name="type"
                  className="retro-input"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="multiple-choice">Pilihan Ganda</option>
                  <option value="essay">Essay</option>
                  <option value="document">Dokumen</option>
                </select>
              </div>

              <div className="form-group">
                <label>Judul Post</label>
                <input
                  type="text"
                  name="title"
                  className="retro-input"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Soal Digital Citizen Pertemuan 10"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Mata Kuliah</label>
                  <input
                    type="text"
                    name="subject"
                    className="retro-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Digital Citizen"
                  />
                </div>

                <div className="form-group">
                  <label>Kategori</label>
                  <input
                    type="text"
                    name="category"
                    className="retro-input"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. UTS, UAS, Pertemuan 10"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Deskripsi (Opsional)</label>
                <textarea
                  name="description"
                  className="retro-input"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Deskripsi singkat tentang post ini..."
                />
              </div>

              {/* Multiple Choice Section */}
              {formData.type === 'multiple-choice' && (
                <div className="questions-input-section">
                  <h3>Soal Pilihan Ganda</h3>

                  {formData.multipleChoiceQuestions && formData.multipleChoiceQuestions.length > 0 && (
                    <div className="added-questions-list">
                      {formData.multipleChoiceQuestions.map((q, index) => (
                        <div key={index} className="added-question-item">
                          <div className="question-preview">
                            <strong>{index + 1}. {q.question}</strong>
                            <p><span className="answer-label">Jawaban:</span> {q.answer}</p>
                            {q.explanation && <p><span className="explanation-label">Penjelasan:</span> {q.explanation}</p>}
                          </div>
                          <button
                            type="button"
                            className="remove-btn"
                            onClick={() => removeMultipleChoiceQuestion(index)}
                          >
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="add-question-form">
                    <h4>Tambah Soal Baru</h4>
                    <div className="form-group">
                      <label>Pertanyaan</label>
                      <textarea
                        className="retro-input"
                        value={mcQuestion}
                        onChange={(e) => setMcQuestion(e.target.value)}
                        rows={3}
                        placeholder="Tuliskan pertanyaan..."
                      />
                    </div>

                    <div className="form-group">
                      <label>Jawaban</label>
                      <textarea
                        className="retro-input"
                        value={mcAnswer}
                        onChange={(e) => setMcAnswer(e.target.value)}
                        rows={2}
                        placeholder="Tuliskan jawaban..."
                      />
                    </div>

                    <div className="form-group">
                      <label>Penjelasan (Opsional)</label>
                      <textarea
                        className="retro-input"
                        value={mcExplanation}
                        onChange={(e) => setMcExplanation(e.target.value)}
                        rows={2}
                        placeholder="Penjelasan jawaban..."
                      />
                    </div>

                    <button
                      type="button"
                      className="retro-button add-question-btn"
                      onClick={addMultipleChoiceQuestion}
                    >
                      + Tambah Soal
                    </button>
                  </div>
                </div>
              )}

              {/* Essay Section */}
              {formData.type === 'essay' && (
                <div className="questions-input-section">
                  <h3>Soal Essay</h3>

                  {formData.essayQuestions && formData.essayQuestions.length > 0 && (
                    <div className="added-questions-list">
                      {formData.essayQuestions.map((q, index) => (
                        <div key={index} className="added-question-item">
                          <div className="question-preview">
                            <strong>{index + 1}. {q.question}</strong>
                            <p><span className="answer-label">Jawaban:</span> {q.answer}</p>
                          </div>
                          <button
                            type="button"
                            className="remove-btn"
                            onClick={() => removeEssayQuestion(index)}
                          >
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="add-question-form">
                    <h4>Tambah Soal Baru</h4>
                    <div className="form-group">
                      <label>Pertanyaan</label>
                      <textarea
                        className="retro-input"
                        value={essayQuestion}
                        onChange={(e) => setEssayQuestion(e.target.value)}
                        rows={3}
                        placeholder="Tuliskan pertanyaan essay..."
                      />
                    </div>

                    <div className="form-group">
                      <label>Jawaban</label>
                      <textarea
                        className="retro-input"
                        value={essayAnswer}
                        onChange={(e) => setEssayAnswer(e.target.value)}
                        rows={6}
                        placeholder="Tuliskan jawaban essay..."
                      />
                    </div>

                    <button
                      type="button"
                      className="retro-button add-question-btn"
                      onClick={addEssayQuestion}
                    >
                      + Tambah Soal
                    </button>
                  </div>
                </div>
              )}

              {/* Document Section */}
              {formData.type === 'document' && (
                <>
                  <div className="form-group">
                    <label>Tipe Dokumen</label>
                    <select
                      name="documentType"
                      className="retro-input"
                      value={formData.documentType}
                      onChange={handleInputChange}
                    >
                      <option value="makalah">Makalah</option>
                      <option value="laporan">Laporan</option>
                      <option value="tugas">Tugas</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>URL Dokumen</label>
                    <input
                      type="url"
                      name="documentUrl"
                      className="retro-input"
                      value={formData.documentUrl}
                      onChange={handleInputChange}
                      required
                      placeholder="https://drive.google.com/... atau link dokumen lainnya"
                    />
                    <p className="input-hint">
                      Masukkan link Google Drive, Dropbox, atau platform lain yang bisa diakses
                    </p>
                  </div>
                </>
              )}

              {/* Tags */}
              <div className="form-group">
                <label>Tags</label>
                <div className="tag-input-section">
                  <div className="tag-input-wrapper">
                    <input
                      type="text"
                      className="retro-input"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                      placeholder="Tambah tag..."
                    />
                    <button
                      type="button"
                      className="retro-button"
                      onClick={addTag}
                    >
                      Tambah
                    </button>
                  </div>
                  {formData.tags && formData.tags.length > 0 && (
                    <div className="tags-display">
                      {formData.tags.map((tag, index) => (
                        <span key={index} className="tag-item">
                          {tag}
                          <button
                            type="button"
                            className="tag-remove"
                            onClick={() => removeTag(tag)}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Actions */}
              <div className="form-actions">
                <button
                  type="button"
                  className="retro-button"
                  onClick={() => {
                    resetForm();
                    setView('list');
                  }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="retro-button-primary"
                  disabled={submitting}
                >
                  {submitting ? 'Menyimpan...' : view === 'edit' ? 'Update Post' : 'Simpan Post'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
