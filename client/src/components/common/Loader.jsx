import './Loader.css';

const Loader = ({ size = 'md', text = 'Loading...' }) => (
  <div className={`loader-wrap loader-${size}`}>
    <div className="loader-ring">
      <div /><div /><div /><div />
    </div>
    {text && <p className="loader-text">{text}</p>}
  </div>
);

export const PageLoader = () => (
  <div className="page-loader">
    <div className="page-loader-content">
      <div className="page-loader-logo">
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <rect width="52" height="52" rx="14" fill="#1a56db"/>
          <path d="M26 8L44 18.5V22H8V18.5L26 8Z" fill="white" opacity="0.95"/>
          <rect x="11" y="26" width="6" height="16" rx="2" fill="white" opacity="0.9"/>
          <rect x="23" y="26" width="6" height="16" rx="2" fill="white" opacity="0.9"/>
          <rect x="35" y="26" width="6" height="16" rx="2" fill="white" opacity="0.9"/>
          <rect x="8" y="44" width="36" height="4" rx="2" fill="white" opacity="0.9"/>
        </svg>
      </div>
      <p className="page-loader-name">NexaBank</p>
      <div className="page-loader-bar">
        <div className="page-loader-progress" />
      </div>
    </div>
  </div>
);

export default Loader;