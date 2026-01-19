import bgImage from "../assets/images/golf-bg.jpg";
import bannerImage from "../assets/images/golf-banner.jpg";
const Home = () => {
  return (
    <>
      <section className="">
        <div
          className="min-h-[80vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="container mx-auto flex items-center justify-between h-full">
            <div className="w-1/2">
              <span className="uppercase text-[#E0F465] font-semibold text-[24px] tracking-wider">
                Be cool & play Golf
              </span>
              <h1 className="uppercase text-[80px] font-bold text-white leading-[1.1]">
                Brilliant Golf
                <br />
                Elegant Swing
              </h1>
            </div>
            <div className="w-1/2">
              <img src={bannerImage} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f5f8e6] pt-[120px] pb-[120px] px-0">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            <div className=" p-6 animate-fadeInUp">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full shadow bg-white mx-auto mb-[35px]"></span>
              <h3 className="text-xl font-bold uppercase mb-2">
                Fair Way Focus
              </h3>
              <p className="text-[#696969] mb-4">
                Stay updated with real-time match schedules, latest stat and
                upcoming fixtures.
              </p>
            </div>

            <div className="p-6 animate-fadeInUp">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full shadow bg-white mx-auto mb-[35px]"></span>
              <h3 className="text-xl font-bold uppercase mb-2">
                Fair Way Focus
              </h3>
              <p className="text-[#696969] mb-4">
                Stay updated with real-time match schedules, latest stat and
                upcoming fixtures.
              </p>
            </div>

            <div className="p-6 animate-fadeInUp">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full shadow bg-white mx-auto mb-[35px]"></span>
              <h3 className="text-xl font-bold uppercase mb-2">Club Fitting</h3>
              <p className="text-[#696969] mb-4">
                Stay updated with real-time match schedules, latest stat and
                upcoming fixtures.
              </p>
            </div>

            <div className="p-6 animate-fadeInUp">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full shadow bg-white mx-auto mb-[35px]"></span>
              <h3 className="text-xl font-bold uppercase mb-2">
                Corporate Golf
              </h3>
              <p className="text-[#696969] mb-4">
                Stay updated with real-time match schedules, latest stat and
                upcoming fixtures.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
