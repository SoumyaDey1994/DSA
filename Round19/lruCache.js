/**
 * Date: 30th December, 2026
 * Problem Statement: LRU Cache
 * Design a data structure that follows the Least Recently Used (LRU) eviction policy.
 * You need to implement a class LRUCache with:
 *      1. LRUCache(capacity) – Initialize the cache with a fixed positive capacity.
 *      2. get(key) – Return the value associated with the key if it exists; otherwise return -1.
 * Accessing an existing key makes it the most recently used item.
 *      3. put(key, value) – Insert or update the key-value pair.
 * If the cache exceeds its capacity, remove the least recently used item.
 * Both get() and put() operations must run in O(1) average time.
 */
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();

    this.head = new Node("X", "X");
    this.tail = new Node("Y", "Y");

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key);
    this.#moveToMRU(node);
    return node.value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      const targetNode = this.cache.get(key);
      targetNode.value = value;

      this.#moveToMRU(node);
      return;
    }

    if (this.cache.size === this.capacity) {
      const lruNode = this.head.next;
      this.#remove(lruNode);
      this.cache.delete(lruNode.key);
    }

    const node = new Node(key, value);
    this.cache.set(key, node);
    this.#insert(node);
  }

  #moveToMRU(node) {
    this.#remove(node);
    this.#insert(node);
  }

  #remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  #insert(node) {
    const prev = this.tail.prev;

    prev.next = node;
    node.prev = prev;

    node.next = this.tail;
    this.tail.prev = node;
  }
}

const cache = new LRUCache(2);

cache.put(1, 100);
cache.put(2, 200);
console.log(cache.get(1)); // 100

cache.put(3, 300);
console.log(cache.get(2)); // -1

cache.put(4, 400);
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 300
console.log(cache.get(4)); // 400
