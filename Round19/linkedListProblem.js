/**
 * Date: 7th December, 2026
 * Problem Statement: Reverse Linked List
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

  reverseList() {
    if (this.head === null) return;

    let prev = null,
      curr = this.head;
    while (curr !== null) {
      const nextNode = curr.next;
      curr.next = prev;
      prev = curr;
      curr = nextNode;
    }

    this.head = prev;
    return this;
  }

  reverseListRecursive() {
    if (this.head === null) return;

    const self = this;
    function reverse(curr, prev = null) {
      if (curr === null) {
        self.head = prev;
        return;
      }

      const nextNode = curr.next;
      curr.next = prev;
      reverse(nextNode, curr);
    }

    reverse(this.head, null);
    return this;
  }

  getList() {
    if (this.head === null) return;

    let temp = this.head;
    const result = [];
    while (temp !== null) {
      result.push(temp.data);
      temp = temp.next;
    }

    return result.join("-->");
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
sll.addNode(node10).addNode(node12);
console.log(`List post new set of inserts: ${sll.getList()}`);

sll.reverseListRecursive();
console.log(`List post re-reverse: ${sll.getList()}`);
