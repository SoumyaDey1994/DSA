/**
 * Date: 30th November, 2026
 * Problem Statement: Time-based Key-value Store
 * Design a time-based key-value data structure that can store multiple values for the same key, 
 * each associated with a timestamp.
 * Implement a class TimeMap with two methods:
 * 
 * 1. set(key, value, timestamp)
    - Stores the given key and value along with its timestamp.
    - A key can have multiple values associated with different timestamps.
   2. get(key, timestamp)
    - Returns the value associated with the largest timestamp that is less than or equal to the given timestamp.
    - If no such value exists, return an empty string "".
    Important constraint:   For a particular key, timestamps passed to set() are strictly increasing.

    Example:
        const timeMap = new TimeMap();
        
        timeMap.set("name", "Alice", 1);
        timeMap.set("name", "Bob", 5);
        timeMap.set("name", "Charlie", 10);
    
    Output:
        timeMap.get("name", 1); // Alice
        timeMap.get("name", 4); // Alice
        timeMap.get("name", 8); // Bob
        timeMap.get("name", 15); // Charlie
        timeMap.get("name", 0); // ""
 */

class TimeMap {
    constructor() {
        this.store = new Map();
    }
    // set key-value against timestamp
    set(key, value, timestamp) {
        if (!this.store.has(key)) {
            this.store.set(key, []);
        }

        this.store.get(key).push([timestamp, value]);
    }
    // Retrieve value where timestamp is smaller but closest to input time
    get(key, timestamp) {
        const history = this.store.get(key);

        if (!history) return "";

        let low = 0;
        let high = history.length - 1;

        let result = "";

        while (low <= high) {
            const mid = Math.floor((low + high) / 2);

            const [time, value] = history[mid];

            if (time <= timestamp) {
                // Potential answer found
                result = value;

                // Search for a later valid timestamp
                low = mid + 1;
            } else {
                // Timestamp is too large
                high = mid - 1;
            }
        }

        return result;
    }
}

