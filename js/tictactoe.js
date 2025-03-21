(function($, undefined) {
  'use strict'
  
  $(() => {
    const $game = $('#game');
    $game.on('click', (e) => {
      console.log(e.target, e.currentTarget);
      const $cell = $(e.target).closest('.cell');
      if ($cell.length) {
        let player = $cell.data('player') || 'X';
        $cell.empty();

        if (player === 'X') {
          $cell.append(`<i class="bi bi-circle"></i>`);
          $cell.data('player', 'O');
        }
        else {
          $cell.append(`<i class="bi bi-x-lg"></i>`);
          $cell.data('player', 'X');
        }
      }
    });

    // [ 0 1 2 3 4 5 6 7 8 ] > cells : Array
    //
    // [ 0 1 2 ]   0 1 2  cells[0] === cells[1] === cells[2]
    // [ 3 4 5 ]   3 4 5
    // [ 6 7 8 ]   6 7 8
    //             0 3 6
    //             1 4 7
    //             2 5 8 
    //             0 4 8
    //             6 4 2
  });  
})(jQuery);