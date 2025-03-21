(function($, undefined) {
  'use strict'

  $(document).ready(() => {
    const url = 'https://www.google.com';

    $.get(url, (res) => {
      console.log(res);
    });
  });
})(jQuery);