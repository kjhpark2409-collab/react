function SectionHeading({ eyebrow, children, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  )
}

export default SectionHeading
