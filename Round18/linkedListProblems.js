/**
 * Singly Linked List Problems
 * Problem 1: Reverse a Singly Linked List (28th November, 2026)
 * Problem 2: Swap adjacent nodes of a Singly Linked List (28th November, 2026)
 */
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  addNode(node) {
    if (this.head === null) {
      this.head = node;
      return this;
    }

    let temp = this.head;
    while (temp.next !== null) {
      temp = temp.next;
    }

    temp.next = node;
    return this;
  }

  getList() {
    if (this.head === null) return;

    const result = [];
    let temp = this.head;
    while (temp !== null) {
      result.push(temp.data);
      temp = temp.next;
    }

    return result.join("-->");
  }

  reverseList() {
    if (this.head === null) return;

    const self = this;
    function reverse(curr, prev = null) {
      if (curr === null) {
        self.head = prev;
        return;
      }

      const nextNode = curr.next;
      curr.next = prev;
      return reverse(nextNode, curr);
    }

    reverse(this.head);
  }

  swapAdjacentNodes() {
    if (this.head === null) return;

    let curr = this.head;
    let prev = null;

    while (curr !== null && curr.next !== null) {
      const adj = curr.next;
      const nextTargetNode = adj.next;

      if (prev === null) {
        this.head = adj;
      } else {
        prev.next = adj;
      }

      adj.next = curr;
      curr.next = nextTargetNode;
      prev = curr;
      curr = nextTargetNode;
    }
  }
}

const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
const node4 = new Node(4);
const node5 = new Node(5);

const sll = new SinglyLinkedList();
sll.addNode(node1).addNode(node2).addNode(node3).addNode(node4).addNode(node5);
console.log(`List post initial inserts: ${sll.getList()}`);

sll.reverseList();
console.log(`List post reverse: ${sll.getList()}`);

const node10 = new Node(10);
const node12 = new Node(12);
const node15 = new Node(15);
const node20 = new Node(20);
const node22 = new Node(22);
sll
  .addNode(node10)
  .addNode(node12)
  .addNode(node15)
  .addNode(node20)
  .addNode(node22);
console.log(`List post new set of inserts: ${sll.getList()}`);

sll.swapAdjacentNodes();
console.log(`List post swapping adjacents: ${sll.getList()}`);
