import Image from 'next/image'

export default function Section4() {
  return (
    <section className="section4">
      <div className="Why-it">
        <div className="Why-it-content">
        <h1>Why it is special?</h1>
        <h2>Control. Monitor. Earn — anywhere.</h2>
      </div>
      </div>

      <div className="1460">
        <div className="1460-content">
           <h1>Superheat H1: Uniquely designed for your life.</h1>
        <h2>High-efficiency hardware that converts computing heat
          into usable hot water. High-efficiency hardware that converts
          computing heat into usable hot water. High-efficiency hardware
          that converts computing heat into usable hot water.</h2>
        </div>

        <Image
      src=""
      width={500}
      height={500}
      alt="Picture of the author"
    />

      </div>
      <div className="1461">
        <Image
      src=""
      width={500}
      height={500}
      alt="Picture of the author"
    />

    <div className="1461-content">
           <h1>Smart Modes, Smarter Heating.</h1>
        <h2>Choose from Normal or Smart modes — tailored to fit your daily needs.
          Smart mode learns your daily water use and mining habits,
          making your heater more adaptive and energy-efficient over time.</h2>
        </div>
    </div>



      <div className="1462">
        <div className="1460-content">
           <h1>Transparent Earnings,
Confident Decisions.</h1>
        <h2>Visualized revenue data and granular permissions
          ensure both clarity and security —
           enabling better financial control at every level.</h2>
        </div>

        <Image
      src=""
      width={500}
      height={500}
      alt="Picture of the author"
    />

      </div>
    </section>
  );
}
