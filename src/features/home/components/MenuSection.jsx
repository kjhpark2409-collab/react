import SectionHeading from '../../../components/common/SectionHeading'
import { menuItems } from '../data/homeData'
import MenuCard from './MenuCard'

function MenuSection() {
  return (
    <section className="menu-section section" id="menu">
      <SectionHeading eyebrow="SIGNATURE MENU" centered>
        사람들이 다시 찾는 맛
      </SectionHeading>
      <p className="menu-section-description">
        매일의 일상을 특별하게 만드는 모먼트 커피의 대표 메뉴입니다.
      </p>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard item={item} key={item.name} />
        ))}
      </div>
    </section>
  )
}

export default MenuSection
