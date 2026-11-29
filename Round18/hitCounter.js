/**
 * Date: 29th November, 2026
 * Problem Statement: Design Hit Counter
 * Design a Hit Counter that counts the number of hits received in the last 5 minutes (300 seconds).
 * Implement a HitCounter class with two methods:
 *      1. hit(timestamp): Records a hit at the given timestamp.
 *      2. getHits(timestamp): Returns the total number of hits received during the past 5 minutes from the given timestamp.
 * Important constraints:
 *      - Timestamps are provided in ascending order.
 *      - Multiple hits can occur at the same timestamp.
 *      - getHits() should count hits within the last 300 seconds.
 *      - A hit exactly 300 seconds old is excluded.
 *
 */

class HitCounter {
  constructor() {
    this.queue = [];
    this.head = 0;
    this.totalHits = 0;
  }

  hit(timestamp) {
    const last = this.queue[this.queue.length - 1];

    // Aggregate hits with the same timestamp
    if (last && last[0] === timestamp) {
      last[1]++;
    } else {
      this.queue.push([timestamp, 1]);
    }

    this.totalHits++;
  }

  getHits(timestamp, windowSpan = 300) {
    const windowStart = timestamp - windowSpan;

    // Remove expired timestamps
    while (
      this.head < this.queue.length &&
      this.queue[this.head][0] <= windowStart
    ) {
      this.totalHits = this.totalHits - this.queue[this.head][1];
      this.head++;
    }

    this.cleanup();
    return this.totalHits;
  }

  cleanup() {
    // Periodically reclaim processed queue entries
    if (this.head > 1024 && this.head * 2 >= this.queue.length) {
      this.queue = this.queue.slice(this.head);
      this.head = 0;
    }
  }
}

const counter = new HitCounter();
counter.hit(1);
counter.hit(2);
counter.hit(3);

console.log("Hit Count at 4: ", counter.getHits(4)); // 3

counter.hit(300);
console.log("Hit Count at 300: ", counter.getHits(300)); // 4
console.log("Hit Count at 301: ", counter.getHits(301)); // 3
