(function($, undefined) {
  'use strict'
  const defaultUrl = 'https://randomuser.me/api';

  $(document).ready(() => {
    const $addButton = $('#member-add');
    const $members = $('#members');

    //const $deleteButton = $('.control-member-delete');
    //if ($deleteButton.length) {
    //  $deleteButton.on('click', (e) => {
    //    const $member = $(e.target).closest('.member');
    //    if ($member.length) {
    //      $member.remove();
    //    }
    //  });
    //}
    if ($members.length) {
      $members.on('click', '.control-member-delete', (e) => {
        const $member = $(e.target).closest('.member');
        if ($member.length) {
          $member.remove();
        }
      });
    }

    if ($addButton.length) {
      $addButton.on('click', (e) => {
        console.log(`Sending request to ${ defaultUrl }...`);
        $.ajax(defaultUrl, {
          dataType: 'json',
          success: function(json) {
            const user = json.results[0];
            $members.append(`
              <div class="col-6">
                <div class="container-fluid member">
                  <img class="member-image" src="${ user.picture.thumbnail }">
                  <div class="container">
                    <h2 class="member-actions d-flex justify-content-between">
                      <span class="member-name">${ user.name.first } ${ user.name.last }</span>
                      <i class="control-member-delete bi bi-trash3-fill"></i>
                    </h2>
                    <div class="member-joined">
                      <label>Joined:</label> <span class="member-joined-date">${ user.registered.date }</span>
                    </div>
                    <p class="mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                  </div>
                </div>
              </div>
            `);
          }
        })
      });
    }
  });
})(jQuery);