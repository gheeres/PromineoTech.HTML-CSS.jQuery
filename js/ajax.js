(function($, undefined) {
  'use strict'

  /**
   * Service to use for getting random user data.
   */
  class RandomUserService {
    static defaultUrl = 'https://randomuser.me/api/';
    constructor(url) {
      this.url = url || RandomUserService.defaultUrl;
    }

    /**
     * Retrieves a random user.
     * @returns A random user.
     */
    get() {
      return new Promise((resolve,reject) => {
        $.ajax({
          url: this.url,
          dataType: 'json',
          success: (json) => {
            resolve(json.results[0]);
          }
        });
      });
    }
  }

  class User {
    constructor(json) {
      Object.assign(this, json);
    }

    render() {
      return $(`
        <div class="col-6">
        <div class="container-fluid member">
          <img class="member-image" src="${ this.picture.medium }">
          <div class="container">
            <h2 class="member-actions d-flex justify-content-between">
              <span class="member-name">${ this.name.first } ${ this.name.last }</span>
              <i class="control-member-delete bi bi-trash3-fill"></i>
            </h2>
            <div class="member-joined">
              <label>Joined:</label> <span class="member-joined-date">${ this.registered.date }</span>
            </div>
            <p class="mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
          </div>
        </div>
        </div>
      `);
    }
  }

  $(document).ready(() => {
    const service = new RandomUserService();
    const $members = $('#members');

    $('#member-add').on('click', (e) => {
      service.get().then((json) => {
        const user = new User(json);
        $members.append(user.render());
        //console.log(user.render());
      });
    });
    $members.on('click', '.control-member-delete', (e) => {
      const $user = $(e.currentTarget).parents('.member');
      if ($user.length) {
        $user.parent().remove();
      }
    });
  });
})(jQuery);