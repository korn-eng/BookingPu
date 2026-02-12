import './globals.css';

export const metadata = {
  title: 'พาเพลิงแพเปียก | ล่องแพแม่สรวย',
  description: 'จองล่องแพที่แม่สรวย เชียงราย สัมผัสธรรมชาติอันงดงาม ล่องแพไม้ไผ่กลางสายน้ำเย็นใส บริการครบวงจร อาหาร ที่พัก กิจกรรมผจญภัย',
  keywords: 'ล่องแพ, แม่สรวย, เชียงราย, ท่องเที่ยว, แพเปียก, ล่องแพไม้ไผ่, พาเพลิงแพเปียก',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="font-thai antialiased">
        {children}
      </body>
    </html>
  );
}
