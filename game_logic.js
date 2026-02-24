class GameLogec{
    constructor(){
        this.board = new Array(9);
        this.currentFigure = 1;
    }

    CheckWin () {
        const win_coord = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
        for(const coords of win_coord){
            if (this.board[coords[0]] === this.board[coords[1]] === this.board[coords[2]]){
                return coords;
            }
        return [];
        }
    }


}