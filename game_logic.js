export class GameLogic {
    constructor() {
        this.board = new Array(9);
        this.currentFigure = true;
    }

    CheckWin() {
        const win_coord = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
        for (const coords of win_coord) {
            console.log(coords);
            console.log(this.currentFigure);
            console.log(this.board);
            if (this.board[coords[1]] && this.board[coords[0]] && this.board[coords[2]] && (this.board[coords[0]] == this.board[coords[1]]) && (this.board[coords[1]] == this.board[coords[2]]) && (this.board[coords[0]] == this.board[coords[2]])) {
                return coords;
            }
        }
        return [];
    }

    PlaceFigure(row, col) {
        const index = this.IndexCell(row, col);
        console.log(index);
        this.board[index] = this.currentFigure;
        this.currentFigure = !this.currentFigure;
        console.log(this.currentFigure);
    }

    IndexCell(row, col) {
        return (row) * 3 + (col)
    }
}
