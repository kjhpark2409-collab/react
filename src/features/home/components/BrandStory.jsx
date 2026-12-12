import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import SectionHeading from '../../../components/common/SectionHeading'

function BrandStory() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="brand-section section" id="brand">
      <SectionHeading eyebrow="BRAND STORY">
        커피 한 잔에 담긴
        <br />
        따뜻한 이야기
      </SectionHeading>
      <div className="brand-grid">
        <motion.div
          className="brand-image"
          initial={reduceMotion ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
            alt="아늑한 카페 내부"
          />
        </motion.div>
        <motion.div
          className="brand-copy"
          initial={reduceMotion ? false : { opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.12, duration: 0.55 }}
        >
          <p className="quote">“좋은 커피는 사람을 연결합니다.”</p>
          <p>
            모먼트 커피는 단순히 커피를 파는 곳이 아니라, 누군가의 하루를
            따뜻하게 만드는 공간을 꿈꿉니다.
          </p>
          <p>
            지역의 작은 매장에서 시작한 브랜드는 이제 전국의 많은 사람들과
            함께하고 있습니다. 우리는 늘 좋은 원두, 정성스러운 서비스,
            편안한 공간을 가장 중요한 가치로 생각합니다.
          </p>
          <Link to="/franchise" className="text-link">
            브랜드 이야기 보기 <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default BrandStory
