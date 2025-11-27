import { useState, useEffect } from 'react';
import { questionService } from '../services/api';
import type { Post, FilterOptions } from '../types/index';
import QuestionCard from '../components/QuestionCard';
import './Home.css';

const Home = () => {
  const [questions, setQuestions] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const data = await questionService.getQuestions(filters);
      setQuestions(data);
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, search: searchTerm });
  };

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    if (value === '') {
      const newFilters = { ...filters };
      delete newFilters[key];
      setFilters(newFilters);
    } else {
      setFilters({ ...filters, [key]: value });
    }
  };

  return (
    <div className="home">
      <div className="container">
        <div className="hero">
          <h1>Soal Kuliah Hub</h1>
          <p className="hero-subtitle">
            Platform berbagi soal, jawaban, dan materi kuliah
          </p>
        </div>

        <div className="search-section retro-card">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Cari soal atau materi..."
              className="retro-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="retro-button-primary">
              Cari
            </button>
          </form>
        </div>

        <div className="filters-section retro-card">
          <h3>Filter</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Tipe</label>
              <select
                className="retro-input"
                value={filters.type || ''}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="">Semua Tipe</option>
                <option value="multiple-choice">Pilihan Ganda</option>
                <option value="essay">Essay</option>
                <option value="document">Dokumen</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Mata Kuliah</label>
              <input
                type="text"
                className="retro-input"
                placeholder="e.g. Basis Data"
                value={filters.subject || ''}
                onChange={(e) => handleFilterChange('subject', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label>Kategori</label>
              <input
                type="text"
                className="retro-input"
                placeholder="e.g. UTS, UAS"
                value={filters.category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="questions-section">
          <h2>Daftar Soal & Materi</h2>

          {loading ? (
            <div className="loading">
              <p>Memuat...</p>
            </div>
          ) : questions.length === 0 ? (
            <div className="no-data retro-card">
              <p>Belum ada soal atau materi tersedia.</p>
            </div>
          ) : (
            <div className="questions-grid">
              {questions.map((question) => (
                <QuestionCard key={question._id} question={question} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
