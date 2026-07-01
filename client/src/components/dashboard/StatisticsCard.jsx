import './StatisticsCard.css';

const StatisticsCard = ({ title, value, icon, color = 'blue', change, subtitle, onClick }) => (
  <div
    className={`stat-card stat-${color}`}
    onClick={onClick}
    style={{
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform .15s, box-shadow .15s',
    }}
    onMouseOver={e => {
      if (onClick) {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
      }
    }}
    onMouseOut={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '';
    }}
  >
    <div className="stat-top">
      <div className={`stat-icon-box stat-icon-${color}`}>{icon}</div>
      {change !== undefined && (
        <span className={`stat-change ${change >= 0 ? 'up' : 'down'}`}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
        </span>
      )}
    </div>
    <p className="stat-title">{title}</p>
    <h3 className="stat-value">{value}</h3>
    {subtitle && <p className="stat-sub">{subtitle}</p>}
  </div>
);

export default StatisticsCard;