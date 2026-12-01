import { resolveUiLocale, t } from './i18n.js';
import { readService, watchThemeConfig } from './service-utils.js';
import { retainStyle } from './style-manager.js';

const STYLE_ID = 'ti-message-actions';
const BTN_ATTR = 'data-ti-msg-action';
const EDITOR_ATTR = 'data-ti-msg-editor';
const HIDDEN_ATTR = 'data-ti-editing-hidden';
const TOAST_ATTR = 'data-ti-msg-toast';

const SVG_NS = 'http://www.w3.org/2000/svg';

const ACTION_ICON_PATHS = Object.freeze({
  edit: [
    'M12 20h9',
    'M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5Z',
  ],
  retract: [
    'M9 14 4 9l5-5',
    'M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  ],
  rerun: [
    'M20 10a8 8 0 0 0-14-5L3 8',
    'M3 3v5h5',
    'M4 14a8 8 0 0 0 14 5l3-3',
    'M21 21v-5h-5',
  ],
  delete: [
    'M3 6h18',
    'M8 6V4h8v2',
    'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
    'M10 11v6',
    'M14 11v6',
  ],
});

const MESSAGE_ACTIONS_CSS = `
[${BTN_ATTR}]{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;margin:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,rgba(100,116,139,.82));cursor:pointer;flex:none;transition:background-color 120ms ease,color 120ms ease,opacity 120ms ease}
[${BTN_ATTR}]:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,inherit)}
[${BTN_ATTR}="delete"]:hover:not(:disabled){color:var(--dsw-alias-state-error-primary,#dc2626);background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 10%,transparent)}
[${BTN_ATTR}]:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));outline-offset:1px}
[${BTN_ATTR}]:disabled{opacity:.38;cursor:not-allowed}
[${BTN_ATTR}] svg{width:14px;height:14px;display:block;pointer-events:none}
[${HIDDEN_ATTR}="true"]{display:none!important}
[data-ti-msg-editing="true"] [data-clock]{opacity:1}
[${EDITOR_ATTR}]{display:flex;flex-direction:column;gap:8px;width:min(680px,100%);min-width:min(360px,100%);box-sizing:border-box;padding:10px 12px;border:1.5px solid color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 58%,var(--dsw-alias-border-l2,#cbd5e1));border-radius:14px;background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary,#0f172a);box-shadow:0 6px 20px rgba(15,23,42,.08);font:inherit}
body[data-ds-dark-theme] [${EDITOR_ATTR}],[data-ds-dark-theme] [${EDITOR_ATTR}]{background:var(--dsw-alias-bg-layer-2,#262628);color:var(--dsw-alias-label-primary,#f1f5f9);box-shadow:0 8px 24px rgba(0,0,0,.38)}
.ti-edit-textarea{width:100%;min-height:64px;max-height:360px;box-sizing:border-box;resize:vertical;padding:4px 2px;border:0;outline:none;background:transparent;color:inherit;font:inherit;font-size:14px;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.ti-edit-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.16))}
.ti-edit-hint{font-size:11.5px;color:var(--dsw-alias-label-tertiary,#64748b);user-select:none}
.ti-edit-actions{display:flex;align-items:center;gap:6px;margin-left:auto}
.ti-edit-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:28px;padding:0 11px;border:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.24));border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,inherit);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease,opacity 120ms ease}
.ti-edit-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,inherit)}
.ti-edit-btn:disabled{opacity:.48;cursor:not-allowed}
.ti-edit-btn-primary{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));color:#ffffff}
.ti-edit-btn-primary:hover:not(:disabled){filter:brightness(1.06);color:#ffffff;background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe))}
[${TOAST_ATTR}]{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;max-width:min(480px,calc(100vw - 32px));padding:9px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.22));background:var(--dsw-alias-bg-layer-2,#1f2329);color:var(--dsw-alias-label-primary,#f8fafc);font-size:12.5px;line-height:1.45;font-weight:500;box-shadow:0 10px 28px rgba(0,0,0,.22);pointer-events:none;transition:opacity 180ms ease}
[${TOAST_ATTR}][data-level="error"]{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 45%,transparent);color:var(--dsw-alias-state-error-primary,#dc2626)}
`;

export function extractUserMessageContent(content) {
  if (!Array.isArray(content)) {
    return { text: '', hasAttachments: false };
  }
  const texts = [];
  let hasAttachments = false;
  for (const block of content) {
    if (!block || typeof block !== 'object') continue;
    if (block.type === 'text' && typeof block.text === 'string') {
      texts.push(block.text);
    } else {
      hasAttachments = true;
    }
  }
  return { text: texts.join(''), hasAttachments };
}

function getNodeFromCollection(nodes, key) {
  if (!nodes || key == null) return undefined;
  if (typeof nodes.get === 'function') {
    const direct = nodes.get(key);
    if (direct !== undefined) return direct;
  }
  if (typeof nodes.values === 'function') {
    for (const item of nodes.values()) {
      if (item?.key === key) return item;
    }
  }
  return nodes[key];
}

function listAllNodes(snapshot) {
  if (!snapshot?.nodes) return [];
  if (Array.isArray(snapshot.order)) {
    const ordered = [];
    for (const key of snapshot.order) {
      const node = getNodeFromCollection(snapshot.nodes, key);
      if (node) ordered.push(node);
    }
    if (ordered.length > 0) return ordered;
  }
  if (typeof snapshot.nodes.values === 'function') {
    return [...snapshot.nodes.values()];
  }
  return Object.values(snapshot.nodes);
}

function readEventEntries(binding) {
  const snap = binding?.eventSource?.getSnapshot?.();
  if (!snap) return [];
  if (Array.isArray(snap.entries)) return snap.entries;
  if (Array.isArray(snap.events)) {
    return snap.events.map(event => ({ event }));
  }
  return [];
}

function isTurnRunningFromEntries(entries) {
  let openTurns = 0;
  for (const entry of entries) {
    const event = entry?.event ?? entry;
    if (!event) continue;
    if (event.type === 'turn/start') openTurns += 1;
    else if (event.type === 'turn/end') openTurns = Math.max(0, openTurns - 1);
  }
  return openTurns > 0;
}

/**
 * Compute how to branch cleanly immediately before a target user/steering message.
 * - For steering messages: cut at `userSeq - 1` to preserve earlier steps in the turn.
 * - For turn-opening user messages (Turn 2+): cut at the latest `turn/end` strictly before `userSeq`
 *   so the forked session ends cleanly on the previous completed turn with zero synthetic fork closers.
 * - For Turn 1 (no preceding `turn/end`): prefer a fresh blank session in the same workspace when available;
 *   otherwise fall back to `userSeq - 1` if `userSeq > 0`.
 */
export function computeForkPlan({ userSeq, kind = 'user', entries = [], workspaceId = null }) {
  if (!Number.isInteger(userSeq) || userSeq < 0) {
    return { kind: 'unavailable', reason: 'invalid-seq' };
  }
  if (kind === 'steering') {
    if (userSeq > 0) return { kind: 'fork', atSeq: userSeq - 1 };
    return workspaceId
      ? { kind: 'fresh-session', workspaceId }
      : { kind: 'unavailable', reason: 'first-event' };
  }

  let prevTurnEndSeq = -1;
  let hasTurnEvents = false;
  for (const entry of entries) {
    const event = entry?.event ?? entry;
    if (!event || typeof event.seq !== 'number') continue;
    if (event.type === 'turn/start' || event.type === 'turn/end') hasTurnEvents = true;
    if (event.type === 'turn/end' && event.seq < userSeq && event.seq > prevTurnEndSeq) {
      prevTurnEndSeq = event.seq;
    }
  }

  if (prevTurnEndSeq >= 0) {
    return { kind: 'fork', atSeq: prevTurnEndSeq };
  }

  if (workspaceId && (hasTurnEvents || userSeq === 0)) {
    return { kind: 'fresh-session', workspaceId };
  }

  if (userSeq > 0) {
    return { kind: 'fork', atSeq: userSeq - 1 };
  }

  return workspaceId
    ? { kind: 'fresh-session', workspaceId }
    : { kind: 'unavailable', reason: 'first-event' };
}

function findWorkspaceIdForSession(ctx, sessionId) {
  const workspaces = readService(ctx, 'workspaces');
  const items = workspaces?.list?.getSnapshot?.()?.items;
  if (!Array.isArray(items)) return null;
  for (const item of items) {
    if (Array.isArray(item?.sessionIds) && item.sessionIds.includes(sessionId)) {
      return item.workspaceId ?? null;
    }
  }
  return null;
}

function snapshotHasNodes(snap) {
  if (!snap?.nodes) return false;
  if (typeof snap.nodes.size === 'number') return snap.nodes.size > 0;
  if (Array.isArray(snap.order)) return snap.order.length > 0;
  return Object.keys(snap.nodes).length > 0;
}

function readChatSnapshot(ctx, binding, sessionId) {
  const uiConversation = readService(ctx, 'uiConversation');
  if (!uiConversation || typeof uiConversation.binding !== 'function') return null;
  let fallback = null;
  // Support both DSH signatures observed across packages: binding(sessionId) and binding(sessionBinding).
  for (const arg of [sessionId, binding]) {
    if (!arg) continue;
    try {
      const snap = uiConversation.binding(arg)?.target?.('chat')?.getSnapshot?.() ?? null;
      if (snap) {
        if (snapshotHasNodes(snap)) return snap;
        if (!fallback) fallback = snap;
      }
    } catch {
      // Try alternate signature.
    }
  }
  return fallback;
}

function resolveDomOrCurrentSessionId(ctx, seatEl) {
  const container = typeof seatEl?.closest === 'function'
    ? seatEl.closest('[data-conversation-session]')
    : null;
  const fromDom = container?.getAttribute?.('data-conversation-session');
  if (typeof fromDom === 'string' && fromDom) return fromDom;
  const fromUiSession = readService(ctx, 'uiSession')?.current?.value?.key;
  if (typeof fromUiSession === 'string' && fromUiSession) return fromUiSession;
  return null;
}

function resolveCandidateSessions(ctx, preferredSessionId = null) {
  const sessions = readService(ctx, 'sessions');
  if (!sessions) return [];
  const list = sessions.list?.getSnapshot?.();
  const ids = Array.isArray(list?.ids)
    ? [...list.ids]
    : (list?.byId ? Object.keys(list.byId) : []);
  const byId = list?.byId ?? {};

  if (preferredSessionId && !ids.includes(preferredSessionId)) {
    ids.unshift(preferredSessionId);
  }

  const scored = [];
  for (const id of ids) {
    const row = byId[id];
    const binding = sessions.binding?.(id);
    if (!binding) continue;
    const preferred = id === preferredSessionId ? 1 : 0;
    const mainCount = Number(row?.retainedBy?.main ?? 0);
    const updatedAt = Number(row?.updatedAt ?? 0);
    scored.push({ sessionId: id, row, binding, preferred, mainCount, updatedAt });
  }
  scored.sort((a, b) => {
    if (a.preferred !== b.preferred) return b.preferred - a.preferred;
    if (a.mainCount !== b.mainCount) return b.mainCount - a.mainCount;
    return b.updatedAt - a.updatedAt;
  });
  return scored;
}

function findTurnUserEventFromEntries(entries, turnNumber) {
  if (!Number.isInteger(turnNumber)) return null;
  let currentTurn = null;
  for (const entry of entries) {
    const event = entry?.event ?? entry;
    if (!event) continue;
    if (event.type === 'turn/start' && typeof event.data?.turn === 'number') {
      currentTurn = event.data.turn;
      continue;
    }
    if (event.type === 'turn/end' && event.data?.turn === currentTurn) {
      currentTurn = null;
      continue;
    }
    if (currentTurn === turnNumber && event.type === 'user/message' && event.data?.source?.kind === 'user') {
      return event;
    }
  }
  return null;
}

export function resolveRowMetadata(ctx, seatEl) {
  if (!seatEl) return null;
  const flowKind = seatEl.getAttribute?.('data-chat-flow-kind');
  const nodeKey = seatEl.getAttribute?.('data-chat-node-key');
  const rawTurn = seatEl.getAttribute?.('data-chat-turn');
  const turnNum = rawTurn !== null && rawTurn !== '' && Number.isFinite(Number(rawTurn))
    ? Number(rawTurn)
    : null;

  const preferredSessionId = resolveDomOrCurrentSessionId(ctx, seatEl);
  const candidates = resolveCandidateSessions(ctx, preferredSessionId);
  if (candidates.length === 0) return null;

  const pickSession = () => {
    if (nodeKey) {
      for (const candidate of candidates) {
        const snap = readChatSnapshot(ctx, candidate.binding, candidate.sessionId);
        if (getNodeFromCollection(snap?.nodes, nodeKey)) {
          return { ...candidate, snapshot: snap };
        }
      }
    }
    const primary = candidates[0];
    return { ...primary, snapshot: readChatSnapshot(ctx, primary.binding, primary.sessionId) };
  };

  const selected = pickSession();
  if (!selected) return null;
  const { sessionId, row, binding, snapshot } = selected;
  const entries = readEventEntries(binding);
  const timelineTurn = turnNum !== null ? snapshot?.timeline?.turns?.get?.(turnNum) : undefined;
  const turnOpen = timelineTurn !== undefined && timelineTurn.end === undefined;
  const running = Boolean(row?.running) || turnOpen || isTurnRunningFromEntries(entries);
  const workspaceId = findWorkspaceIdForSession(ctx, sessionId);

  if (flowKind === 'user' || flowKind === 'steering') {
    let node = getNodeFromCollection(snapshot?.nodes, nodeKey);
    if (!node && turnNum !== null) {
      const ev = findTurnUserEventFromEntries(entries, turnNum);
      if (ev) {
        node = {
          kind: flowKind,
          data: {
            seq: ev.seq,
            content: ev.data?.content ?? [],
          },
        };
      }
    }
    const seq = node?.data?.seq ?? node?.seq;
    if (!Number.isInteger(seq)) return null;
    const { text, hasAttachments } = extractUserMessageContent(node?.data?.content);
    const plan = computeForkPlan({ userSeq: seq, kind: node?.kind ?? flowKind, entries, workspaceId });
    return {
      sessionId,
      binding,
      rowKind: flowKind,
      nodeKind: node?.kind ?? flowKind,
      turn: turnNum,
      userSeq: seq,
      text,
      hasAttachments,
      running,
      plan,
    };
  }

  if (flowKind === 'turn-tail') {
    const tailEl = seatEl.querySelector?.('[data-turn-tail]');
    const tailTurnRaw = tailEl?.getAttribute?.('data-turn-tail') ?? rawTurn;
    const effectiveTurn = tailTurnRaw !== null && tailTurnRaw !== '' && Number.isFinite(Number(tailTurnRaw))
      ? Number(tailTurnRaw)
      : turnNum;

    let userSeq = null;
    let content = null;
    let nodeKind = 'user';

    if (effectiveTurn !== null) {
      const ev = findTurnUserEventFromEntries(entries, effectiveTurn);
      if (ev) {
        userSeq = ev.seq;
        content = ev.data?.content ?? [];
      }
    }

    if (userSeq === null && effectiveTurn !== null && typeof seatEl.ownerDocument?.querySelector === 'function') {
      const userSeat = seatEl.ownerDocument.querySelector(
        `[data-chat-flow-kind="user"][data-chat-turn="${effectiveTurn}"]`,
      );
      const userKey = userSeat?.getAttribute?.('data-chat-node-key');
      const userNode = getNodeFromCollection(snapshot?.nodes, userKey);
      if (userNode && Number.isInteger(userNode?.data?.seq ?? userNode?.seq)) {
        userSeq = userNode.data?.seq ?? userNode.seq;
        content = userNode.data?.content ?? [];
        nodeKind = userNode.kind ?? 'user';
      }
    }

    if (userSeq === null && snapshot) {
      const allNodes = listAllNodes(snapshot);
      const tailIndex = allNodes.findIndex(n => n?.key === nodeKey || (n?.kind === 'turn-tail' && n?.data?.turn === effectiveTurn));
      if (tailIndex > 0) {
        for (let i = tailIndex - 1; i >= 0; i -= 1) {
          const prev = allNodes[i];
          if (prev?.kind === 'user' && Number.isInteger(prev?.data?.seq ?? prev?.seq)) {
            userSeq = prev.data?.seq ?? prev.seq;
            content = prev.data?.content ?? [];
            nodeKind = 'user';
            break;
          }
        }
      }
    }

    if (!Number.isInteger(userSeq)) return null;
    const { text, hasAttachments } = extractUserMessageContent(content);
    const plan = computeForkPlan({ userSeq, kind: nodeKind, entries, workspaceId });
    return {
      sessionId,
      binding,
      rowKind: 'turn-tail',
      nodeKind,
      turn: effectiveTurn,
      userSeq,
      text,
      hasAttachments,
      running,
      plan,
    };
  }

  return null;
}

function createIconSvg(doc, iconName) {
  const svg = doc.createElementNS
    ? doc.createElementNS(SVG_NS, 'svg')
    : doc.createElement('svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const paths = ACTION_ICON_PATHS[iconName] ?? [];
  for (const d of paths) {
    const path = doc.createElementNS
      ? doc.createElementNS(SVG_NS, 'path')
      : doc.createElement('path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  }
  return svg;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function normalizeModelSelection(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const provider = typeof raw.provider === 'string' ? raw.provider.trim() : '';
  const model = typeof raw.model === 'string' ? raw.model.trim() : '';
  if (!provider || !model) return null;
  const reasoningEffort = typeof raw.reasoningEffort === 'string' && raw.reasoningEffort.trim()
    ? raw.reasoningEffort.trim()
    : undefined;
  return reasoningEffort === undefined
    ? { provider, model }
    : { provider, model, reasoningEffort };
}

export function sameModelSelection(left, right) {
  const a = normalizeModelSelection(left);
  const b = normalizeModelSelection(right);
  if (!a || !b) return false;
  return a.provider === b.provider
    && a.model === b.model
    && (a.reasoningEffort ?? undefined) === (b.reasoningEffort ?? undefined);
}

function findServiceInScopes(scopes, name) {
  if (!Array.isArray(scopes)) return readService(scopes, name);
  for (const scope of scopes) {
    if (!scope) continue;
    const svc = readService(scope, name);
    if (svc) return svc;
  }
  return undefined;
}

function readProjectedModelSelection(binding) {
  try {
    const face = binding?.session?.projections?.faceOf?.('modelSelection');
    const snap = face?.getSnapshot?.();
    if (!snap || typeof snap !== 'object') return null;
    return normalizeModelSelection(snap.next ?? snap.pending ?? snap.lastUsed);
  } catch {
    return null;
  }
}

function readEntriesModelSelection(binding) {
  try {
    const entries = binding?.session?.getSnapshot?.()?.entries;
    if (!Array.isArray(entries) || entries.length === 0) return null;
    for (let i = entries.length - 1; i >= 0; i -= 1) {
      const entry = entries[i];
      if (!entry || typeof entry !== 'object') continue;
      if (entry.type === 'model/selection') {
        const sel = normalizeModelSelection(entry.data);
        if (sel) return sel;
      } else if (entry.type === 'request/header') {
        const header = entry.data?.header;
        const cfg = header?.config;
        if (cfg && typeof cfg === 'object') {
          const defaultedEffort = header?.adapterDefaults?.reasoningEffort === true;
          const sel = normalizeModelSelection({
            provider: cfg.provider,
            model: cfg.model,
            ...(defaultedEffort ? {} : { reasoningEffort: cfg.reasoningEffort }),
          });
          if (sel) return sel;
        }
      }
    }
  } catch {
    // Ignore unreadable entry lists.
  }
  return null;
}

export function readSessionModelSelection(scopes, sessionId, bindingOverride) {
  const scopeList = Array.isArray(scopes) ? scopes : [scopes];
  const modelDirectories = findServiceInScopes(scopeList, 'modelDirectories');
  if (sessionId && typeof modelDirectories?.directoryFor === 'function') {
    try {
      const dir = modelDirectories.directoryFor(sessionId);
      const snap = dir?.store?.getSnapshot?.();
      const pending = normalizeModelSelection(snap?.pending);
      if (pending) return pending;
      const current = normalizeModelSelection(snap?.current);
      if (current) return current;
    } catch {
      // Fall through to durable projection / entries.
    }
  }

  const sessions = findServiceInScopes(scopeList, 'sessions');
  const binding = bindingOverride ?? (sessionId ? sessions?.binding?.(sessionId) : null);
  const projected = readProjectedModelSelection(binding);
  if (projected) return projected;
  return readEntriesModelSelection(binding);
}

export async function inheritSessionModelSelection(scopes, childId, selection, childBinding) {
  const normalized = normalizeModelSelection(selection);
  if (!childId || !normalized) return false;

  const scopeList = Array.isArray(scopes) ? scopes : [scopes];
  const sessions = findServiceInScopes(scopeList, 'sessions');
  try {
    if (typeof sessions?.subagentAddress === 'function' && sessions.subagentAddress(childId) !== undefined) {
      return false;
    }
  } catch {
    // Continue if subagent check is unavailable.
  }

  const binding = childBinding ?? sessions?.binding?.(childId);
  const childProjected = readProjectedModelSelection(binding);
  if (childProjected && sameModelSelection(childProjected, normalized)) {
    return true;
  }

  const modelDirectories = findServiceInScopes(scopeList, 'modelDirectories');
  if (typeof modelDirectories?.directoryFor === 'function') {
    try {
      const dir = modelDirectories.directoryFor(childId);
      if (typeof dir?.select === 'function') {
        const res = await dir.select(normalized);
        return res === undefined || res?.ok !== false;
      }
    } catch {
      // Fall through to direct remote.session.selectModel fallback.
    }
  }

  const remote = findServiceInScopes(scopeList, 'remote');
  if (typeof remote?.session?.selectModel === 'function') {
    try {
      const res = await remote.session.selectModel({
        sessionId: childId,
        provider: normalized.provider,
        model: normalized.model,
        ...(normalized.reasoningEffort === undefined
          ? {}
          : { reasoningEffort: normalized.reasoningEffort }),
      });
      return res === undefined || res?.ok !== false;
    } catch {
      return false;
    }
  }

  return false;
}

async function waitForSessionInput(ctx, sessionId, timeoutMs = 4000) {
  const sessions = readService(ctx, 'sessions');
  if (!sessions) return null;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() <= deadline) {
    const binding = sessions.binding?.(sessionId);
    if (binding?.ctx) {
      const conversation = readService(binding.ctx, 'conversation') ?? readService(ctx, 'conversation');
      if (typeof conversation?.input?.for === 'function') {
        try {
          const input = conversation.input.for(binding.ctx);
          if (input) return { binding, input };
        } catch {
          // Retry until session scope binds.
        }
      }
    }
    await sleep(50);
  }
  return null;
}

async function applyDraftAndAction(input, action, text) {
  const targetText = typeof text === 'string' ? text : '';
  if (action === 'delete') {
    if (typeof input.setDraft === 'function') input.setDraft('');
    if (typeof input.focus === 'function') input.focus();
    return;
  }

  if (typeof input.setDraft === 'function') {
    input.setDraft(targetText);
  }

  if (action === 'retract') {
    await sleep(25);
    if (typeof input.focus === 'function') input.focus();
    return;
  }

  // Wait briefly so Lexical / input state reflects the new draft before submitting.
  if (typeof input.state?.getSnapshot === 'function') {
    const syncDeadline = Date.now() + 300;
    const expected = targetText.trim();
    while (Date.now() <= syncDeadline) {
      const current = input.state.getSnapshot()?.draft;
      if (typeof current === 'string' && current.trim() === expected) break;
      await sleep(20);
    }
  } else {
    await sleep(25);
  }

  if (typeof input.actions?.submit === 'function') {
    input.actions.submit();
  } else if (typeof input.submit === 'function') {
    input.submit('queue');
  }
}

export function mountMessageActions(ctx, docOverride) {
  const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
  if (!doc) return;

  let serviceCtx = ctx;
  let modelServiceCtx = null;
  let remoteServiceCtx = null;
  let enabled = true;
  let disposed = false;
  let inFlight = false;
  let releaseStyle = null;
  let observer = null;
  let listUnsub = null;
  let rafId = null;
  let activeEditor = null;
  let toastTimer = null;
  let toastEl = null;

  const showNotice = (level, text, bindingOverride) => {
    try {
      const conversation = readService(bindingOverride?.ctx, 'conversation')
        ?? readService(serviceCtx, 'conversation')
        ?? readService(ctx, 'conversation');
      if (bindingOverride?.ctx && typeof conversation?.input?.for === 'function') {
        const input = conversation.input.for(bindingOverride.ctx);
        if (typeof input?.notify === 'function') {
          input.notify(level, text);
        }
      }
    } catch {
      // Fall through to floating toast.
    }

    if (!doc.body) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (!toastEl || !toastEl.isConnected) {
      toastEl = doc.createElement('div');
      toastEl.setAttribute(TOAST_ATTR, 'true');
      toastEl.setAttribute('role', 'status');
      doc.body.appendChild(toastEl);
    }
    toastEl.setAttribute('data-level', level);
    toastEl.textContent = text;
    toastTimer = setTimeout(() => {
      toastEl?.remove?.();
      toastEl = null;
      toastTimer = null;
    }, 3200);
  };

  const closeActiveEditor = () => {
    if (!activeEditor) return;
    const { seatEl, editorEl, bubbleEl } = activeEditor;
    activeEditor = null;
    editorEl?.remove?.();
    seatEl?.removeAttribute?.('data-ti-msg-editing');
    if (bubbleEl) {
      bubbleEl.removeAttribute(HIDDEN_ATTR);
    }
  };

  const executeTurnBranch = async (meta, action, overrideText) => {
    const locale = resolveUiLocale(serviceCtx, doc);
    if (inFlight) return false;
    if (!meta) return false;
    if (meta.running) {
      showNotice('error', t(locale, 'msgActionRunningGuard'), meta.binding);
      return false;
    }
    if (action !== 'delete' && meta.hasAttachments) {
      showNotice('error', t(locale, 'msgActionAttachmentGuard'), meta.binding);
      return false;
    }
    const targetText = overrideText !== undefined ? overrideText : meta.text;
    if (action !== 'delete' && !String(targetText ?? '').trim()) {
      showNotice('error', t(locale, 'msgActionEmptyGuard'), meta.binding);
      return false;
    }
    if (meta.plan?.kind === 'unavailable') {
      showNotice('error', t(locale, 'msgActionUnavailable'), meta.binding);
      return false;
    }

    const sessions = readService(serviceCtx, 'sessions') ?? readService(ctx, 'sessions');
    const uiWorkspace = readService(serviceCtx, 'uiWorkspace') ?? readService(ctx, 'uiWorkspace');
    if (!sessions || !uiWorkspace) {
      showNotice('error', t(locale, 'msgActionUnavailable'), meta.binding);
      return false;
    }

    const sourceBinding = sessions.binding?.(meta.sessionId) ?? meta.binding;
    const inheritedModel = readSessionModelSelection(
      [sourceBinding?.ctx, modelServiceCtx, serviceCtx, ctx],
      meta.sessionId,
      sourceBinding,
    );

    inFlight = true;
    try {
      let childId = null;
      if (meta.plan.kind === 'fresh-session') {
        if (typeof uiWorkspace.connectWorkspace === 'function') {
          childId = await uiWorkspace.connectWorkspace(meta.plan.workspaceId);
        } else if (meta.userSeq > 0 && typeof sessions.fork === 'function') {
          childId = await sessions.fork({
            sessionId: meta.sessionId,
            atSeq: meta.userSeq - 1,
            increaseTitle: true,
          });
        } else {
          showNotice('error', t(locale, 'msgActionUnavailable'), meta.binding);
          return false;
        }
      } else {
        childId = await sessions.fork({
          sessionId: meta.sessionId,
          atSeq: meta.plan.atSeq,
          increaseTitle: true,
        });
      }

      if (!childId) {
        showNotice('error', t(locale, 'msgActionFailed'), meta.binding);
        return false;
      }

      uiWorkspace.openSession(childId);
      const ready = await waitForSessionInput(serviceCtx, childId);
      if (!ready) {
        showNotice('error', t(locale, 'msgActionFailed'));
        return false;
      }

      if (inheritedModel) {
        await inheritSessionModelSelection(
          [ready.binding?.ctx, modelServiceCtx, remoteServiceCtx, serviceCtx, ctx],
          childId,
          inheritedModel,
          ready.binding,
        );
      }

      await applyDraftAndAction(ready.input, action, targetText);
      const doneKey = action === 'edit'
        ? 'msgActionEditDone'
        : action === 'retract'
          ? 'msgActionRetractDone'
          : action === 'rerun'
            ? 'msgActionRerunDone'
            : 'msgActionDeleteDone';
      showNotice('info', t(locale, doneKey), ready.binding);
      return true;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error ?? '');
      showNotice('error', reason ? `${t(locale, 'msgActionFailed')} (${reason})` : t(locale, 'msgActionFailed'), meta.binding);
      return false;
    } finally {
      inFlight = false;
    }
  };

  const openInlineEditor = seatEl => {
    const locale = resolveUiLocale(serviceCtx, doc);
    const meta = resolveRowMetadata(serviceCtx, seatEl);
    if (!meta) {
      showNotice('error', t(locale, 'msgActionUnavailable'));
      return;
    }
    if (meta.running) {
      showNotice('error', t(locale, 'msgActionRunningGuard'), meta.binding);
      return;
    }
    if (meta.hasAttachments) {
      showNotice('error', t(locale, 'msgActionAttachmentGuard'), meta.binding);
      return;
    }
    if (!meta.text.trim()) {
      showNotice('error', t(locale, 'msgActionEmptyGuard'), meta.binding);
      return;
    }

    closeActiveEditor();

    const bubbleEl = seatEl.querySelector?.('[data-message-bubble]');
    const clockEl = seatEl.querySelector?.('[data-clock]');
    const anchorEl = bubbleEl ?? clockEl;
    if (!anchorEl?.parentElement) return;

    const editorEl = doc.createElement('div');
    editorEl.setAttribute(EDITOR_ATTR, 'true');

    const textarea = doc.createElement('textarea');
    textarea.className = 'ti-edit-textarea';
    textarea.value = meta.text;
    textarea.setAttribute('aria-label', t(locale, 'msgActionEditAria'));

    const foot = doc.createElement('div');
    foot.className = 'ti-edit-foot';

    const hint = doc.createElement('span');
    hint.className = 'ti-edit-hint';
    hint.textContent = t(locale, 'msgActionEditHint');

    const actions = doc.createElement('div');
    actions.className = 'ti-edit-actions';

    const cancelBtn = doc.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'ti-edit-btn';
    cancelBtn.textContent = t(locale, 'cancel');

    const saveBtn = doc.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'ti-edit-btn ti-edit-btn-primary';
    saveBtn.textContent = t(locale, 'msgActionSaveSend');

    const autoResize = () => {
      textarea.style.height = 'auto';
      const next = Math.min(360, Math.max(64, textarea.scrollHeight || 64));
      textarea.style.height = `${next}px`;
    };

    const syncDisabled = () => {
      saveBtn.disabled = inFlight || !textarea.value.trim();
    };

    const submitEdit = async () => {
      if (saveBtn.disabled) return;
      const edited = textarea.value;
      if (!edited.trim()) return;
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      textarea.disabled = true;
      const latestMeta = resolveRowMetadata(serviceCtx, seatEl) ?? meta;
      const ok = await executeTurnBranch(latestMeta, 'edit', edited);
      if (ok) {
        closeActiveEditor();
      } else {
        textarea.disabled = false;
        cancelBtn.disabled = false;
        syncDisabled();
        textarea.focus?.();
      }
    };

    textarea.addEventListener('input', () => {
      autoResize();
      syncDisabled();
    });
    textarea.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeActiveEditor();
        return;
      }
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        void submitEdit();
      }
    });
    cancelBtn.addEventListener('click', () => closeActiveEditor());
    saveBtn.addEventListener('click', () => {
      void submitEdit();
    });

    actions.appendChild(cancelBtn);
    actions.appendChild(saveBtn);
    foot.appendChild(hint);
    foot.appendChild(actions);
    editorEl.appendChild(textarea);
    editorEl.appendChild(foot);

    if (bubbleEl) {
      bubbleEl.setAttribute(HIDDEN_ATTR, 'true');
    }
    anchorEl.parentElement.insertBefore(editorEl, anchorEl);
    seatEl.setAttribute?.('data-ti-msg-editing', 'true');
    activeEditor = { seatEl, editorEl, bubbleEl };

    syncDisabled();
    autoResize();
    textarea.focus?.();
    if (typeof textarea.setSelectionRange === 'function') {
      const len = textarea.value.length;
      textarea.setSelectionRange(len, len);
    }
  };

  const ensureButton = (container, action, iconName, label, disabledReason, onClick) => {
    let btn = container.querySelector?.(`[${BTN_ATTR}="${action}"]`);
    if (!btn) {
      btn = doc.createElement('button');
      btn.type = 'button';
      btn.setAttribute(BTN_ATTR, action);
      btn.appendChild(createIconSvg(doc, iconName));
      btn.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        onClick();
      });
      // For assistant/turn-tail rows (data-clock="end"), place action icons before the trailing
      // timestamp/usage <span> so all action icons stay grouped beside Copy and Branch.
      const clockSide = container.getAttribute?.('data-clock');
      const trailingEndSpan = clockSide === 'end' && container.children?.length > 0
        ? Array.from(container.children).reverse().find(el => el.tagName === 'SPAN' && !el.getAttribute?.(BTN_ATTR))
        : null;
      if (trailingEndSpan && typeof container.insertBefore === 'function') {
        container.insertBefore(btn, trailingEndSpan);
      } else {
        container.appendChild(btn);
      }
    }
    const tip = disabledReason || label;
    btn.disabled = Boolean(disabledReason);
    btn.setAttribute('aria-label', tip);
    btn.setAttribute('title', tip);
    return btn;
  };

  const decorateUserSeat = (seatEl, locale) => {
    if (seatEl.querySelector?.('[data-pending-steering], [data-submission-echo]')) return;
    const clockBar = seatEl.querySelector?.('[data-clock]');
    if (!clockBar) return;

    const meta = resolveRowMetadata(serviceCtx, seatEl);
    if (!meta) return;

    const textDisabledReason = meta.hasAttachments
      ? t(locale, 'msgActionAttachmentGuard')
      : (!meta.text.trim() ? t(locale, 'msgActionEmptyGuard') : null);

    ensureButton(
      clockBar,
      'edit',
      'edit',
      t(locale, 'msgActionEdit'),
      textDisabledReason,
      () => openInlineEditor(seatEl),
    );
    ensureButton(
      clockBar,
      'retract',
      'retract',
      t(locale, 'msgActionRetract'),
      textDisabledReason,
      () => {
        const latest = resolveRowMetadata(serviceCtx, seatEl) ?? meta;
        void executeTurnBranch(latest, 'retract');
      },
    );
  };

  const decorateTurnTailSeat = (seatEl, locale) => {
    const tailEl = seatEl.querySelector?.('[data-turn-tail]');
    const clockBar = (tailEl ?? seatEl).querySelector?.('[data-clock]');
    if (!clockBar) return;

    const meta = resolveRowMetadata(serviceCtx, seatEl);
    if (!meta) return;

    const rerunDisabledReason = meta.hasAttachments
      ? t(locale, 'msgActionAttachmentGuard')
      : (!meta.text.trim() ? t(locale, 'msgActionEmptyGuard') : null);

    ensureButton(
      clockBar,
      'rerun',
      'rerun',
      t(locale, 'msgActionRerun'),
      rerunDisabledReason,
      () => {
        const latest = resolveRowMetadata(serviceCtx, seatEl) ?? meta;
        void executeTurnBranch(latest, 'rerun');
      },
    );
    ensureButton(
      clockBar,
      'delete',
      'delete',
      t(locale, 'msgActionDelete'),
      meta.plan?.kind === 'unavailable' ? t(locale, 'msgActionUnavailable') : null,
      () => {
        const latest = resolveRowMetadata(serviceCtx, seatEl) ?? meta;
        void executeTurnBranch(latest, 'delete');
      },
    );
  };

  const scan = () => {
    if (!enabled || disposed) return;
    const locale = resolveUiLocale(serviceCtx, doc);
    const userSeats = doc.querySelectorAll?.('[data-chat-flow-kind="user"], [data-chat-flow-kind="steering"]') ?? [];
    for (const seat of userSeats) {
      decorateUserSeat(seat, locale);
    }
    const tailSeats = doc.querySelectorAll?.('[data-chat-flow-kind="turn-tail"]') ?? [];
    for (const seat of tailSeats) {
      decorateTurnTailSeat(seat, locale);
    }
  };

  const scheduleScan = () => {
    if (!enabled || disposed) return;
    if (rafId !== null) return;
    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(() => {
        rafId = null;
        scan();
      });
    } else {
      scan();
    }
  };

  const removeAllInjected = () => {
    closeActiveEditor();
    if (rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (const btn of doc.querySelectorAll?.(`[${BTN_ATTR}]`) ?? []) {
      btn.remove?.();
    }
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toastEl?.remove?.();
    toastEl = null;
  };

  const start = () => {
    if (disposed || observer) return;
    releaseStyle = retainStyle(STYLE_ID, MESSAGE_ACTIONS_CSS, doc);
    scan();
    const target = doc.body ?? doc.documentElement;
    if (target && typeof MutationObserver === 'function') {
      observer = new MutationObserver(() => scheduleScan());
      observer.observe(target, { childList: true, subtree: true });
    }
    const sessions = readService(serviceCtx, 'sessions') ?? readService(ctx, 'sessions');
    if (typeof sessions?.list?.subscribe === 'function') {
      listUnsub = sessions.list.subscribe(() => scheduleScan());
    }
  };

  const stop = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (listUnsub) {
      listUnsub();
      listUnsub = null;
    }
    removeAllInjected();
    if (releaseStyle) {
      releaseStyle();
      releaseStyle = null;
    }
  };

  const sync = nextEnabled => {
    enabled = nextEnabled !== false;
    if (enabled && !disposed) {
      start();
      scheduleScan();
    } else {
      stop();
    }
  };

  const unwatch = watchThemeConfig(ctx, cfg => {
    sync(cfg.messageActions);
  });

  // Also react if sessions/uiWorkspace arrive lazily via ctx.inject.
  ctx.inject?.(['sessions', 'uiWorkspace'], child => {
    serviceCtx = child;
    if (!disposed && enabled) scheduleScan();
    const sessions = readService(child, 'sessions');
    if (typeof sessions?.list?.subscribe === 'function' && !listUnsub && enabled && !disposed) {
      listUnsub = sessions.list.subscribe(() => scheduleScan());
    }
    child.effect?.(() => () => {
      if (serviceCtx === child) serviceCtx = ctx;
      if (listUnsub) {
        listUnsub();
        listUnsub = null;
      }
    });
  });

  ctx.inject?.(['modelDirectories'], child => {
    modelServiceCtx = child;
    child.effect?.(() => () => {
      if (modelServiceCtx === child) modelServiceCtx = null;
    });
  });

  ctx.inject?.(['remote'], child => {
    remoteServiceCtx = child;
    child.effect?.(() => () => {
      if (remoteServiceCtx === child) remoteServiceCtx = null;
    });
  });

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    unwatch?.();
    stop();
  };

  ctx.effect?.(() => dispose);
  return { dispose, scan };
}
