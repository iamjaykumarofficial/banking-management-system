import 'react';

const StatisticsCard = ({ title, value, color }) => {
  return (
    <div className="col-md-4 mb-3">
      <div className={`card text-white bg-${color}`}>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text display-6">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;