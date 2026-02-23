import Link from "next/link";
import HomeFooter from "@/components/HomeFooter";

export default function ContactPage() {
  return (
    <div id="scrollSmoother-container">
      <section className="breadcrumb-area bg-img position-relative z-1 overflow-hidden" data-background-image="/assets/images/thumbs/breadcrumb-bg.jpg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="tw-mb-10">
                <h2 className="breadcrumb-title text-center tw-mb-6 text-white tw-text-118 fw-normal text-capitalize lh-1 tw-char-animation">Contact Us</h2>
                <ul className="d-flex align-items-end justify-content-center tw-gap-2 tw-mb-7" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                  <li className="fw-normal"><Link href="/" className="text-white hover--translate-y-1 hover-underline d-inline-flex align-items-center tw-gap-3 hover-text-main-600">Home</Link></li>
                  <li><span className="d-inline-flex lh-1"><i className="ph-bold ph-caret-right text-main-600"></i></span></li>
                  <li className="fw-normal"> <span className="text-main-600">Contact</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-120">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <p className="tw-text-lg">Halaman Contact. Konten dari contact.html bisa dipindahkan ke sini.</p>
            </div>
          </div>
        </div>
      </section>
      <HomeFooter />
    </div>
  );
}
