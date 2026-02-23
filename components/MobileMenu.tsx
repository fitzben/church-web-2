import Link from "next/link";

export default function MobileMenu() {
  return (
    <div className="mobile-menu d-xl-none d-block scroll-sm position-fixed bg-black tw-w-350-px tw-h-screen overflow-y-auto tw-p-6 tw-z-999 tw--translate-x-full tw-pb-68">
      <button type="button" className="close-button position-absolute tw-end-0 top-0 tw-me-2 tw-mt-2 tw-w-605 tw-h-605 rounded-circle d-flex justify-content-center align-items-center text-neutral-900 bg-neutral-200 hover-bg-neutral-900 hover-text-white">
        <i className="ph ph-x"></i>
      </button>
      <div className="mobile-menu__inner">
        <Link href="/" className="mobile-menu__logo">
          <img src="/assets/images/logo/logo.png" alt="Logo" />
        </Link>
        <div className="mobile-menu__menu">
          <ul className="nav-menu d-xl-flex align-items-center nav-menu--mobile d-block tw-mt-8">
            <li className="nav-menu__item has-submenu activePage">
              <a href="#" className="nav-menu__link tw-pe-6 text-white hover-text-main-600 tw-py-9 fw-medium w-100">Home</a>
            </li>
            <li className="nav-menu__item">
              <Link href="/about" className="nav-menu__link text-white hover-text-main-600 tw-py-9 fw-medium w-100">About</Link>
            </li>
            <li className="nav-menu__item has-submenu position-relative">
              <a href="#" className="nav-menu__link tw-pe-6 text-white hover-text-main-600 tw-py-9 fw-medium w-100">Event</a>
              <ul className="nav-submenu scroll-sm position-absolute start-0 top-100 tw-w-max bg-white overflow-hidden tw-p-2 tw-duration-200 tw-z-99">
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/event" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Event</Link>
                </li>
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/event-details" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Event Details</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item has-submenu position-relative">
              <a href="#" className="nav-menu__link tw-pe-6 text-white hover-text-main-600 tw-py-9 fw-medium w-100">Pages</a>
              <ul className="nav-submenu scroll-sm position-absolute start-0 top-100 tw-w-max bg-white overflow-hidden tw-p-2 tw-duration-200 tw-z-99">
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/team" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Team</Link>
                </li>
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/ministrie" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Ministries</Link>
                </li>
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/sermons" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Sermons</Link>
                </li>
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/ministry" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Ministry</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item has-submenu position-relative">
              <a href="#" className="nav-menu__link tw-pe-6 text-white hover-text-main-600 tw-py-9 fw-medium w-100">Blog</a>
              <ul className="nav-submenu scroll-sm position-absolute start-0 top-100 tw-w-max bg-white overflow-hidden tw-p-2 tw-duration-200 tw-z-99">
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/blog" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Blog</Link>
                </li>
                <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                  <Link href="/blog-details" className="nav-submenu__link position-relative z-1 text-heading fw-medium w-100 d-block tw-py-2 tw-px-305 tw-rounded">Blog Details</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item">
              <Link href="/contact" className="nav-menu__link text-white hover-text-main-600 tw-py-9 fw-medium w-100">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
