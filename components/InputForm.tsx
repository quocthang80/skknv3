import React, { useState } from 'react';
import { SkknFormData } from '../types';
import { User, School, Phone, Mail, FileText, CheckCircle, AlignLeft, Sparkles } from 'lucide-react';
import { generateIdeas } from '../services/geminiService';

interface InputFormProps {
  onSubmit: (data: SkknFormData) => void;
  isLoading: boolean;
}

const WORD_OPTIONS = [1000, 2500, 5000, 10000];

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<SkknFormData>({
    topicName: '',
    targetWords: 2500,
    customOutline: '',
    authorName: '',
    schoolName: '',
    phoneNumber: '',
    email: '',
    subject: '',
    year: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
  });
  const [isIdeaLoading, setIsIdeaLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWordSelect = (count: number) => {
    setFormData(prev => ({ ...prev, targetWords: count }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleGenerateIdeas = async () => {
    if (!formData.topicName) {
        alert("Vui lòng nhập tên đề tài trước khi phát triển ý tưởng!");
        return;
    }
    
    setIsIdeaLoading(true);
    try {
        const ideas = await generateIdeas(formData.topicName, formData.subject);
        setFormData(prev => ({
            ...prev,
            customOutline: prev.customOutline 
                ? prev.customOutline + "\n\n--- Gợi ý từ AI ---\n" + ideas 
                : ideas
        }));
    } catch (error) {
        console.error(error);
        alert("Có lỗi khi tạo ý tưởng. Vui lòng thử lại.");
    } finally {
        setIsIdeaLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      <div className="bg-blue-600 px-8 py-6 text-white">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Thông tin đề tài SKKN
        </h1>
        <p className="text-blue-100 text-sm mt-2">
          Hệ thống AI sẽ hỗ trợ bạn viết sáng kiến kinh nghiệm chuẩn cấu trúc Bộ GD&ĐT
        </p>
      </div>
      
      <div className="bg-blue-50 px-8 py-3 flex items-center justify-between text-sm text-blue-800 border-b border-blue-100">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Hệ thống sẵn sàng
        </span>
        <span className="font-medium bg-white px-3 py-1 rounded-full shadow-sm">
           Phiên bản 3.0 Pro Preview
        </span>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        {/* Section 1: Topic Info */}
        <section className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-800 border-l-4 border-blue-600 pl-3 uppercase tracking-wide">
            Thông tin đề tài
          </h2>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Tên sáng kiến kinh nghiệm <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="topicName"
              required
              placeholder="Ví dụ: Ứng dụng Web trong dạy học môn KHTN 9..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={formData.topicName}
              onChange={handleChange}
            />
          </div>
          
           <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Lĩnh vực / Môn học <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="subject"
              required
              placeholder="Ví dụ: Khoa học tự nhiên, Toán học, Quản lý..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Số từ mục tiêu: <span className="font-bold text-blue-600">{formData.targetWords} từ</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {WORD_OPTIONS.map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => handleWordSelect(count)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    formData.targetWords === count
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {count >= 1000 ? `${count / 1000}K` : count} từ
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
                <label className="block text-sm font-medium text-gray-700">
                  Dàn ý tùy chỉnh (tùy chọn)
                </label>
                <button
                    type="button"
                    onClick={handleGenerateIdeas}
                    disabled={isIdeaLoading || isLoading}
                    className="text-xs flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-100 transition-all shadow-sm hover:shadow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isIdeaLoading ? (
                        <div className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                    )}
                    Phát triển ý tưởng
                </button>
            </div>
            
            <div className="relative">
              <div className="absolute top-3 left-3 text-gray-400">
                <AlignLeft className="w-5 h-5" />
              </div>
              <textarea
                name="customOutline"
                rows={4}
                placeholder="Nhập các ý chính bạn muốn triển khai..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                value={formData.customOutline}
                onChange={handleChange}
              />
            </div>
            <p className="text-xs text-gray-500 italic text-right mt-1">
                Nếu để trống, AI sẽ tự động tạo dàn ý chuẩn
            </p>
          </div>
        </section>

        {/* Section 2: Author Info */}
        <section className="space-y-6 pt-4 border-t border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 border-l-4 border-blue-600 pl-3 uppercase tracking-wide">
            Thông tin tác giả
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Họ và tên <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="authorName"
                  required
                  className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Nguyễn Văn A"
                  value={formData.authorName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Tên trường học / Đơn vị <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <School className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="schoolName"
                  required
                  className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="THCS ..."
                  value={formData.schoolName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Số điện thoại
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang khởi tạo SKKN...
              </>
            ) : (
              <>
                <CheckCircle className="w-6 h-6" />
                Tạo Sáng kiến kinh nghiệm ngay
              </>
            )}
          </button>
          <p className="text-center text-xs text-gray-500 mt-4">
             Bằng việc nhấn tạo, bạn đồng ý với điều khoản sử dụng của hệ thống.
          </p>
        </div>
      </form>
    </div>
  );
};