import Image from 'next/image'
export default function Section3() {
  return (
    <section id="who" className="who-section">
      {/* 上面标题区 */}
      <div className="who-header">
        <h2 className="who-title">Who is for?</h2>
        <p className="who-subtitle">
          A smarter way to heat — for every home,<br />
          and business.
        </p>
      </div>

      {/* 下面两张卡片 */}
      <div className="who-grid">
        {/* 左边：Home Users */}
        <article className="who-card">
          <div className="who-card-image-wrap">
            <img
              src="/who-home-users.jpg"      // 放在 public/ 里
              alt="Home users"
              className="who-card-image"
            />
          </div>
          <div className="who-card-body">
            <h3 className="who-card-title">Home Users</h3>
            <p className="who-card-text">
              Superheat H1 is engineered for performance — enjoy steady hot
              water, save energy, and earn Bitcoin effortlessly.
            </p>
          </div>
        </article>

        {/* 右边：Hotels & Properties */}
        <article className="who-card">
          <div className="who-card-image-wrap">
            <img
              src="/who-hotels.jpg"          // 放在 public/ 里
              alt="Hotels and properties"
              className="who-card-image"
            />
          </div>
          <div className="who-card-body">
            <h3 className="who-card-title">Hotels &amp; Properties</h3>
            <p className="who-card-text">
              Each unit transforms household consumption into a growing revenue
              stream — scalable passive income for commercial projects.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
