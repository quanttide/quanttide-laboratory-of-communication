import { useEffect, useRef, useCallback } from 'react';
import { Network } from 'vis-network';
import { DataSet } from 'vis-network/standalone';
import { findById } from '../data';

function buildNodes(consensusList) {
  return new DataSet(
    consensusList.map((c) => {
      const style = c.chainStyle;
      return {
        id: c.id,
        label: c.title,
        color: { background: style.background, border: style.border },
        shape: 'box',
        font: { color: '#fff', size: 13 },
        margin: { top: 10, right: 15, bottom: 10, left: 15 },
        borderWidth: c.isRoot ? 3 : 2,
        borderWidthSelected: 3,
        shapeProperties: { borderDashes: c.isRoot ? [5, 3] : false },
        shadow: true,
      };
    }),
  );
}

function buildEdges(consensusList) {
  const edges = [];
  for (const c of consensusList) {
    for (const targetId of c.effects) {
      const target = findById(consensusList, targetId);
      const sameChain = target && target.chain === c.chain;
      edges.push({
        id: `${c.id}-${targetId}`,
        from: c.id,
        to: targetId,
        arrows: 'to',
        color: { color: sameChain ? c.chainStyle.border : '#999', highlight: '#333', hover: '#333' },
        width: 2,
        smooth: sameChain ? false : { type: 'curvedCW', roundness: 0.2 },
      });
    }
  }
  return new DataSet(edges);
}

export default function Graph({ consensusList, onSelect }) {
  const containerRef = useRef(null);

  const exposeApi = useCallback((network) => {
    containerRef.current.__network = network;
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const nodes = buildNodes(consensusList);
    const edges = buildEdges(consensusList);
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
        const consensus = findById(consensusList, params.nodes[0]);
        if (consensus) onSelect(consensus);
      } else {
        onSelect(null);
      }
    });

    return () => network.destroy();
  }, [consensusList, onSelect, exposeApi]);

  return <div ref={containerRef} id="graph" />;
}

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
