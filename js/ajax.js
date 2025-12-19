(function($, undefined) {
  'use strict'

  const baseUrl = `https://randomuser.me/api`;

  $(() => {
    const $addMemberButton = $('#member-add');
    const $membersContainer = $('#members');

    $membersContainer.on('click', '.control-member-delete', (e) => {
      let $member = $(e.currentTarget).parents('.member');
      if ($member.length) {
        $member.parent().remove();
      }
    });

    $addMemberButton.on('click', (e) => {
      // Go out to API / AJAX request
      $.ajax({
        url: `${baseUrl}/`,
        dataType: 'json',   // application/json
        success: (data) => {
          // Generate new card...
          const $card = createUserProfileCard(data.results[0])
          //$card.on('click', () => {
          //});
         
          // Insert into DOM
          $membersContainer.append($card);
        },
        error: (data,textStatus,jqXHR) => {
          console.error(`Request failed for url.`);
        }
      });
    });

    function createUserProfileCard(user) {
      console.log(user);
      return $(`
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
  });
})(jQuery);