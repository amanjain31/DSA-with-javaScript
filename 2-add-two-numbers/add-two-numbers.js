/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

var addTwoNumbers = function(l1, l2) {
    let dummyNode = new ListNode(-1);
    let temp = dummyNode;

    let carry = 0;

    while(l1 != null || l2 != null || carry > 0) {
        let v1 = (l1 !== null) ? l1.val : 0;
        let v2 = (l2 !== null) ? l2.val : 0;

        let data = v1 + v2 + carry;

        carry = Math.floor(data / 10);

        temp.next = new ListNode(data % 10);
        temp = temp.next;

        if(l1 != null) l1 = l1.next;
        if(l2 != null) l2 = l2.next;
    }

    return dummyNode.next;
};
