import Link from "next/link";

export default function HomeFooter() {
  return (
    <footer className="footer position-relative z-1 overflow-hidden">
      <div className="footer-center position-relative z-1">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-6">
              <div className="footer-col-1 footer-two-col-1 position-relative h-100 footer-center-padding" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                <div>
                  <h2 className="tw-text-10 fw-normal text-white text-uppercase tw-mb-4">Newsletter</h2>
                  <p className="text-white tw-mb-10">Sign up to receive our weekly newsletter for the latest updates.</p>
                </div>
                <div className="footer-two-form tw-mb-3 position-relative z-1">
                  <input type="text" className="footer-two-input form-control bg-transparent shadow-none border border-transparent rounded-0 text-white ps-0 tw-pe-13 focus-border-main-600 font-body focus-tw-placeholder-text-hidden tw-placeholder-transition-2" placeholder="Your Email" />
                  <button type="button" className="footer-two-button"><span><img src="/assets/images/icons/paper-arrow.svg" alt="paper" /></span></button>
                </div>
                <div>
                  <div className="package-details-contact-checkbox tw-mb-10">
                    <div className="custom-control custom-checkbox d-flex align-items-center tw-gap-3">
                      <input type="checkbox" className="custom-control-input" id="customCheck1" />
                      <label className="custom-control-label text-white fw-normal" htmlFor="customCheck1">I agree to the Privacy Policy.</label>
                    </div>
                  </div>
                </div>
                <div className="tw-mb-6">
                  <Link href="/"><img src="/assets/images/logo/footer-two-logo.png" alt="logo" /></Link>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-6 col-md-6 col-sm-6">
              <div className="footer-col-2 footer-two-col-2 position-relative h-100 footer-center-padding tw-ms-10" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                <h2 className="tw-text-2xl fw-medium text-white tw-mb-10">Quick Link</h2>
                <ul className="d-flex flex-column tw-gap-5">
                  <li><Link href="/" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Home</Link></li>
                  <li><Link href="/about" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">About</Link></li>
                  <li><Link href="/sermons-details" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Sermons</Link></li>
                  <li><Link href="/event-details" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Events</Link></li>
                  <li className="mb-0"><a href="#" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Donate</a></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6">
              <div className="footer-col-3 footer-two-col-3 position-relative h-100 footer-center-padding tw-ms-23" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                <h2 className="tw-text-2xl fw-medium text-white tw-mb-10">Pages</h2>
                <ul className="d-flex flex-column tw-gap-5">
                  <li><Link href="/ministrie-details" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Ministries</Link></li>
                  <li><Link href="/team" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Our Team</Link></li>
                  <li><a href="#" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Shop</a></li>
                  <li><a href="#" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Image Credits</a></li>
                  <li><Link href="/contact" className="text--white hover-text-main-600 d-inline-flex align-items-center tw-gap-2">Contacts</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="footer-col-4 footer-two-col-4 position-relative footer-center-padding tw-ms-14" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
                <h2 className="tw-text-2xl fw-medium text-white tw-mb-10">Contact information</h2>
                <div className="tw-mb-10">
                  <ul>
                    <li className="text-white tw-mb-4"><a className="text-white hover-text-main-600" href="mailto:hello@wowtheme7.com">hello@wowtheme7.com</a></li>
                    <li className="text-white tw-mb-4"><a className="text-white hover-text-main-600" href="tel:+12345678494">+1 (234) 567 8494</a></li>
                    <li className="text-white tw-mb-4">789 Denver Avenue Riverside, USA</li>
                  </ul>
                </div>
                <h2 className="tw-text-2xl fw-medium text-white tw-mb-6">Connect with us</h2>
                <ul className="footer-social d-flex align-items-center tw-gap-4">
                  <li><a href="https://www.facebook.com" className="tw-w-9 tw-h-9 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-border-main-600 hover-text-white" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-facebook-logo"></i></a></li>
                  <li><a href="https://www.twitter.com" className="tw-w-9 tw-h-9 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-border-main-600 hover-text-white" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-twitter-logo"></i></a></li>
                  <li><a href="https://www.linkedin.com" className="tw-w-9 tw-h-9 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-border-main-600 hover-text-white" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-instagram-logo"></i></a></li>
                  <li><a href="https://www.pinterest.com" className="tw-w-9 tw-h-9 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-border-main-600 hover-text-white" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-pinterest-logo"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div>
          <img className="footer-shape-1 position-absolute z-n1 start-0 bottom-0" src="/assets/images/shapes/footer-shape1.png" alt="shape" />
          <img className="footer-shape-2 position-absolute z-n1 end-0" src="/assets/images/shapes/footer-shape2.png" alt="shape" />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="tw-py-8">
            <div className="container container-two">
              <div className="footer-copyright-wrapper d-flex align-items-center justify-content-between tw-gap-4 flex-wrap">
                <p className="text--white text-line-1 fw-normal">Copyright © 2026 <Link href="/" className="fw-semibold text-main-600 hover-underline hover-text-white">Churche</Link> All Rights Reserved.</p>
                <div>
                  <ul className="d-flex tw-gap-2">
                    <li><a className="text-white hover-text-main-600" href="#">Our Business Policy,</a></li>
                    <li><a className="text-white hover-text-main-600" href="#">Terms & Condition</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
