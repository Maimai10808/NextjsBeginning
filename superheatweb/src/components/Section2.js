import Image from 'next/image'

export default function Section1() {
  return (
    <section className='Section2-section'>
      <div className='Section2-section-title'>
        <h1 className='Section2-section-main-title'>Superheat H1: Uniquely designed for your life.</h1>
        <h2 className='Section2-section-sub-title'>High-efficiency hardware that converts computing heat into usable hot water. High-efficiency hardware that converts computing heat into usable hot water. High-efficiency hardware that converts computing heat into usable hot water.</h2>
        <p  className='Section2-section-color'></p>
      </div>

      <div className="h1-image-wrap">
          <img
            src="section2.png"     // ⭐ 图片放在 public/superheat-h1.png
            alt="section2-product"
            className="section2-product-image"
          />
        </div>

  </section>
  );
}
