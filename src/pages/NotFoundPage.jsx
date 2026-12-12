import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <p className="eyebrow">404 ERROR</p>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <p>주소가 잘못되었거나 이동된 페이지입니다.</p>
      <Link to="/" className="primary-button">
        홈으로 돌아가기
      </Link>
    </section>
  )
}

export default NotFoundPage
