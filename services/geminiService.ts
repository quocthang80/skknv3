import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SkknFormData, SkknContent } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const skknSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Tên đầy đủ của sáng kiến kinh nghiệm, viết hoa" },
    author: { type: Type.STRING, description: "Tên tác giả" },
    school: { type: Type.STRING, description: "Đơn vị công tác" },
    year: { type: Type.STRING, description: "Năm học hiện tại (ví dụ 2024-2025)" },
    introduction: {
      type: Type.OBJECT,
      properties: {
        reason: { type: Type.STRING, description: "Lý do chọn đề tài (khoảng 300 từ)" },
        purpose: { type: Type.STRING, description: "Mục đích nghiên cứu" },
        subjectScope: { type: Type.STRING, description: "Đối tượng và phạm vi nghiên cứu" },
        methodology: { type: Type.STRING, description: "Phương pháp nghiên cứu" },
      },
      required: ["reason", "purpose", "subjectScope", "methodology"],
    },
    content: {
      type: Type.OBJECT,
      properties: {
        theory: { type: Type.STRING, description: "Cơ sở lý luận (khoảng 400 từ)" },
        reality: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING, description: "Mô tả thực trạng chung" },
            advantages: { type: Type.STRING, description: "Thuận lợi (liệt kê)" },
            disadvantages: { type: Type.STRING, description: "Khó khăn, hạn chế (liệt kê)" },
          },
          required: ["overview", "advantages", "disadvantages"],
        },
        solutions: {
          type: Type.ARRAY,
          description: "Các giải pháp đã thực hiện (Phần quan trọng nhất, chi tiết)",
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Tên biện pháp/giải pháp" },
              description: { type: Type.STRING, description: "Nội dung chi tiết cách thực hiện giải pháp (khoảng 200-300 từ mỗi giải pháp)" },
            },
            required: ["title", "description"],
          },
        },
        effectiveness: { type: Type.STRING, description: "Hiệu quả của sáng kiến (số liệu so sánh, kết quả đạt được)" },
      },
      required: ["theory", "reality", "solutions", "effectiveness"],
    },
    conclusion: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING, description: "Kết luận chung" },
        recommendations: { type: Type.STRING, description: "Kiến nghị và đề xuất" },
      },
      required: ["summary", "recommendations"],
    },
  },
  required: ["title", "author", "school", "introduction", "content", "conclusion"],
};

export const generateIdeas = async (topic: string, subject: string): Promise<string> => {
  if (!apiKey) {
    throw new Error("Vui lòng cấu hình API_KEY");
  }

  const prompt = `
    Đóng vai trò là một chuyên gia giáo dục giàu kinh nghiệm viết Sáng kiến kinh nghiệm (SKKN).
    Hãy đề xuất 5-7 ý tưởng cốt lõi hoặc biện pháp cụ thể để triển khai cho đề tài: "${topic}"
    ${subject ? `Thuộc lĩnh vực/môn học: "${subject}"` : ""}
    
    Yêu cầu:
    - Các ý tưởng phải có tính mới, sáng tạo và thực tiễn.
    - Tập trung vào giải pháp giải quyết vấn đề.
    - Trình bày dưới dạng các gạch đầu dòng ngắn gọn.
    - Không viết lời dẫn hay kết luận.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        temperature: 0.8,
      }
    });

    return response.text || "";

  } catch (error) {
    console.error("Lỗi khi tạo ý tưởng:", error);
    throw error;
  }
};

export const generateSkkn = async (data: SkknFormData): Promise<SkknContent> => {
  if (!apiKey) {
    throw new Error("Vui lòng cấu hình API_KEY");
  }

  const prompt = `
    Đóng vai trò là một chuyên gia giáo dục và giáo viên giỏi tại Việt Nam. 
    Hãy viết nội dung cho một Sáng kiến kinh nghiệm (SKKN) dựa trên thông tin sau:
    
    - Tên đề tài: ${data.topicName}
    - Tác giả: ${data.authorName}
    - Đơn vị: ${data.schoolName}
    - Môn học/Lĩnh vực: ${data.subject}
    - Độ dài mục tiêu: Khoảng ${data.targetWords} từ (tuy nhiên hãy tối ưu hóa nội dung cô đọng và chất lượng).
    - Yêu cầu dàn ý riêng: ${data.customOutline || "Không có, hãy tự xây dựng dàn ý chuẩn SKKN."}

    Yêu cầu văn phong: Trang trọng, sư phạm, logic, thuyết phục. Sử dụng thuật ngữ giáo dục chính xác.
    Hãy tập trung vào tính mới, tính thực tiễn và hiệu quả áp dụng.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: skknSchema,
        temperature: 0.7, // Creativity balance
      }
    });

    const text = response.text;
    if (!text) throw new Error("Không nhận được phản hồi từ AI.");

    return JSON.parse(text) as SkknContent;

  } catch (error) {
    console.error("Lỗi khi tạo SKKN:", error);
    throw error;
  }
};