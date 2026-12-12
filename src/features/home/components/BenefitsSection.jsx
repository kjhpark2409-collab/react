import SectionHeading from '../../../components/common/SectionHeading'
import { benefits } from '../data/homeData'
import Benefit from './Benefit'

function BenefitsSection() {
  return (
    <section className="benefits-section section" id="benefits">
      <div className="section-heading">
        <SectionHeading eyebrow="FRANCHISE">
          처음이어도
          <br />
          안심할 수 있습니다
        </SectionHeading>
        <p>
          창업 전부터 매장 운영 후까지,
          <br />
          모먼트 커피가 함께 성장합니다.
        </p>
      </div>
      <div className="benefits-list">
        {benefits.map((benefit) => (
          <Benefit benefit={benefit} key={benefit.number} />
        ))}
      </div>
    </section>
  )
}

export default BenefitsSection
