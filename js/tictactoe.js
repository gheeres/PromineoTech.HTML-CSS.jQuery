(function($, undefined) {
  'use strict'
  
  $(document).ready(function() {
    const $game = $('#game');
    if ($game.length) {
      //console.log($('.cell').length);
      //$('.cell').on('click', (e) => {
      //  console.log('click', e.target);
      //});
      let currentPlayer = 'X';
      $game.on('click', (e) => {
        const $cell = $(e.target).closest('.cell');
        if ($cell.length) {
          const player = $cell.data('player');
          
          const cellNumber = $cell.data('cell');
          console.log(`Clicked on ${ cellNumber }`);

          if (! player) {
            $cell.empty();
            if (currentPlayer === 'X') {
              $cell.append(`<i class="bi bi-circle"></i>`);
              $cell.data('player', 'O');
              currentPlayer = 'O';
            }
            else {
              $cell.append(`<i class="bi bi-x-lg"></i>`);
              $cell.data('player', 'X');
              currentPlayer = 'X';
            }
          }
        }
      });
    }
    else {
      console.log(`Oops. Couldn't find the game.`);
    }
  });  
})(jQuery);