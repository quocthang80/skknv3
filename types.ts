export interface SkknFormData {
  topicName: string;
  targetWords: number;
  customOutline: string;
  authorName: string;
  schoolName: string;
  phoneNumber: string;
  email: string;
  subject: string; // Môn học/Lĩnh vực
  year: string;
}

export interface SkknContent {
  title: string;
  author: string;
  school: string;
  year: string;
  introduction: {
    reason: string;
    purpose: string;
    subjectScope: string;
    methodology: string; // Phương pháp nghiên cứu
  };
  content: {
    theory: string;
    reality: {
      overview: string;
      advantages: string;
      disadvantages: string;
    };
    solutions: Array<{
      title: string;
      description: string;
    }>;
    effectiveness: string;
  };
  conclusion: {
    summary: string;
    recommendations: string;
  };
}

export enum Step {
  FORM = 'FORM',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
}
