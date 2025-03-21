//IIFE
(function($, undefined) {
  $(function() {
    const $addButton = $('#add');
    const $inputEmail = $('#email');
    const $inputComment = $('#comment');
    const $listComments = $('#comments');

    //document.querySelector('#add').addEventListener('click', ...)
    $addButton.on('click', function(e) {
      let email = $inputEmail.val(); // inputEmail.value
      let comment = $inputComment.val();

      if (email && comment) {
        // createHTMLElement()
        let $item = $(`<li class="list-group-item">
                        <div class="email">${ email }</div>
                        <div class="comment">${ comment }</div>
                      </li>`);
        $listComments.append($item);

        $inputEmail.val('');
        $inputComment.val('');
        $addButton.addClass("disabled");
      }
    });

    $('input,textarea').on('change', (e) => {
      let email = $inputEmail.val(); // inputEmail.value
      let comment = $inputComment.val();
      if (email && comment) {
        $addButton.removeClass("disabled");
      }
      else {
        $addButton.addClass("disabled");
      }
    });

    //$addButton.removeClass("disabled");
  });
})(jQuery);
