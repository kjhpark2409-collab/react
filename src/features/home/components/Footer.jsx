import Brand from '../../../components/common/Brand'

function Footer() {
  return (
    <footer className="footer">
      <Brand className="footer-brand" label="모먼트 커피 최상단으로 이동" />
      <div className="footer-info">
        <p>대표번호 1588-0000 · 상담시간 평일 09:00 - 18:00</p>
        <p>© 2026 MOMENT COFFEE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}

export default Footer
