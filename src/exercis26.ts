class CanvasNode {
  #x: number;
  #y: number;

  constructor(position?: { x: number; y: number }) {
    this.#x = position?.x ?? 0;
    this.#y = position?.y ?? 0;
  }

  get position() {
    return { x: this.#x, y: this.#y };
  }

  set position(newPosition: { x: number; y: number }) {
    this.#x = newPosition.x;
    this.#y = newPosition.y;
  }

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }
}

const canvasNode = new CanvasNode();
console.log(canvasNode.position);

canvasNode.position = { x: 10, y: 20 };
console.log(canvasNode.position);

canvasNode.move(30, 40);
console.log(canvasNode.position);

const withStart = new CanvasNode({ x: 5, y: 6 });
console.log(withStart.position);

export {};