import React, { useState } from 'react';
import { SkknContent } from '../types';
import { ArrowLeft, Printer, FileDown } from 'lucide-react';
import { exportToDocx } from '../services/docxService';

interface ResultViewProps {
  content: SkknContent;
  onBack: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ content, onBack }) => {
  const [isExporting, setIsExporting] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportDocx = async () => {
    setIsExporting(true);
    try {
        await exportToDocx(content);
    } catch (error) {
        console.error("Export failed:", error);
        alert("Có lỗi khi xuất file Word. Vui lòng thử lại.");
    } finally {
        setIsExporting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Sticky Action Bar */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200 py-3 px-4 mb-8 flex justify-between items-center no-print rounded-b-xl">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Quay lại chỉnh sửa</span>
        </button>
        
        <div className="flex gap-3">
          <button 
             onClick={handleExportDocx}
             disabled={isExporting}
             className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-800 transition-all font-medium disabled:opacity-70"
          >
            {isExporting ? (
                 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
                 <FileDown className="w-5 h-5" />
            )}
            <span className="hidden sm:inline">Xuất File Word</span>
          </button>
          
          <button 
             onClick={handlePrint}
             className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition-all font-medium"
          >
            <Printer className="w-5 h-5" />
            <span className="hidden sm:inline">In / Lưu PDF</span>
          </button>
        </div>
      </div>

      {/* Document View - Paper Effect */}
      <div className="bg-white shadow-2xl p-12 sm:p-20 min-h-screen text-gray-900 font-serif leading-relaxed text-justify paper-view print:shadow-none print:p-0">
        
        {/* Cover Page Simulation */}
        <div className="text-center mb-24 break-after-page">
            <h3 className="text-lg font-bold uppercase mb-2">SỞ GIÁO DỤC VÀ ĐÀO TẠO ...</h3>
            <h3 className="text-lg font-bold uppercase mb-16">{content.school.toUpperCase()}</h3>

            <h1 className="text-3xl font-bold uppercase mb-8 border-t-2 border-b-2 border-gray-800 py-8 mx-auto w-4/5">
                SÁNG KIẾN KINH NGHIỆM
            </h1>

            <div className="mb-16">
                <h2 className="text-2xl font-bold italic mb-4">ĐỀ TÀI:</h2>
                <h2 className="text-2xl font-bold uppercase text-blue-900">{content.title}</h2>
            </div>

            <div className="text-right inline-block text-left mx-auto mt-12 w-3/5">
                <p className="text-lg mb-2"><strong>Người thực hiện:</strong> {content.author}</p>
                <p className="text-lg mb-2"><strong>Chức vụ:</strong> Giáo viên</p>
                <p className="text-lg mb-2"><strong>Đơn vị công tác:</strong> {content.school}</p>
            </div>

            <div className="mt-32">
                <p className="text-lg font-bold">Năm học: {content.year}</p>
            </div>
        </div>

        {/* Part I: Introduction */}
        <div className="mb-10">
            <h3 className="text-xl font-bold uppercase mb-4 text-blue-900">I. ĐẶT VẤN ĐỀ</h3>
            
            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">1. Lý do chọn đề tài</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.introduction.reason}</p>
            </div>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">2. Mục đích nghiên cứu</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.introduction.purpose}</p>
            </div>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">3. Đối tượng và phạm vi nghiên cứu</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.introduction.subjectScope}</p>
            </div>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">4. Phương pháp nghiên cứu</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.introduction.methodology}</p>
            </div>
        </div>

        {/* Part II: Content */}
        <div className="mb-10">
            <h3 className="text-xl font-bold uppercase mb-4 text-blue-900">II. GIẢI QUYẾT VẤN ĐỀ</h3>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">1. Cơ sở lý luận</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.content.theory}</p>
            </div>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">2. Thực trạng vấn đề</h4>
                <p className="whitespace-pre-wrap mb-2 indent-8 font-semibold italic">Tổng quan:</p>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.content.reality.overview}</p>
                
                <div className="pl-4 border-l-4 border-gray-200 my-4">
                  <p className="font-bold mb-1">Thuận lợi:</p>
                  <p className="whitespace-pre-wrap mb-3">{content.content.reality.advantages}</p>
                  
                  <p className="font-bold mb-1">Khó khăn:</p>
                  <p className="whitespace-pre-wrap">{content.content.reality.disadvantages}</p>
                </div>
            </div>

            <div className="mb-8">
                <h4 className="text-lg font-bold mb-4">3. Các biện pháp đã tiến hành</h4>
                {content.content.solutions.map((solution, index) => (
                    <div key={index} className="mb-6">
                        <h5 className="font-bold text-lg mb-2 text-gray-800">{`3.${index + 1}. ${solution.title}`}</h5>
                        <p className="whitespace-pre-wrap indent-8">{solution.description}</p>
                    </div>
                ))}
            </div>

            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">4. Hiệu quả của sáng kiến</h4>
                <p className="whitespace-pre-wrap indent-8">{content.content.effectiveness}</p>
            </div>
        </div>

        {/* Part III: Conclusion */}
        <div className="mb-10 break-inside-avoid">
            <h3 className="text-xl font-bold uppercase mb-4 text-blue-900">III. KẾT LUẬN VÀ KIẾN NGHỊ</h3>
            
            <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">1. Kết luận</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.conclusion.summary}</p>
            </div>

             <div className="mb-6">
                <h4 className="text-lg font-bold mb-2">2. Kiến nghị</h4>
                <p className="whitespace-pre-wrap mb-4 indent-8">{content.conclusion.recommendations}</p>
            </div>
        </div>
        
        {/* References Placeholder */}
        <div className="border-t border-gray-300 pt-8 mt-12">
             <h3 className="text-xl font-bold uppercase mb-4 text-center">TÀI LIỆU THAM KHẢO</h3>
             <ol className="list-decimal pl-10 space-y-2">
                 <li>Chương trình Giáo dục phổ thông 2018 (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT).</li>
                 <li>Sách giáo khoa, sách giáo viên {content.title.includes('KHTN') ? 'Khoa học tự nhiên' : 'môn học liên quan'}.</li>
                 <li>Các tài liệu chuyên môn, bài viết trên tạp chí Giáo dục.</li>
                 <li>Các trang web hỗ trợ dạy học trực tuyến.</li>
             </ol>
        </div>

        {/* Signatures */}
        <div className="flex justify-between mt-20 break-inside-avoid">
            <div className="text-center">
                <p className="font-bold mb-20">XÁC NHẬN CỦA NHÀ TRƯỜNG</p>
                <p className="italic text-gray-500">(Ký, đóng dấu)</p>
            </div>
             <div className="text-center">
                <p className="italic mb-2">................., ngày ..... tháng ..... năm {content.year.split('-')[1] || '....'}</p>
                <p className="font-bold mb-20">NGƯỜI VIẾT SÁNG KIẾN</p>
                <p className="font-bold">{content.author}</p>
            </div>
        </div>

      </div>
    </div>
  );
};