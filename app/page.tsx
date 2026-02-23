import Link from "next/link";
import HomeFooter from "@/components/HomeFooter";

export default function Home() {
  return (
    <div id="scrollSmoother-container">
      {/* Banner */}
      <section className="banner-two-area bg-img position-relative z-1" data-background-image="/assets/images/thumbs/banner-two-bg.jpg">
        <div className="container tw-container-1680-px">
          <div className="row align-items-end">
            <div className="col-xl-7 col-lg-9 col-md-9">
              <div className="banner-two-wrapper">
                <h2 className="banner-subtitle text-white tw-text-base fw-medium position-relative z-1 tw-mb-2"><span></span> Together In Christ</h2>
                <h1 className="banner-two-title text-uppercase text-white fw-normal mb-0 tw-char-animation">Service in action. Help for all.</h1>
              </div>
            </div>
            <div className="col-xl-5">
              <div className="banner-two-content banner-content" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <span className="text-white tw-text-3xl fw-normal font-heading tw-mb-4">10-18 OCT, 2025</span>
                <p className="text-white tw-text-lg tw-mb-8">We&apos;re Churche — a creative design studio based in NYC, crafting bold identities and digital experiences for visionary brands.</p>
                <div className="banner-button">
                  <Link className="tw-hover-btn bg-main-600 tw-text-base text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-heading" href="/contact">Get A Quote
                    <span className="tw-hover-btn-circle-dot bg-white"></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mission-two-area py-120 position-relative z-1">
        <div className="mission-two-top tw-mb-12">
          <div className="container">
            <div className="row">
              <div className="col-xl-5">
                <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                  <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> OUR MISSION</h2>
                </div>
              </div>
              <div className="col-xl-7">
                <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                  <div className="section-wrapper-second">
                    <h3 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation tw-mb-10">Giving time. Giving love. Giving makes whole.</h3>
                  </div>
                  <div>
                    <Link className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-heading" href="/sermons-details">View All Service
                      <span className="tw-hover-btn-circle-dot bg-white"></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mission-two-bottom">
          <div className="container tw-container-1615-px">
            <div className="row">
              {[
                { num: "01", title: "Youth & Families", img: "mission-two-thumb1.png" },
                { num: "02", title: "Children & Families", img: "mission-two-thumb2.png" },
                { num: "03", title: "Kids & Families", img: "mission-two-thumb3.png" },
                { num: "04", title: "Youth & Family Support", img: "mission-two-thumb4.png" },
              ].map((item, i) => (
                <div key={item.num} className="col-xl-3 col-lg-6 col-md-6">
                  <div className="mission-two-wrapper" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={200 + i * 100}>
                    <div className="mission-two-number">
                      <span className="tw-text-15 fw-normal font-heading text-heading tw-mb-3">{item.num}</span>
                    </div>
                    <div className="mission-two-content">
                      <h4 className="mission-two-title tw-text-705 fw-normal tw-mb-4"><Link href="/sermons-details">{item.title}</Link></h4>
                      <p className="mission-two-paragraph fw-normal tw-mb-6">Step into a place of reverence and community with churche, a sanctuary of faith and fellowship. Embrace the timeless traditions.</p>
                    </div>
                    <div>
                      <Link className="d-block" href="/sermons-details"><img className="w-100" src={`/assets/images/thumbs/${item.img}`} alt="thumb" /></Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <img className="mission-two-shape position-absolute start-0 z-n1" src="/assets/images/shapes/mission-two-shape.png" alt="shape" />
        </div>
      </section>

      {/* About */}
      <section className="about-two-area py-120 position-relative z-1">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-3">
              <div className="section-wrapper-frist text-center tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h3 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 mb-0"><span></span> about us</h3>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-xl-11">
              <div className="text-center tw-mb-10" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="about-two-title tw-text-20 fw-normal font-heading text-uppercase">Providing comfort, care, and consistent service to families and individuals in need, ensuring kindness remains a lasting legacy forever.</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="about-two-thumb text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <img src="/assets/images/thumbs/about-two-thumb.jpg" alt="thumb" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <img className="about-two-shape-1 position-absolute z-n1" src="/assets/images/shapes/about-two-shape1.png" alt="shape" />
          <img className="about-two-shape-2 position-absolute z-n1" src="/assets/images/shapes/about-two-shape2.png" alt="shape" />
          <img className="about-two-shape-3 position-absolute z-n1" src="/assets/images/shapes/about-two-shape3.png" alt="shape" />
          <img className="about-two-shape-4 position-absolute z-n1" src="/assets/images/shapes/about-two-shape4.png" alt="shape" />
        </div>
      </section>

      {/* Service - simplified slider structure */}
      <section className="service-two-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> OUR MISSION</h2>
              </div>
            </div>
            <div className="col-xl-7">
              <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <div className="section-wrapper-second">
                  <h3 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation tw-mb-10">Giving time. Giving love. Giving makes whole.</h3>
                </div>
              </div>
            </div>
          </div>
          <div className="row tw-mb-5">
            <div className="col-xxl-12">
              <div className="service-two-slider" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <div className="service-two-active swiper-container">
                  <div className="swiper-wrapper">
                    {[
                      { img: "service-two-thumb1.jpg", title: "Nourishment for All: Giving Dignity Through Food and Heartfelt Care.", pct: 75 },
                      { img: "service-two-thumb2.jpg", title: "Faith in Action: Sharing the Word and Supporting Souls.", pct: 65 },
                      { img: "service-two-thumb3.jpg", title: "Global Relief Mission: Shelter and Food for Refugee Families", pct: 85 },
                    ].map((s, i) => (
                      <div key={i} className={`service-two-wrapper tw-mb-705 swiper-slide ${i === 2 ? "active" : ""}`}>
                        <div className="service-two-thumb tw-mb-6">
                          <Link className="d-block" href="/ministry-details"><img className="w-100" src={`/assets/images/thumbs/${s.img}`} alt="thumb" /></Link>
                        </div>
                        <div className="service-two-content">
                          <div className="tw-mb-5">
                            <label className="fw-medium text-heading tw-mb-2">Donation</label>
                            <div className="progress-container tw-mb-2" data-percentage={s.pct}>
                              <div className="progress active"></div>
                              <div className="percentage active">0%</div>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                              <div><h4 className="font-body fw-semibold tw-text-base">Raised: $7500</h4></div>
                              <div><h4 className="font-body fw-semibold tw-text-base">Goal: <span className="text-main-600">$1,0000</span></h4></div>
                            </div>
                          </div>
                          <div>
                            <div className="tw-mb-8">
                              <h4 className="service-two-title tw-text-2xl fw-normal"><Link href="/ministry-details">{s.title}</Link></h4>
                            </div>
                            <div>
                              <Link className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white" href="/contact">Donate Now
                                <span className="tw-hover-btn-circle-dot bg-black"></span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="tw-w-34 tw-h-7 bg-main-600 tw-rounded-3xl m-auto position-relative z-1">
                <div className="service-two-arrow">
                  <button className="slider-prev" tabIndex={0} aria-label="Previous slide"><i className="ph-bold ph-arrow-left"></i></button>
                  <button className="slider-next" tabIndex={0} aria-label="Next slide"><i className="ph-bold ph-arrow-right"></i></button>
                </div>
                <div className="service-two-dot position-absolute"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="event-two-area pt-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> Upcoming events</h2>
              </div>
            </div>
            <div className="col-xl-7">
              <div className="section-wrapper-second" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h3 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation tw-mb-10">Step into God&apos;s calling and serve joyfully with us.</h3>
              </div>
            </div>
          </div>
          <div className="row project-panel-area">
            {[
              { day: "18", month: "July", year: "2025", title: "Volunteer Orientation & Training", thumb: "event-two-thumb1.jpg", left: true },
              { day: "19", month: "July", year: "2025", title: "Midnight Prayer Gathering", thumb: "event-two-thumb2.jpg", left: false },
              { day: "20", month: "July", year: "2025", title: "Community Outreach & Support", thumb: "event-two-thumb3.jpg", left: true },
              { day: "21", month: "July", year: "2025", title: "Community Meal Drive", thumb: "event-two-thumb4.jpg", left: false },
            ].map((ev, i) => (
              <div key={i} className="col-xl-12 project-panel">
                <div className="row">
                  <div className={`col-xl-6 col-lg-6 ${ev.left ? "" : "order-xl-2"}`}>
                    <div className={`event-two-wrapper tw-mb-7 ${ev.left ? "" : "tw-ms-7"}`}>
                      <div className="event-two-thumb">
                        <Link className="block" href="/event-details"><img src={`/assets/images/thumbs/${ev.thumb}`} alt="" /></Link>
                      </div>
                    </div>
                  </div>
                  <div className={`col-xl-6 col-lg-6 ${ev.left ? "order-xl-1" : ""}`}>
                    <div className={`event-two-wrapper tw-mb-7 bg-white ${ev.left ? "tw-ms-7" : ""}`}>
                      <div className="event-two-content position-relative z-1">
                        <div className="event-two-date">
                          <h4 className="tw-text-24 fw-normal d-inline-flex align-items-center tw-gap-3">{ev.day} <span className="tw-text-505 fw-normal font-body text-body">{ev.month}<br />{ev.year}</span></h4>
                        </div>
                        <div>
                          <h4 className="event-two-title tw-text-122 fw-normal tw-mb-4"><Link href="/event-details">{ev.title}</Link></h4>
                        </div>
                        <div className="event-list tw-mb-4">
                          <ul className="d-flex align-items-center tw-gap-5 flex-wrap">
                            <li className="d-flex align-items-center tw-gap-2"><span className="text-main-600 tw-text-xl lh-1"><i className="ph ph-map-pin"></i></span> New York</li>
                            <li className="d-flex align-items-center tw-gap-2"><span className="text-main-600 tw-text-xl lh-1"><i className="ph ph-clock"></i></span> July 20, 2025 10:30 – July 24, 2026 17:00</li>
                          </ul>
                        </div>
                        <div className="tw-mb-10">
                          <p>Join us in spreading kindness and generosity as we come together to address the pressing issue of hunger. By participating in our meal</p>
                        </div>
                        <div className="event-two-btn">
                          <Link className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white" href="/event-details">View Details
                            <span className="tw-hover-btn-circle-dot bg-black"></span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="testimonial-two-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-4">
              <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> Hear Their Stories</h2>
              </div>
            </div>
            <div className="col-xl-8">
              <div className="section-wrapper-second" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <h3 className="section-title section-two-title tw-text-19 fw-normal text-uppercase text-white tw-char-animation tw-mb-10 tw-me-13">&quot;Do not grow weary in helping the weak, for in serving them you serve Christ and honor His holy name.&quot;</h3>
              </div>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-xl-6 col-lg-6">
              <div className="testimonial-two-slide position-relative z-index-1" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <div className="testimonial-two-active swiper-container">
                  <div className="testimonial-swiper-wrapper swiper-wrapper">
                    <div className="testimonial-two-wrapper swiper-slide">
                      <div className="d-flex justify-content-between tw-mb-16 flex-wrap">
                        <div className="testimonial-two-top d-flex align-items-center tw-gap-3 position-relative z-1 tw-mb-205">
                          <div><span><img src="/assets/images/icons/google.svg" alt="google" /></span></div>
                          <h4 className="tw-text-10 fw-medium font-heading text-main-600">4.9</h4>
                          <p className="text-white fw-semibold tw-text-base">Client <br /> Reviews</p>
                          <div>
                            <i className="ph ph-star tw-text-lg" style={{ color: "#FFC31B" }}></i>
                            <i className="ph ph-star tw-text-lg" style={{ color: "#FFC31B" }}></i>
                            <i className="ph ph-star tw-text-lg" style={{ color: "#FFC31B" }}></i>
                            <i className="ph ph-star tw-text-lg" style={{ color: "#FFC31B" }}></i>
                            <i className="ph ph-star tw-text-lg" style={{ color: "#FFC31B" }}></i>
                          </div>
                          <div className="testimonial-two-overall position-absolute start-50 translate-middle-x">
                            <h4 className="font-body fw-semibold text-white">Overall Ratings</h4>
                          </div>
                        </div>
                        <div className="d-flex align-items-center tw-gap-3">
                          <h4 className="tw-text-3xl fw-normal text-white d-flex align-items-center"><span className="border tw-w-705 d-inline-flex lh-1 tw-me-4"></span> Hebrews 13:16</h4>
                        </div>
                      </div>
                      <div className="testimonial-two-bottom d-flex tw-gap-8">
                        <div className="testimonial-two-quate">
                          <span><img src="/assets/images/icons/quate.svg" alt="quate" /></span>
                        </div>
                        <div>
                          <div className="tw-mb-6">
                            <p className="text-white tw-text-3xl fw-medium fst-italic">Remember always to walk in kindness and truth, for the Lord delights in hearts that reflect His everlasting mercy.</p>
                          </div>
                          <div className="d-flex tw-gap-205 tw-mb-10">
                            <div className="testimonial-two-img">
                              <img src="/assets/images/thumbs/testimonial-two-img.png" alt="img" />
                            </div>
                            <div>
                              <h4 className="tw-text-3xl text-white fw-normal">Marvin McKinney</h4>
                              <p className="fw-medium text-white">Church Administer</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-two-arrow testimonial-two-arrow-new position-relative">
                  <button className="slider-prev" tabIndex={0} aria-label="Previous slide"><span><img src="/assets/images/icons/left-arrow.svg" alt="arrow" /></span></button>
                  <button className="slider-next" tabIndex={0} aria-label="Next slide"><span><img src="/assets/images/icons/right-arrow.svg" alt="arrow" /></span></button>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="testimonial-two-thumb text-lg-end" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <img src="/assets/images/thumbs/testimonial-two-thumb.jpg" alt="thumb" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-two-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> Leading with Love</h2>
              </div>
            </div>
            <div className="col-xl-7">
              <div className="section-wrapper-second" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <h3 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation tw-mb-10">Join hands together and make change today</h3>
              </div>
            </div>
          </div>
          <div className="row">
            {[
              { title: "Join A Churche Group", role: "Church Administrator", img: "team-two-thumb1.jpg", ps: "tw-ps-705 tw-pe-9" },
              { title: "Nyongole Dalali Samwel", role: "Global Health Volunteer", img: "team-two-thumb2.jpg", ps: "tw-px-705", active: true },
              { title: "Gracie Calzada Meier", role: "Community Meal Coordinator", img: "team-two-thumb3.jpg", ps: "tw-px-705" },
              { title: "Nandy supermakety", role: "Neighborhood Support Lead", img: "team-two-thumb4.jpg", ps: "tw-px-705" },
            ].map((member, i) => (
              <div key={i} className="col-xl-3 col-lg-6 col-md-6">
                <div className={`team-two-wrapper tw-mb-705 position-relative z-1 ${member.active ? "active" : ""}`} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={200 + i * 100}>
                  <div className={`team-two-top tw-mb-6 ${member.ps}`}>
                    <h4 className="team-two-title tw-text-3xl fw-normal tw-transition-3"><Link className="tw-transition-3 hover-text-white" href="/team">{member.title}</Link></h4>
                    <span className="team-two-subtitle tw-transition-3">{member.role}</span>
                  </div>
                  <div className="team-two-thumb tw-mb-4">
                    <Link className="d-block" href="/team"><img className="w-100" src={`/assets/images/thumbs/${member.img}`} alt="thumb" /></Link>
                  </div>
                  <div className="team-two-bottom tw-ps-705">
                    <div className="tw-mb-6">
                      <p className="team-two-paragraph tw-transition-3">I joined with hopes of giving back. What I gained was joy overflowing through faith and friendships</p>
                    </div>
                    <div>
                      <Link className="tw-hover-btn text-heading fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white" href="/team">See Details<span className="tw-hover-btn-circle-dot bg-black"></span></Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand */}
      <section className="brand-two-area py-120">
        <div className="container">
          <div className="brand-two-top">
            <div className="row justify-content-center">
              <div className="col-xl-6 col-lg-7">
                <div className="text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                  <div className="section-wrapper-frist">
                    <h3 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-10"><span></span> Help the people</h3>
                    <h2 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation">With grateful hearts to our donors.</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="brand-two-bottom" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
            <div className="row justify-content-center">
              <div className="col-xl-12">
                <div className="brand-two-frist d-flex justify-content-between">
                  <div className="brand-two-item border-bottom-0">
                    <div className="brand-two-thumb"><img src="/assets/images/thumbs/brand-two-thumb1.png" alt="thumb" /></div>
                  </div>
                  <div className="brand-two-item border-bottom-0">
                    <div className="brand-two-thumb"><img src="/assets/images/thumbs/brand-two-thumb1.png" alt="thumb" /></div>
                  </div>
                </div>
              </div>
              <div className="col-xl-12">
                <div className="brand-two-frist d-flex justify-content-between">
                  {["brand-two-thumb3.png", "brand-two-thumb4.png", "brand-two-thumb1.png", "brand-two-thumb5.png", "brand-two-thumb6.png"].map((src, i) => (
                    <div key={i} className="brand-two-item border-bottom-0 border-end-0">
                      <div className="brand-two-thumb"><img src={`/assets/images/thumbs/${src}`} alt="thumb" /></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-xl-8">
                <div className="brand-two-frist d-flex justify-content-center">
                  {["brand-two-thumb7.png", "brand-two-thumb8.png", "brand-two-thumb3.png"].map((src, i) => (
                    <div key={i} className={`brand-two-item ${i < 2 ? "border-end-0" : ""}`}>
                      <div className="brand-two-thumb"><img src={`/assets/images/thumbs/${src}`} alt="thumb" /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="blog-two-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-5 col-lg-6">
              <div className="section-wrapper-frist tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <h2 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-2"><span></span> our newsletter</h2>
              </div>
            </div>
            <div className="col-xl-6 col-lg-9">
              <div className="section-wrapper-second" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <h3 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation tw-mb-10">religion & church join our newsletter</h3>
              </div>
            </div>
          </div>
          <div className="row">
            {[
              { title: "Global Giving: How Churches Support Missions Around the World", thumb: "blog-two-thumb1.jpg" },
              { title: "From Pews to Pantry: How One Church Feeds Hundreds Weekly", thumb: "blog-two-thumb2.jpg", active: true },
              { title: "Hope on the Streets: How Church Outreach Transforms Lives", thumb: "blog-two-thumb3.jpg" },
            ].map((post, i) => (
              <div key={i} className="col-xl-4 col-lg-6 col-md-6">
                <div className={`blog-two-wrapper tw-mb-705 position-relative z-1 ${post.active ? "active" : ""}`} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={200 + i * 100}>
                  <div className="d-flex tw-gap-3 tw-mb-6">
                    <div className="blog-two-img"><img src="/assets/images/thumbs/testimonial-two-img.png" alt="img" /></div>
                    <div>
                      <h4 className="blog-two-subtitle tw-text-3xl fw-normal tw-transition-3">Marvin McKinney</h4>
                      <p className="blog-two-text fw-medium tw-transition-3">Church Administer</p>
                    </div>
                  </div>
                  <div className="tw-mb-6">
                    <h4 className="blog-two-title tw-text-605 fw-normal tw-transition-3"><Link className="hover-text-white" href="/blog-details">{post.title}</Link></h4>
                  </div>
                  <div className="blog-two-thumb tw-mb-6">
                    <Link className="d-block" href="/blog-details"><img className="w-100" src={`/assets/images/thumbs/${post.thumb}`} alt="thumb" /></Link>
                  </div>
                  <div className="blog-meta blog-two-meta">
                    <ul className="d-flex justify-content-between">
                      <li className="d-flex tw-gap-2 align-items-center tw-transition-3"><span className="lh-1 text-main-600 tw-text-xl tw-transition-3"><i className="ph-bold ph-calendar"></i></span> July 13, 2025</li>
                      <li><Link className="blog-two-btn fw-semibold text-heading d-inline-flex align-items-center tw-gap-3 tw-transition-3" href="/blog-details">Read More <span className="lh-1"><i className="ph ph-arrow-up-right"></i></span></Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-two-area py-120">
        <div className="container">
          <div className="row align-items-center gx-0">
            <div className="col-xl-6 gx-0">
              <div className="contact-two-left bg-white tw-py-31 tw-ps-12" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <div className="section-wrapper-frist tw-mb-10">
                  <h3 className="section-subtitle text-main-600 tw-text-xl fw-medium position-relative z-1 tw-mb-10"><span></span> contact us</h3>
                  <h2 className="section-title section-two-title tw-text-20 fw-normal text-uppercase tw-char-animation">discuss your project idea & get solution</h2>
                </div>
                <div>
                  <div className="d-flex align-items-center tw-gap-3 tw-mb-6">
                    <div><span className="tw-text-8 text-heading"><i className="ph-bold ph-phone-call"></i></span></div>
                    <div>
                      <span className="d-block">Call Us</span>
                      <a className="tw-text-xl fw-medium text-heading hover-text-main-600" href="tel:+4903983493999">+49 (03) 9834 939 99</a>
                    </div>
                  </div>
                  <div className="d-flex align-items-center tw-gap-3">
                    <div><span className="tw-text-8 text-heading"><i className="ph-bold ph-envelope"></i></span></div>
                    <div>
                      <span className="d-block">Send Email</span>
                      <a className="tw-text-xl fw-medium text-heading hover-text-main-600" href="mailto:yordomain@gmail.com">yordomain@gmail.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 gx-0">
              <div className="contact-two-right tw-py-705 tw-px-6" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <div className="contact-two-form bg-white tw-p-14">
                  <form action="#">
                    <div className="row">
                      <div className="col-xl-6">
                        <div className="position-relative tw-mb-7">
                          <label className="tw-mb-2 fw-semibold">First Name</label>
                          <input type="text" className="form-control shadow-none border border-transparent rounded-0 text-heading tw-ps-5 tw-pe-13 focus-border-main-600 tw-h-14 font-body focus-tw-placeholder-text-hidden tw-text-sm tw-placeholder-transition-2" style={{ background: "#f8f1e6" }} placeholder="Enter Your First Name" />
                        </div>
                      </div>
                      <div className="col-xl-6">
                        <div className="position-relative tw-mb-7">
                          <label className="tw-mb-2 fw-semibold">Last Name</label>
                          <input type="text" className="form-control shadow-none border border-transparent rounded-0 text-heading tw-ps-5 tw-pe-13 focus-border-main-600 tw-h-14 font-body focus-tw-placeholder-text-hidden tw-text-sm tw-placeholder-transition-2" style={{ background: "#f8f1e6" }} placeholder="Enter Your Last Name" />
                        </div>
                      </div>
                      <div className="col-xl-6">
                        <div className="position-relative tw-mb-7">
                          <label className="tw-mb-2 fw-semibold">Email Address</label>
                          <input type="email" className="form-control shadow-none border border-transparent rounded-0 text-heading tw-ps-5 tw-pe-13 focus-border-main-600 tw-h-14 font-body focus-tw-placeholder-text-hidden tw-text-sm tw-placeholder-transition-2" style={{ background: "#f8f1e6" }} placeholder="Enter Your Email Address" />
                        </div>
                      </div>
                      <div className="col-xl-6">
                        <div className="position-relative tw-mb-7">
                          <label className="tw-mb-2 fw-semibold">Phone Number</label>
                          <input type="text" className="form-control shadow-none border border-transparent rounded-0 text-heading tw-ps-5 tw-pe-13 focus-border-main-600 tw-h-14 font-body focus-tw-placeholder-text-hidden tw-text-sm tw-placeholder-transition-2" style={{ background: "#f8f1e6" }} placeholder="Enter Your Phone Number" />
                        </div>
                      </div>
                      <div className="col-xl-12">
                        <div className="position-relative tw-mb-7">
                          <label className="tw-mb-2 fw-semibold">Your message</label>
                          <textarea className="form-control shadow-none border border-transparent rounded-0 text-heading tw-pt-4 tw-ps-5 tw-pe-13 focus-border-main-600 tw-h-34 font-body focus-tw-placeholder-text-hidden tw-text-sm tw-placeholder-transition-2" style={{ background: "#f8f1e6" }} placeholder="Write your message..."></textarea>
                        </div>
                      </div>
                      <div className="col-xl-12">
                        <div className="contact-button">
                          <button type="button" className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-flex justify-content-center hover-text-white tw-transition-3">Send Message<span className="tw-hover-btn-circle-dot bg-black"></span></button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
