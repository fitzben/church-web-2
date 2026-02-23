import Link from "next/link";

export default function Header() {
  return (
    <header className="header tw-transition-all tw-z-99 header-transparent">
      <div className="container tw-container-1750-px">
        <nav className="d-flex align-items-center justify-content-between position-relative">
          <div className="header-left">
            <div className="logo">
              <Link href="/" className="link">
                <img className="main-logo max-w-200-px" src="/assets/images/logo/logo.png" alt="Logo" />
                <img className="sticky-logo max-w-200-px d-none" src="/assets/images/logo/sticky-logo.png" alt="sticky-logo" />
              </Link>
            </div>
          </div>

          <div className="header-menu d-xl-block d-none">
            <ul className="nav-menu d-xl-flex align-items-center tw-gap-8">
              <li className="nav-menu__item has-submenu activePage">
                <a href="#" className="nav-menu__link tw-pe-6 text-white hover-text-main-600 tw-py-9 fw-medium w-100">Home</a>
                <div className="mega-menu tw-p-6 scroll-sm nav-submenu position-absolute start-0 top-100 tw-w-max bg-white tw-duration-200 tw-z-99">
                  <div className="row g-4 row-cols-1 row-cols-lg-1 row-cols-xl-3 row-cols-xxl-4">
                    <div className="col">
                      <div className="mega-menu-item group-item">
                        <div className="position-relative border border-neutral-200 overflow-hidden">
                          <Link href="/" className="d-block">
                            <img src="/assets/images/thumbs/home-img2.png" alt="Home" className="tw-h-320-px w-100 object-fit-cover object-top" />
                          </Link>
                          <div className="d-lg-flex d-none">
                            <div className="mega-menu-item__overlay position-absolute top-0 tw-start-0 w-100 h-100 d-flex justify-content-center align-items-center tw-invisible opacity-0 group-hover-item-visible group-hover-item-opacity-1 tw-scale-08 group-hover-item-scale-1 pointer-event-none"></div>
                            <div className="mega-menu-item__buttons position-absolute top-0 tw-start-0 w-100 h-100 d-flex justify-content-center align-items-center flex-column tw-gap-4 tw-invisible opacity-0 group-hover-item-visible group-hover-item-opacity-1">
                              <Link className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-heading" href="/">Live Preview</Link>
                            </div>
                          </div>
                        </div>
                        <div className="tw-mt-4 text-center">
                          <Link href="/" className="text-heading hover-text-main-600 fw-semibold tw-text-md text-capitalize line-clamp-1">Religion (Home)</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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

          <div className="header-right d-flex align-items-center tw-gap-705">
            <div className="header-search d-none d-md-block">
              <button className="open-search tw-w-122 tw-h-122 lh-1 d-inline-flex align-items-center justify-content-center rounded-circle text-white tw-text-lg hover-bg-main-600 tw-transition-3" aria-label="search" title="open search box">
                <span className="tw-text-xl"><i className="ph-bold ph-magnifying-glass"></i></span>
              </button>
            </div>
            <div className="header-button d-none d-sm-block">
              <Link className="tw-hover-btn bg-main-600 text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-heading" href="/contact">
                Donate Now
                <span className="tw-hover-btn-circle-dot bg-white"></span>
              </Link>
            </div>
            <button type="button" className="toggle-mobileMenu d-xl-none text-white tw-text-9">
              <span><i className="ph ph-list"></i></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
