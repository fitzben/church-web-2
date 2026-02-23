export default function Preloader() {
  return (
    <div className="loading-screen" id="loading-screen">
      <span className="bar top-bar"></span>
      <span className="bar down-bar"></span>
      <div className="animation-preloader">
        <div className="position-relative z-1">
          <div className="loader-border"></div>
          <div className="loader-logo position-absolute top-50 start-50 translate-middle tw-z-999">
            <img
              className="position-relative tw-z-999"
              src="/assets/images/logo/favicon.png"
              alt="brand"
            />
          </div>
        </div>
        <div className="txt-loading tw-mt-10">
          <span data-text-preloader="C" className="letters-loading">C</span>
          <span data-text-preloader="h" className="letters-loading">h</span>
          <span data-text-preloader="u" className="letters-loading">u</span>
          <span data-text-preloader="r" className="letters-loading">r</span>
          <span data-text-preloader="c" className="letters-loading">c</span>
          <span data-text-preloader="h" className="letters-loading">h</span>
          <span data-text-preloader="e" className="letters-loading">e</span>
        </div>
      </div>
    </div>
  );
}
