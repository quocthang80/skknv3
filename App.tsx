import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultView } from './components/ResultView';
import { SkknFormData, SkknContent, Step } from './types';
import { generateSkkn } from './services/geminiService';
import { BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.FORM);
  const [content, setContent] = useState<SkknContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: SkknFormData) => {
    setStep(Step.GENERATING);
    setError(null);
    try {
      // Simulate progress or wait for API
      const generatedData = await generateSkkn(data);
      setContent({
        ...generatedData,
        year: data.year // Ensure year matches form if AI hallucinates
      });
      setStep(Step.RESULT);
    } catch (err) {
      console.error(err);
      setError("Có lỗi xảy ra khi tạo nội dung. Vui lòng kiểm tra API Key hoặc thử lại sau.");
      setStep(Step.FORM);
    }
  };

  const handleBack = () => {
    setStep(Step.FORM);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header - Only show if not in print mode */}
      <header className="bg-white shadow-sm border-b border-gray-200 py-4 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                    <BookOpen className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900 leading-tight">SKKN Creator</h1>
                    <p className="text-xs text-gray-500">Trợ lý viết sáng kiến kinh nghiệm 4.0</p>
                </div>
            </div>
            
            <div className="text-sm font-medium text-gray-500 hidden sm:block">
                 Phiên bản thử nghiệm
            </div>
        </div>
      </header>

      <main className="flex-grow py-8 px-4 sm:px-6">
        {error && (
            <div className="max-w-3xl mx-auto mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                </div>
            </div>
        )}

        {step === Step.FORM || step === Step.GENERATING ? (
          <InputForm onSubmit={handleSubmit} isLoading={step === Step.GENERATING} />
        ) : (
          content && <ResultView content={content} onBack={handleBack} />
        )}
      </main>

      {/* Footer - Only show if not in print mode */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
           © {new Date().getFullYear()} SKKN Creator. Powered by Google Gemini.
        </div>
      </footer>
    </div>
  );
};

export default App;
