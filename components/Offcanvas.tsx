import Link from "next/link";

export default function Offcanvas() {
  return (
    <>
      <div className="twoffcanvas-area">
        <div className="twoffcanvas bg-img bg-black position-fixed top-0 bottom-0 tw-p-13">
          <div className="twoffcanvas__close-btn">
            <button className="close-btn"><i className="ph-bold ph-x"></i></button>
          </div>
          <div className="twoffcanvas__logo tw-mb-15">
            <Link href="/">
              <img src="/assets/images/logo/logo.png" alt="logo" />
            </Link>
          </div>
          <div className="twoffcanvas__title tw-mb-12">
            <p>Churche is the partner of choice for many of the world&apos;s leading communities. We help faith and charity development.</p>
          </div>
          <div className="twoffcanvas__contact-info tw-mb-13">
            <div className="twoffcanvas__contact-title tw-mb-8">
              <h4 className="font-body fw-semibold text-capitalize tw-text-3xl tw-mb-6 d-inline-block">Contact Us</h4>
            </div>
            <ul>
              <li className="d-flex align-items-center tw-mb-4">
                <i className="text-main-600 text-white ph ph-map-pin"></i>
                <a className="text-white hover-text-main-600 tw-ms-3" href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">Manchester 21, Zurich, CH</a>
              </li>
              <li className="d-flex align-items-center tw-mb-4">
                <i className="text-main-600 text-white ph ph-envelope"></i>
                <a className="text-white hover-text-main-600 tw-ms-3" href="mailto:hello@churche.com">hello@churche.com</a>
              </li>
              <li className="d-flex align-items-center">
                <i className="text-main-600 text-white ph ph-phone-outgoing"></i>
                <a className="text-white hover-text-main-600 tw-ms-3" href="tel:+48555223224">(+00) 678 345 98568</a>
              </li>
            </ul>
          </div>
          <div className="twoffcanvas__input">
            <div className="twoffcanvas__input-title">
              <h4 className="font-body fw-semibold text-capitalize tw-text-3xl text-white tw-mb-6">Get Update</h4>
            </div>
            <form action="#">
              <div className="position-relative">
                <input className="placeholder-text-white" type="text" placeholder="Enter mail" />
                <button type="button">
                  <i className="ph ph-paper-plane-tilt"></i>
                </button>
              </div>
            </form>
          </div>
          <div className="twoffcanvas__social">
            <ul className="footer-social d-flex align-items-center tw-gap-4">
              <li>
                <a href="https://www.facebook.com" className="tw-w-10 tw-h-10 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-text-heading" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-facebook-logo"></i></a>
              </li>
              <li>
                <a href="https://www.twitter.com" className="tw-w-10 tw-h-10 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-text-heading" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-twitter-logo"></i></a>
              </li>
              <li>
                <a href="https://www.instagram.com" className="tw-w-10 tw-h-10 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-text-heading" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-instagram-logo"></i></a>
              </li>
              <li>
                <a href="https://www.pinterest.com" className="tw-w-10 tw-h-10 lh-1 d-inline-flex align-items-center justify-content-center text-white rounded-circle hover-bg-main-600 hover-text-heading" target="_blank" rel="noopener noreferrer"><i className="ph-bold ph-pinterest-logo"></i></a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="body-overlay"></div>
    </>
  );
}
