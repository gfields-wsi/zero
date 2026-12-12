import { converse, requestedAuditUrl, type ConversationMemory, type RoutingCustomer, type AuditRun } from '@wsi-ventures/zero';

/** Reference integration. Effects are returned for the host; nothing executes here. */
export class ConversationSession {
  private memory: Record<string, ConversationMemory> = {};
  selectedId: string;
  customers: readonly RoutingCustomer[];
  constructor(selectedId: string, customers: readonly RoutingCustomer[]) {
    this.selectedId = selectedId; this.customers = customers;
    if (new Set(customers.map(c => c.id)).size !== customers.length) throw new Error('Customer IDs must be unique');
    this.requireCustomer(selectedId);
  }
  private requireCustomer(id: string) {
    const customer = this.customers.find(c => c.id === id);
    if (!customer) throw new Error('Selected customer must exist');
    return customer;
  }
  switchCustomer(id: string) { this.requireCustomer(id); this.memory = {}; this.selectedId = id; }
  reset() { this.memory = {}; }
  submit(value: string, runs: readonly AuditRun[] = []) {
    const selected = this.selectedId;
    const result = converse(value, selected, this.customers, runs, this.memory[selected]);
    this.memory[selected] = result.memory;
    if (result.action === 'audit') {
      const targets = result.targets ?? [{ customerId: result.customerId, site: result.site ?? this.requireCustomer(result.customerId).domain }];
      // Multiple targets stay under the active conversation; a single target switches it.
      const requests = targets.map(target => ({ ownerId: result.targets?.length ? selected : target.customerId, targetId: target.customerId, url: requestedAuditUrl(value, target.site) }));
      if (result.targets?.length) delete this.memory[selected];
      else {
        const id = result.customerId;
        this.memory[id] = { turn: this.memory[id]?.turn, topic: 'audit-scope', topicFamily: 'audit', targetId: id, site: result.site ?? this.requireCustomer(id).domain };
        this.selectedId = id;
      }
      return { result, effect: { kind: 'audit' as const, requests } };
    }
    if (result.action === 'stop') {
      delete this.memory[selected].pending;
      delete this.memory[selected].pendingAudit;
      delete this.memory[selected].auditDiscussion;
      return { result, effect: { kind: 'stop' as const, customerId: selected, runIds: runs.filter(r => r.customerId === selected && r.status === 'running').map(r => r.id) } };
    }
    if (result.action === 'report') {
      const run = runs.find(r => r.id === result.runId);
      return { result, effect: { kind: 'report' as const, operation: result.operation, runId: result.runId, reportUrl: run?.reportUrl } };
    }
    return { result };
  }
}
