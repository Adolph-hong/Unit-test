// --- Singly Linked List 實作 ---
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  // 在尾端插入一個節點
  insert(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
    return this;
  }

  // 刪除第一個等於 value 的節點；回傳是否成功
  delete(value) {
    if (!this.head) return false;

    // 刪除頭節點
    if (this.head.value === value) {
      this.head = this.head.next;
      if (!this.head) this.tail = null; // 刪到空表
      this.length--;
      return true;
    }

    // 走訪尋找
    let prev = this.head;
    let curr = this.head.next;
    while (curr) {
      if (curr.value === value) {
        prev.next = curr.next;
        if (curr === this.tail) this.tail = prev; // 若刪的是尾
        this.length--;
        return true;
      }
      prev = curr;
      curr = curr.next;
    }
    return false;
  }

  // 找到第一個等於 value 的節點；找不到回傳 null
  search(value) {
    let curr = this.head;
    while (curr) {
      if (curr.value === value) return curr;
      curr = curr.next;
    }
    return null;
  }

  // 便於測試：轉成陣列
  toArray() {
    const out = [];
    let curr = this.head;
    while (curr) {
      out.push(curr.value);
      curr = curr.next;
    }
    return out;
  }
}

module.exports = LinkedList;