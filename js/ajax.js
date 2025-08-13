(function($, undefined) {
  'use strict'
  const baseUrl = 'https://randomuser.me/api/'

  $(() => {
    const $memberAddButton = $('#member-add');
    const $membersList = $('#members');

    /**
     * Formats the date as a string.
     * @param {Date} date 
     * @returns The formatted date string.
     */
    function formatDate(date) {
      if (date) {
        if (typeof date !== 'Date') {
          date = new Date(date);
        }
        return `${ date.getMonth() + 1 }/${ date.getDate() }/${ date.getFullYear() }`;
      }
    }

    $membersList.on('click', '.control-member-delete', (e) => {
      console.log('DELETE', e);
      const $member = $(e.target).parents('.member');
      $member.remove();
    });

    $memberAddButton.on('click', (e) => {
      console.log('Add new random member...');

      $.ajax({
        url: baseUrl,
        dataType: 'json',
        success: (json) => {
          let user = json.results[0];

          // console.log(json);
          const $card = $(`<div class="col-6">
            <div class="container-fluid member">
              <img class="member-image" src="${ user.picture.thumbnail }">
              <div class="container">
                <h2 class="member-actions d-flex justify-content-between">
                  <span class="member-name">${ user.name.first } ${ user.name.last }</span>
                  <i class="control-member-delete bi bi-trash3-fill"></i>
                </h2>
                <div class="member-joined">
                  <label>Joined:</label> <span class="member-joined-date">${ formatDate(user.registered.date) }</span>
                </div>
                <p class="mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
              </div>
            </div>
          </div>`);

          $membersList.append($card);
        }
      });

    });
  });
})(jQuery);