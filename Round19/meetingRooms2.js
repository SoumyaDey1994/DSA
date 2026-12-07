/**
 * Date: 7th December, 2026
 * Problem Statement: Meeting Rooms 2 - Find minimum no of rooms required to host all meetings
 * Given an array of intervals:
 *      intervals[i] = [start, end]
 * Each interval represents a meeting time.
 * Find out minimum rooms required to host all meetings
 * Example 1:
 *      intervals = [[0,30],[5,10],[15,20]] ==> [[0, 5, 15], [10, 20, 30]]
 *      output: 2
 *      explanation: interval [0, 30] overlap with other meetings, so we need atleast 2 rooms
 * Example 2:
 *      intervals = [[1,5],[8,9],[8,9]]
 *      output: 2
 *      explanation: 2nd & 3rd meeting starts at same time, so we need 2 rooms atleast
 */
function findMinRoomsRequired(intervals) {
  if (!intervals || intervals.length === 0) return;

  const startTimeStamp = intervals
    .sort((i1, i2) => i1[0] - i2[0])
    .map((interval) => interval[0]);
  const endTimeStamp = intervals
    .sort((i1, i2) => i1[1] - i2[1])
    .map((interval) => interval[1]);

  let i = 0,
    j = 0,
    roomCount = 0;
  while (i < startTimeStamp.length && j < endTimeStamp.length) {
    if (startTimeStamp[i] < endTimeStamp[j]) {
      roomCount++;
      i++;
    } else {
      roomCount--;
      j++;
    }
  }

  return Math.max(0, roomCount);
}

let intervals = [
  [0, 30],
  [5, 10],
  [15, 20],
];
console.log(`Mininum Rooms Required: ${findMinRoomsRequired(intervals)}`);

intervals = [
  [7, 10],
  [2, 4],
];
console.log(`Mininum Rooms Required: ${findMinRoomsRequired(intervals)}`);

intervals = [
  [1, 5],
  [8, 9],
  [8, 9],
];
console.log(`Mininum Rooms Required: ${findMinRoomsRequired(intervals)}`);

intervals = [
  [1, 3],
  [6, 7],
  [3, 5],
];
console.log(`Mininum Rooms Required: ${findMinRoomsRequired(intervals)}`);
