(function($, undefined) {
  'use strict'

  $(() => {
    console.log("DOM Ready");

    const $form = $('form');
    const $emailInput = $('#email');
    const $commentInput = $('#comment');
    const $addButton = $('#add');
    const $comments = $('#comments');

    function updateButtonState() {
      if (($emailInput.val()) && ($commentInput.val())) {
        $addButton.removeClass("disabled");
      }
      else {
        $addButton.addClass("disabled");
      } 
    }
    
    function isFormValid() {
      return $emailInput.val() && $commentInput.val();
    }

    $addButton.on('click', (e) => {
      console.log('click', e);

      if (isFormValid()) {
        const emailValue = $emailInput.val();
        const commentValue = $commentInput.val();
        const $li = $(`<li class="list-group-item">
                         <div class="email">${ emailValue }</div>
                         <div class="comment">${ commentValue }</div>
                       </li>`);
        $comments.append($li);                     
      }
    });

    $('input,textarea').on('change', (e) => {
      console.log('INPUT[change]', e);
      updateButtonState();
    });
    // $emailInput.on('change', (e) => {
    //   console.log('EMAIL[change]', e);

    //   updateButtonState();
    // });
    // $commentInput.on('change', (e) => {
    //   console.log("COMMENT[change]", $(e.target).val()); //   e.target.value);

    //   updateButtonState();
    // });
  });
})(jQuery);