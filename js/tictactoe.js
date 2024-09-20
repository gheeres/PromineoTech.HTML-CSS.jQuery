(function($, undefined) {
  'use strict'
  
  // matrix
  // [012345678]
  //
  // 0 1 2
  // 3 4 5
  // 6 7 8
  //
  // Winning:
  // 012,345,678
  // 036,147,258
  // 048,246

  $(document).ready(function() {
    const $game = $('#game');

    $game.on('click', (e) => {
      const $cell = $(e.target).closest('.cell');
      if ($cell.length) {
        const player = $cell.data('player') || 'X';   // dataset.player
        $cell.empty();
        if (player === 'O') {
          $cell.append($(`<i class="bi bi-chat"></i>)`));
          $cell.data('player', 'X');
        }
        else {
          $cell.append($(`<i class="bi bi-emoji-heart-eyes-fill"></i>`));
          $cell.data('player', 'O');
        }
      }
    });
  });  
})(jQuery);