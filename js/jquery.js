// IIFE
// Immediately Invoked Function Expression
// JavaScript is FUNCTION scoped
(function($, undefined) {
  'use strict'

  //document.addEventListener('DOMContentLoaded', function() {
  //$(document).ready(function() {
  $(function() {
    //const commentsList = document.querySelector('#comments');
    const $commentsList = $('#comments'); // Hungarian notation
    const $emailInput = $('#email');
    const $commentInput = $('#comment');
    const $addButton = $('#add');

    // addButton.addEventListener('click', (e) => {
    $addButton.on('click', (e) => {
      // const email = emailInput.value;
      const email = $emailInput.val();
      const comment = $commentInput.val();

      if (email && comment) {
        console.log(`{ email: ${ email }, comment: ${ comment }}`);
        const $li = $(`<li class="list-group-item">
                         <div class="email">${ email }</div>
                         <div class="comment">${ comment }</div>
                       </li>`);
        $commentsList.append($li); 
        
        $emailInput.val('');
        $commentInput.val('');
      }
    });


    
  });
})(jQuery);