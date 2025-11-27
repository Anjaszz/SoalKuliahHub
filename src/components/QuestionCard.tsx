import { Link } from 'react-router-dom';
import type { Post } from '../types/index';
import './QuestionCard.css';

interface QuestionCardProps {
  question: Post;
}

const QuestionCard = ({ question }: QuestionCardProps) => {
  const getTypeIcon = () => {
    switch (question.type) {
      case 'multiple-choice':
        return '📝';
      case 'essay':
        return '✍️';
      case 'document':
        return '📄';
      default:
        return '📚';
    }
  };

  const getTypeLabel = () => {
    switch (question.type) {
      case 'multiple-choice':
        return 'Pilihan Ganda';
      case 'essay':
        return 'Essay';
      case 'document':
        return question.documentType || 'Dokumen';
      default:
        return 'Unknown';
    }
  };

  const getQuestionCount = () => {
    if (question.type === 'multiple-choice') {
      return question.multipleChoiceQuestions?.length || 0;
    } else if (question.type === 'essay') {
      return question.essayQuestions?.length || 0;
    }
    return 0;
  };

  const questionCount = getQuestionCount();

  return (
    <Link to={`/post/${question._id}`} className="question-card-link">
      <div className="question-card retro-card">
        <div className="question-card-header">
          <div className="question-type">
            <span className="type-icon">{getTypeIcon()}</span>
            <span className="type-label">{getTypeLabel()}</span>
          </div>
          {questionCount > 0 && (
            <span className="question-count-badge">
              {questionCount} Soal
            </span>
          )}
        </div>

        <h3 className="question-title">{question.title}</h3>

        {question.description && (
          <p className="question-description">{question.description}</p>
        )}

        <div className="question-meta">
          <span className="meta-item">
            <strong>Mata Kuliah:</strong> {question.subject}
          </span>
          <span className="meta-item">
            <strong>Kategori:</strong> {question.category}
          </span>
        </div>

        {question.tags && question.tags.length > 0 && (
          <div className="question-tags">
            {question.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default QuestionCard;
