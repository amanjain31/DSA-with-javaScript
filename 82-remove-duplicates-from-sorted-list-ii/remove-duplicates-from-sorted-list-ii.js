/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */

var deleteDuplicates = function(head) {
    let dummyNode = new ListNode(-1);
    dummyNode.next = head;

    let itrative = dummyNode;
    let currentNode = head;

    while (currentNode !== null) {
        let flag = false;

        while (currentNode.next !== null && currentNode.val === currentNode.next.val) {
            flag = true;
            currentNode = currentNode.next;
        }

        if (flag === true) {
            itrative.next = currentNode.next;
        } else {
            itrative = itrative.next;
        }

        currentNode = currentNode.next;
    }

    return dummyNode.next;
};
