(function($, undefined) {
  'use strict'

  $(document).ready(function() {
    const $emailInput = $('#email');
    const $commentInput = $('#comment');
    const $comments = $('#comments');
    const $addButton = $('#add');  // jQuery('#add')  $ === jQuery

    /**
     * Checks to see if the input is valid (all required values are present)
     * @returns True if valid, false if otherwise.
     */
    function isInputValid() {
      console.log(`Email: ${ $emailInput.val() }`);
      console.log(`Comment: ${ $commentInput.val() }`);
      return (($emailInput.val()) && ($commentInput.val()));
    }
  
    /**
     * Resets the form to the starting values.
     */
    function reset() {
      $emailInput.val('');
      $commentInput.val('');
      $addButton.addClass('disabled');
    }

    // addEventListener
    $addButton.on('click', (e) => {
      const emailValue = $emailInput.val();
      const commentValue = $commentInput.val();

      if (emailValue && commentValue) {
        const $listItem = $(`
          <li class="list-group-item">
            <div class="email">${ emailValue }</div>
            <div class="comment">${ commentValue }</div>
          </li>
        `);
        $comments.append($listItem);

        reset();
      }
    });

    //$emailInput.on('change', (e) => {
    //  console.log(`Email[change]: ${ e.target }`);
    //});
    //$commentInput.on('change', (e) => {
    //  console.log(`Comment[change]: ${ e.target }`);
    //});
    $('input,textarea').on('change', (e) => {
      if (isInputValid()) {
        $addButton.removeClass('disabled');
      }
      else {
        $addButton.addClass('disabled');
      }
    });

  });
})(jQuery);