import { useState, useRef, useCallback } from 'react';
import Graph, { focusNode, unselectAll } from './components/Graph';
import Sidebar from './components/Sidebar';
import Legend from './components/Legend';
import { consensusData } from './data/consensus';
import './styles.css';

export default function App() {
  const [selected, setSelected] = useState(null);
  const graphContainerRef = useRef(null);

  const handleSelect = useCallback((node) => {
    setSelected(node);
    if (!node) {
      unselectAll(graphContainerRef.current?.querySelector('#graph'));
    }
  }, []);

  const handleNavigate = useCallback((id) => {
    const node = consensusData.find((c) => c.id === id);
    if (node) {
      setSelected(node);
      focusNode(graphContainerRef.current?.querySelector('#graph'), id);
    }
  }, []);

  return (
    <>
      <div className="header">
        <h1>共识追溯图</h1>
        <p>点击卡片查看前因后果、原始上下文和自动记录的来源信息</p>
      </div>
      <div className="main">
        <div className="graph-container" ref={graphContainerRef}>
          <Graph onSelect={handleSelect} />
          <Legend />
        </div>
        <Sidebar selected={selected} onNavigate={handleNavigate} />
      </div>
    </>
  );
}
