import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  HeadingLevel,
  PageBreak,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  convertInchesToTwip,
  Header,
  Footer
} from "docx";
import saveAs from "file-saver";
import { SkknContent } from "../types";

function createSectionHeading(text: string) {
  return new Paragraph({
      text: text,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      run: {
          font: "Times New Roman",
          bold: true,
          size: 28, // 14pt
          color: "2E5090"
      },
      spacing: { before: 400, after: 240 }
  });
}

function createSubHeading(text: string) {
  return new Paragraph({
      text: text,
      heading: HeadingLevel.HEADING_2,
      run: {
          font: "Times New Roman",
          bold: true,
          size: 26, // 13pt
      },
      spacing: { before: 240, after: 120 }
  });
}

function createParagraph(text: string, options: { bold?: boolean, italics?: boolean, indent?: boolean } = { indent: true }) {
  return new Paragraph({
      text: text,
      alignment: AlignmentType.JUSTIFIED,
      indent: options.indent ? { firstLine: 567 } : undefined, // approx 1cm
      run: {
          font: "Times New Roman",
          size: 26, // 13pt
          bold: options.bold,
          italics: options.italics
      },
      spacing: { after: 120, line: 360 } // 1.5 lines
  });
}

export const exportToDocx = async (content: SkknContent) => {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Times New Roman",
            size: 26, // 13pt
          },
          paragraph: {
            spacing: {
              line: 360, // 1.5 lines
            },
            alignment: AlignmentType.JUSTIFIED,
          },
        },
      }
    },
    sections: [
      {
        properties: {
           page: {
             margin: {
               top: convertInchesToTwip(1),
               bottom: convertInchesToTwip(1),
               left: convertInchesToTwip(1.18), // 3cm
               right: convertInchesToTwip(0.79), // 2cm
             }
           }
        },
        children: [
          // Cover Page
          new Paragraph({
             text: "SỞ GIÁO DỤC VÀ ĐÀO TẠO ...",
             alignment: AlignmentType.CENTER,
             heading: HeadingLevel.HEADING_3,
             run: { bold: true, size: 26, font: "Times New Roman" }
          }),
          new Paragraph({
             text: content.school.toUpperCase(),
             alignment: AlignmentType.CENTER,
             heading: HeadingLevel.HEADING_3,
             run: { bold: true, size: 26, font: "Times New Roman" },
             spacing: { after: 800 } 
          }),

          new Paragraph({
             text: "SÁNG KIẾN KINH NGHIỆM",
             alignment: AlignmentType.CENTER,
             heading: HeadingLevel.HEADING_1,
             run: { bold: true, size: 40, font: "Times New Roman", color: "000000" },
             spacing: { after: 400, before: 400 }
          }),

          new Paragraph({
             children: [
               new TextRun({ text: "ĐỀ TÀI:", bold: true, italics: true, font: "Times New Roman", size: 28 }),
             ],
             alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
             text: content.title.toUpperCase(),
             alignment: AlignmentType.CENTER,
             heading: HeadingLevel.HEADING_2,
             run: { bold: true, color: "1E3A8A", font: "Times New Roman", size: 32 },
             spacing: { after: 800 }
          }),

          // Author info block
          new Paragraph({
            children: [
              new TextRun({ text: "Người thực hiện: ", bold: true, font: "Times New Roman" }),
              new TextRun({ text: content.author, font: "Times New Roman" })
            ],
            indent: { left: convertInchesToTwip(3) },
            spacing: { before: 200 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Chức vụ: ", bold: true, font: "Times New Roman" }),
              new TextRun({ text: "Giáo viên", font: "Times New Roman" })
            ],
            indent: { left: convertInchesToTwip(3) }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Đơn vị công tác: ", bold: true, font: "Times New Roman" }),
              new TextRun({ text: content.school, font: "Times New Roman" })
            ],
            indent: { left: convertInchesToTwip(3) }
          }),

           new Paragraph({
             text: `Năm học: ${content.year}`,
             alignment: AlignmentType.CENTER,
             run: { bold: true, font: "Times New Roman" },
             spacing: { before: 1200 }
          }),

          new Paragraph({
             children: [new PageBreak()]
          }),

          // Content
          // I. ĐẶT VẤN ĐỀ
          createSectionHeading("I. ĐẶT VẤN ĐỀ"),
          createSubHeading("1. Lý do chọn đề tài"),
          createParagraph(content.introduction.reason),
          
          createSubHeading("2. Mục đích nghiên cứu"),
          createParagraph(content.introduction.purpose),

          createSubHeading("3. Đối tượng và phạm vi nghiên cứu"),
          createParagraph(content.introduction.subjectScope),

          createSubHeading("4. Phương pháp nghiên cứu"),
          createParagraph(content.introduction.methodology),

          // II. GIẢI QUYẾT VẤN ĐỀ
          createSectionHeading("II. GIẢI QUYẾT VẤN ĐỀ"),
          
          createSubHeading("1. Cơ sở lý luận"),
          createParagraph(content.content.theory),

          createSubHeading("2. Thực trạng vấn đề"),
          createParagraph("Tổng quan:", { bold: true, italics: true }),
          createParagraph(content.content.reality.overview),
          createParagraph("Thuận lợi:", { bold: true }),
          createParagraph(content.content.reality.advantages),
          createParagraph("Khó khăn:", { bold: true }),
          createParagraph(content.content.reality.disadvantages),

          createSubHeading("3. Các biện pháp đã tiến hành"),
          ...content.content.solutions.flatMap((sol, idx) => [
             new Paragraph({
                text: `3.${idx + 1}. ${sol.title}`,
                heading: HeadingLevel.HEADING_3,
                run: { bold: true, font: "Times New Roman", size: 26 },
                spacing: { before: 240, after: 120 }
             }),
             createParagraph(sol.description)
          ]),

          createSubHeading("4. Hiệu quả của sáng kiến"),
          createParagraph(content.content.effectiveness),

          // III. KẾT LUẬN
          createSectionHeading("III. KẾT LUẬN VÀ KIẾN NGHỊ"),
          
          createSubHeading("1. Kết luận"),
          createParagraph(content.conclusion.summary),

          createSubHeading("2. Kiến nghị"),
          createParagraph(content.conclusion.recommendations),

           // References
           createSectionHeading("IV. TÀI LIỆU THAM KHẢO"),
           new Paragraph({ text: "1. Chương trình Giáo dục phổ thông 2018 (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT).", run: { font: "Times New Roman", size: 26 } }),
           new Paragraph({ text: `2. Sách giáo khoa, sách giáo viên ${content.title.includes('KHTN') ? 'Khoa học tự nhiên' : 'môn học liên quan'}.`, run: { font: "Times New Roman", size: 26 } }),
           new Paragraph({ text: "3. Các tài liệu chuyên môn, bài viết trên tạp chí Giáo dục.", run: { font: "Times New Roman", size: 26 } }),


          // Signatures
          new Paragraph({ spacing: { before: 400 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.NONE },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE },
                insideVertical: { style: BorderStyle.NONE },
                insideHorizontal: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                        new Paragraph({ text: "XÁC NHẬN CỦA NHÀ TRƯỜNG", alignment: AlignmentType.CENTER, run: { bold: true, font: "Times New Roman", size: 26 } }),
                        new Paragraph({ text: "(Ký, đóng dấu)", alignment: AlignmentType.CENTER, run: { italics: true, font: "Times New Roman", size: 26 } }),
                    ],
                  }),
                   new TableCell({
                    children: [
                        new Paragraph({ text: `................., ngày ..... tháng ..... năm ${content.year.split('-')[1] || '....'}`, alignment: AlignmentType.CENTER, run: { italics: true, font: "Times New Roman", size: 26 } }),
                        new Paragraph({ text: "NGƯỜI VIẾT SÁNG KIẾN", alignment: AlignmentType.CENTER, run: { bold: true, font: "Times New Roman", size: 26 }, spacing: { before: 100 } }),
                         new Paragraph({ text: content.author, alignment: AlignmentType.CENTER, run: { bold: true, font: "Times New Roman", size: 26 }, spacing: { before: 800 } }),
                    ],
                  }),
                ]
              })
            ]
          })
        ]
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `SKKN_${content.author.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.docx`;
  saveAs(blob, fileName);
};
