class Node{
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree{
    constructor(array){
        const sortedUniqueArray = [...new Set(array)].sort((a,b)=> a-b);
        this.root = this.buildTree(sortedUniqueArray);
    }

    buildTree(array){
        if(array.length ===0) return null

        const mid = Math.floor(array.length/2);

        const root = new Node(array[mid]);

        root.left = this.buildTree(array.slice(0,mid));
        root.right = this.buildTree(array.slice(mid+1));

        return root
    }
   prettyPrint(node = this.root, prefix = '', isLeft = true) {
        if (node === null) return;

        if (node.right !== null) {
            this.prettyPrint(
                node.right,
                `${prefix}${isLeft ? '│   ' : '    '}`,
                false
            );
        }

        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);

        if (node.left !== null) {
            this.prettyPrint(
                node.left,
                `${prefix}${isLeft ? '    ' : '│   '}`,
                true
            );
        }
    }

    includes(value, node = this.root){
        if(this.root ===null) return false;
        if(value===node.data) return true;
        if(value< node.data){
            return this.includes(value, node.left)
        }

     return this.includes(value,node.right);
    }

    insert(value, node = this.root){
         if (this.root === null) {
            this.root = new Node(value);
            return;
        }
        if (value === node.data) return;
        if (value < node.data) {
            if (node.left === null) {
                node.left = new Node(value);
            } else {
                this.insert(value, node.left);
            }
        } else {
            if (node.right === null) {
                node.right = new Node(value);
            } else {
                this.insert(value, node.right);
            }
        }
    }
      deleteItem(value) {
        this.root = this.deleteRec(this.root, value);
    }
        deleteRec(node, value) {
        if (node === null) return null;

        if (value < node.data) {
            node.left = this.deleteRec(node.left, value);
            return node;
        }

        if (value > node.data) {
            node.right = this.deleteRec(node.right, value);
            return node;
        }

        // Node found

        // No children
        if (node.left === null && node.right === null) {
            return null;
        }

        // One child
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;

        // Two children
        let successor = node.right;

        while (successor.left !== null) {
            successor = successor.left;
        }

        node.data = successor.data;

        node.right = this.deleteRec(node.right, successor.data);

        return node;
    }
    levelOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        if (this.root === null) return;

        const queue = [this.root];

        while (queue.length > 0) {
            const current = queue.shift();

            callback(current.data);

            if (current.left) queue.push(current.left);
            if (current.right) queue.push(current.right);
        }
    }

    // In-order traversal
    inOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        if (node === null) return;

        this.inOrderForEach(callback, node.left);
        callback(node.data);
        this.inOrderForEach(callback, node.right);
    }

    // Pre-order traversal
    preOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        if (node === null) return;

        callback(node.data);

        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    // Post-order traversal
    postOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        if (node === null) return;

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);

        callback(node.data);
    }
        find(value, node = this.root) {
        if (node === null) return null;

        if (value === node.data) return node;

        if (value < node.data) {
            return this.find(value, node.left);
        }

        return this.find(value, node.right);
    }

    // Height
    height(value) {
        const node = this.find(value);

        if (node === null) return undefined;

        const getHeight = (current) => {
            if (current === null) return -1;

            return Math.max(
                getHeight(current.left),
                getHeight(current.right)
            ) + 1;
        };

        return getHeight(node);
    }
    depth(value, node = this.root, depth = 0) {
        if (node === null) return undefined;

        if (value === node.data) return depth;

        if (value < node.data) {
            return this.depth(value, node.left, depth + 1);
        }

        return this.depth(value, node.right, depth + 1);
    }

    // Check balance
    isBalanced(node = this.root) {

        const checkHeight = (current) => {
            if (current === null) return 0;

            const leftHeight = checkHeight(current.left);
            if (leftHeight === -1) return -1;

            const rightHeight = checkHeight(current.right);
            if (rightHeight === -1) return -1;

            if (Math.abs(leftHeight - rightHeight) > 1) {
                return -1;
            }

            return Math.max(leftHeight, rightHeight) + 1;
        };

        return checkHeight(node) !== -1;
    }
    rebalance() {
        const values = [];

        this.inOrderForEach((value) => values.push(value));

        this.root = this.buildTree(values);
    }
}

function randomArray(size = 15, max = 100) {
    return Array.from(
        { length: size },
        () => Math.floor(Math.random() * max)
    );
}

const tree = new Tree(randomArray());

console.log("Initial Tree:");
tree.prettyPrint();

console.log("Balanced:", tree.isBalanced());

console.log("Level Order:");
tree.levelOrderForEach(value => console.log(value));

console.log("Pre Order:"); prettyPrint(node = this.root, prefix = '', isLeft = true){

  if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

tree.preOrderForEach(value => console.log(value));

console.log("Post Order:");
tree.postOrderForEach(value => console.log(value));

console.log("In Order:");
tree.inOrderForEach(value => console.log(value));

// Unbalance tree
tree.insert(101);
tree.insert(150);
tree.insert(200);
tree.insert(300);

console.log("Balanced after insertions:", tree.isBalanced());

tree.rebalance();

console.log("Balanced after rebalance:", tree.isBalanced());

console.log("Rebalanced Tree:");
tree.prettyPrint();