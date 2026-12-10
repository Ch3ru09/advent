export default class Queue {
  constructor(coordinates) {
    const node = new Node(coordinates, 0);

    this.head = coordinates ? node : null;
    this.tail = coordinates ? node : null;
    this.size = 0;
  }

  add(coordinates, distance) {
    const node = new Node(coordinates, distance);
    if (!this.head) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
    this.size += 1;
  }

  shift() {
    if (size < 1) throw new Error("No items in queue");
    const value = this.head;
    this.head = value.next;
    this.size -= 1;
    return this.head;
  }

  toString() {
    let string = `${this.head.distance} [${this.head.value[0]}, ${this.head.value[1]}]`;

    for (let current = this.head.next; current != null; current = current.next) {
      string += " -> " + `${current.distance} [${current.value[0]}, ${current.value[1]}]`;
    }

    return string;
  }

  *[Symbol.iterator]() {
    for (let current = this.head; current != null; current = current.next) {
      yield [current.value, current.distance];
    }
  }
}

class Node {
  constructor(coordinates, distance) {
    this.value = coordinates || [];
    this.distance = distance || 0;
    this.next = null;
  }
}