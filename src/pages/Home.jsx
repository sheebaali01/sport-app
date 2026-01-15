import bgImage from "../assets/images/golf-bg.jpg";
import bannerImage from "../assets/images/golf-banner.jpg";
const Home = () => {
  return (
    <section className="absolute inset-0 left-0 right-0">
     <div
        className="min-h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="container mx-auto flex items-center justify-between h-full">
          <div>
            <span className="uppercase text-[#E0F465] font-semibold text-[24px] tracking-wider">Be cool & play Golf</span>
            <h1 className="uppercase text-[110px] font-bold text-white leading-[1.1]">
              Brilliant Golf Elegant Swing
            </h1>
          </div>
          <div>
            <img src={bannerImage} alt=""/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home