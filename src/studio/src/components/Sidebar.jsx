import { chainColors, consensusData } from '../data/consensus';

function findNode(id) {
  return consensusData.find((c) => c.id === id);
}

export default function Sidebar({ selected, onNavigate }) {
  if (!selected) {
    return (
      <div className="sidebar">
        <div className="detail-card show">
          <div className="empty-state">
            <p>👈 点击卡片查看详情</p>
            <p style={{ fontSize: 12, marginTop: 8 }}>可追溯前因后果与原始上下文</p>
          </div>
        </div>
      </div>
    );
  }

  const color = chainColors[selected.chain];

  return (
    <div className="sidebar">
      <div className="detail-card show">
        <span className={`chain-badge ${color.badgeClass}`}>{color.label}</span>
        <div className="detail-time">{selected.time}</div>
        <div className="detail-title">{selected.title}</div>
        <div className="detail-content">{selected.content}</div>
        <div className="detail-meta">👥 {selected.participants.join('、')}</div>

        {/* 来源（自动记录） */}
        <div className="source-block">
          <div className="source-label">📌 来源（自动记录）</div>
          <div className="source-type">{selected.source.type} · {selected.source.channel}</div>
          <a className="source-link" href={selected.source.link}>查看原始消息 →</a>
        </div>

        {/* 原始上下文 */}
        <div className="context-block">
          <div className="context-label">💬 原始讨论</div>
          {selected.context.map((msg, i) => (
            <div className="context-msg" key={i}>
              <span className="msg-author">{msg.author}</span>
              <span className="msg-time">{msg.time}</span>
              <div className="msg-text">{msg.text}</div>
            </div>
          ))}
        </div>

        {/* 前因 */}
        <div className="detail-section">
          <div className="detail-section-title">📎 前因</div>
          {selected.causes.length > 0 ? (
            selected.causes.map((id) => {
              const item = findNode(id);
              return item ? (
                <div className="related-item" key={id} onClick={() => onNavigate(id)}>
                  <div className="name">{item.title}</div>
                  <div className="time">{item.time}</div>
                </div>
              ) : null;
            })
          ) : (
            <p style={{ color: '#999', fontSize: 13 }}>无（根因节点）</p>
          )}
        </div>

        {/* 后果 */}
        <div className="detail-section">
          <div className="detail-section-title">📋 后果</div>
          {selected.effects.length > 0 ? (
            selected.effects.map((id) => {
              const item = findNode(id);
              return item ? (
                <div className="related-item" key={id} onClick={() => onNavigate(id)}>
                  <div className="name">{item.title}</div>
                  <div className="time">{item.time}</div>
                </div>
              ) : null;
            })
          ) : (
            <p style={{ color: '#999', fontSize: 13 }}>无（终节点）</p>
          )}
        </div>
      </div>
    </div>
  );
}
