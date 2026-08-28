// 领域模型：共识

export const chainConfig = {
  pay:   { background: '#1565c0', border: '#0d47a1', label: '支付超时链', badgeClass: 'chain-pay' },
  error: { background: '#c62828', border: '#8e0000', label: '异常提示链', badgeClass: 'chain-error' },
};

export class Consensus {
  constructor({ id, chain, title, content, time, participants, source, context, causes, effects }) {
    this.id = id;
    this.chain = chain;
    this.title = title;
    this.content = content;
    this.time = time;
    this.participants = participants;
    this.source = source;       // { type, channel, link }
    this.context = context;     // [{ author, time, text }]
    this.causes = causes;       // string[]
    this.effects = effects;     // string[]
  }

  /** 根因节点：无前因 */
  get isRoot() {
    return this.causes.length === 0;
  }

  /** 终节点：无后果 */
  get isTerminal() {
    return this.effects.length === 0;
  }

  /** 链的可视化配置 */
  get chainStyle() {
    return chainConfig[this.chain] ?? null;
  }

  /** 来源摘要：如 "飞书工单 · 客服系统" */
  get sourceLabel() {
    return `${this.source.type} · ${this.source.channel}`;
  }

  /** 参与者文本 */
  get participantsText() {
    return this.participants.join('、');
  }
}

/**
 * 从 JSON 数组构建共识实例列表
 * @param {object[]} raw
 * @returns {Consensus[]}
 */
export function buildConsensusList(raw) {
  return raw.map((item) => new Consensus(item));
}

/**
 * 按 id 查找共识
 * @param {Consensus[]} list
 * @param {string} id
 * @returns {Consensus|undefined}
 */
export function findById(list, id) {
  return list.find((c) => c.id === id);
}
