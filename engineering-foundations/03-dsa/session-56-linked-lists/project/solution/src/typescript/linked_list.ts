export class ListNode {
  val: number; next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) { this.val = val; this.next = next; }
}
export function build(arr: number[]): ListNode | null {
  const dummy = new ListNode(0); let cur: ListNode | null = dummy;
  for (const x of arr) { cur.next = new ListNode(x); cur = cur.next; }
  return dummy.next;
}
export function toList(head: ListNode | null): number[] {
  const out: number[] = [];
  while (head) { out.push(head.val); head = head.next; }
  return out;
}
export function reverse(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null, cur = head;
  while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
  return prev;
}
export function hasCycle(head: ListNode | null): boolean {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow!.next; fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
export function detectCycle(head: ListNode | null): ListNode | null {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow!.next; fast = fast.next.next;
    if (slow === fast) {
      slow = head;
      while (slow !== fast) { slow = slow!.next; fast = fast!.next; }
      return slow;
    }
  }
  return null;
}
export function mergeTwoSorted(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0); let cur: ListNode | null = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }
    else { cur.next = l2; l2 = l2.next; }
    cur = cur.next;
  }
  cur.next = l1 || l2;
  return dummy.next;
}
export function middleNode(head: ListNode | null): ListNode | null {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow!.next; fast = fast.next.next; }
  return slow;
}
export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head); let fast: ListNode | null = dummy;
  for (let i = 0; i < n + 1; i++) fast = fast!.next;
  let slow: ListNode | null = dummy;
  while (fast) { slow = slow!.next; fast = fast.next; }
  slow!.next = slow!.next!.next;
  return dummy.next;
}
export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0); let cur: ListNode | null = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const v = (l1?.val ?? 0) + (l2?.val ?? 0) + carry;
    carry = Math.floor(v / 10);
    cur.next = new ListNode(v % 10); cur = cur.next;
    l1 = l1?.next ?? null; l2 = l2?.next ?? null;
  }
  return dummy.next;
}
