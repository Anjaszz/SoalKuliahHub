// Item untuk soal pilihan ganda
export interface MultipleChoiceItem {
  question: string;
  answer: string;
  explanation?: string;
}

// Item untuk soal essay
export interface EssayItem {
  question: string;
  answer: string;
}

// Post utama (blog post berisi kumpulan soal)
export interface Post {
  _id?: string;
  type: 'multiple-choice' | 'essay' | 'document';
  title: string;
  subject: string;
  category: string;
  description?: string;

  // For multiple choice posts (array of questions)
  multipleChoiceQuestions?: MultipleChoiceItem[];

  // For essay posts (array of questions)
  essayQuestions?: EssayItem[];

  // For document posts
  documentType?: 'makalah' | 'laporan' | 'tugas';
  documentUrl?: string;

  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FilterOptions {
  type?: string;
  subject?: string;
  category?: string;
  difficulty?: string;
  search?: string;
}
