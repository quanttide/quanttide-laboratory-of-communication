import { chainColors } from '../data/consensus';

export default function Legend() {
  return (
    <div className="legend">
      <div className="legend-title">图例</div>
      {Object.entries(chainColors).map(([key, { label }]) => (
        <div className="legend-item" key={key}>
          <div className={`legend-dot ${key}`} />
          <span>{label}</span>
        </div>
      ))}
      <div className="legend-item">
        <div className="legend-dot root-mark" />
        <span>根因节点（虚线边框）</span>
      </div>
      <div className="legend-item">
        <div className="legend-line" />
        <span>导致</span>
      </div>
    </div>
  );
}
