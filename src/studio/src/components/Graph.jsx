import { useEffect, useRef, useCallback } from 'react';
import { Network } from 'vis-network';
import { DataSet } from 'vis-network/standalone';
import { consensusData, chainColors } from '../data/consensus';

function buildNodes() {
  return new DataSet(
    consensusData.map((c) => {
      const color = chainColors[c.chain];
      const isRoot = c.causes.length === 0;
      return {
        id: c.id,
        label: c.title,
        color: { background: color.background, border: color.border },
        shape: 'box',
        font: { color: '#fff', size: 13 },
        margin: { top: 10, right: 15, bottom: 10, left: 15 },
        borderWidth: isRoot ? 3 : 2,
        borderWidthSelected: 3,
        shapeProperties: { borderDashes: isRoot ? [5, 3] : false },
        shadow: true,
      };
    }),
  );
}

function buildEdges() {
  const edges = [];
  for (const c of consensusData) {
    for (const targetId of c.effects) {
      const target = consensusData.find((n) => n.id === targetId);
      const sameChain = target && target.chain === c.chain;
      edges.push({
        id: `${c.id}-${targetId}`,
        from: c.id,
        to: targetId,
        arrows: 'to',
        color: { color: sameChain ? chainColors[c.chain].border : '#999', highlight: '#333', hover: '#333' },
        width: 2,
        smooth: sameChain ? false : { type: 'curvedCW', roundness: 0.2 },
      });
    }
  }
  return new DataSet(edges);
}

export default function Graph({ onSelect }) {
  const containerRef = useRef(null);
  const networkRef = useRef(null);

  // 把 focus/select 方法暴露给父组件
  const exposeApi = useCallback(
    (network) => {
      networkRef.current = network;
      // 挂到 DOM 方便父组件调用（简单方案）
      containerRef.current.__network = network;
    },
    [],
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const nodes = buildNodes();
    const edges = buildEdges();
    const network = new Network(
      containerRef.current,
      { nodes, edges },
      {
        layout: {
          hierarchical: { direction: 'LR', sortMethod: 'directed', levelSeparation: 250, nodeSpacing: 150 },
        },
        physics: { enabled: false },
        interaction: { dragNodes: true, dragView: true, zoomView: true },
      },
    );

    exposeApi(network);

    network.on('click', (params) => {
      if (params.nodes.length > 0) {
        const nodeId = params.nodes[0];
        const consensus = consensusData.find((c) => c.id === nodeId);
        if (consensus) onSelect(consensus);
      } else {
        onSelect(null);
      }
    });

    return () => network.destroy();
  }, [onSelect, exposeApi]);

  return <div ref={containerRef} id="graph" />;
}

// 供父组件调用的辅助函数
export function focusNode(container, id) {
  const network = container?.__network;
  if (!network) return;
  network.selectNodes([id]);
  network.focus(id, { scale: 1.2, animation: { duration: 500, easingFunction: 'easeInOutQuad' } });
}

export function unselectAll(container) {
  const network = container?.__network;
  if (!network) return;
  network.unselectAll();
}
