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
    let currentPosition = head;

    while(currentPosition !== null && currentPosition.next !== null){
        if(currentPosition.val === currentPosition.next.val){
            currentPosition.next = currentPosition.next.next
        }else{
            currentPosition = currentPosition.next
        }
    }

    return head;
};