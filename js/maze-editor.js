/**
 * Allows user to edit a new 8x8
 * maze.
 * Use left-click to add a line,
 * and "v" key to toggle
 * between horizontal and vertical
 * lines.
 * On each edit, an updated version
 * of the maze-building code is
 * printed to the console.
 *
 * Note: the content in this file is
 * only used to design new mazes.
 * Nothing in this file is necessary
 * for normal gameplay.
 */
function enableMazeEditor()
{
	editMode = true;
	let printMode = true;
	
	let mw = 8;
	let mh = 8;
	let msx = 0;
	let msy = 0;
	let mgx = 2;
	let mgy = 0;
	let mhLines = "";
	let mvLines = "";
	let offsetX = game.center.x - .5 * 8 * kScale;
	let offsetY = .5 * 288 - .5 * 8 * kScale;
	let vMode = "s";

	game.onkeydown = function(evt) {
		if(evt.key === "p")
			printMode = !printMode;
		else
			vMode = evt.key;
	};
	
	game.onafterdraw = function(ctx) {
		ctx.fillStyle = "orange";
		ctx.fillText(vMode, 20, 200);
	};

	game.onpressstart = function(point) {		
		let x = CMGame.clamp(Math.floor((point.x - offsetX) / kScale), 0, mw - 1);
		let y = CMGame.clamp(Math.floor((point.y - offsetY) / kScale), 0, mh - 1);
		
		switch(vMode)
		{
			case "v":
			{
				if(mvLines === "")
					mvLines += "" + x + ", " + y;
				else
					mvLines += ", " + x + ", " + y;
				
				break;
			}

			case "h":
			{
				if(mhLines === "")
					mhLines += "" + x + ", " + y;
				else
					mhLines += ", " + x + ", " + y;
				
				break;
			}
			
			case "s":
			{
				msx = x;
				msy = y;
				break;
			}
			
			case "g":
			{
				mgx = x;
				mgy = y;
				break;
			}
		}
		
		updateMaze();
	};

	/**
	 * Gathers query variables and
	 * calls to rebuild the maze.
	 */
	function updateMaze()
	{	
		let queryObject = {
			w: mw,
			h: mh,
			sx: msx,
			sy: msy,
			gx: mgx,
			gy: mgy,
			ho: mhLines,
			ve: mvLines
		};
		
		buildMazeFromQuery(queryObject);
	}

	/**
	 * Helps quickly build out a maze
	 * from key details, either from
	 * the URL search string or from
	 * an object passed in.
	 * 
	 * Not for in-game use (currently).
	 *
	 * @param {object} query - A direct query to use instead of URL search string
	 * @returns {string}
	 */
	function buildMazeFromQuery(query)
	{
		// 288 is y-position of instructions area
		let availableHeight = 288;
		
		/*
			let exampleString = "game.url?w=3&h=5&sx=0&sy=0&gx=0&gy=0&h=0,1,2,2,4,4,5,5&v=3,2,0,0,4,8,9,1";
			
			let exampleQuery = {
			w:3,
			h:5,
			sx:0,
			sy:0,
			gx:0,
			gy:0,
			ho:"0,1,2,2,4,4,5,5",
			ve:"3,2,0,0,4,8,9,1"
			}
		*/
		
		let params = {};
		if(query)
		{
			params = {
				get: function(param) {
					return query[param];
				}
			};
		}
		else
		{
			params = new URLSearchParams(document.location.search);
		}
		
		let mazeWidthSquares = parseInt( params.get("w") || 1 );
		let mazeHeightSquares = parseInt( params.get("h") || 1 );
		let startSquareX = parseInt( params.get("sx") || 0 );
		let startSquareY = parseInt( params.get("sy") || 0 );
		let goalSquareX = parseInt( params.get("gx") || 0 );
		let goalSquareY = parseInt( params.get("gy") || 0 );
		
		let hLines = [];
		let hString = params.get("ho") || "";
		if(hString !== "")
		{
			let hArray = hString.split(",");
			for(let i = 0; i < hArray.length; i += 2)
			{
				hLines.push({
					x: parseInt(hArray[i]) || 0,
					y: parseInt(hArray[i + 1]) || 0
				});
			}
		}
		
		let vLines = [];
		let vString = params.get("ve") || "";
		if(vString !== "")
		{
			let vArray = vString.split(",");
			for(let i = 0; i < vArray.length; i += 2)
			{
				vLines.push({
					x: parseInt(vArray[i]) || 0,
					y: parseInt(vArray[i + 1]) || 0
				});
			}
		}
		
		resetValues();
		
		game.removeSprites(thisMaze);
		game.removeSprites(thisMazeDots);
		
		thisMaze = [];
		thisMazeDots = [];

		referenceOrigin.x = game.center.x - .5 * mazeWidthSquares * kScale;
		referenceOrigin.y = (.5 * availableHeight) - .5 * mazeHeightSquares * kScale;
		
		startingLine.x = referenceOrigin.x + startSquareX * kScale;
		startingLine.y = referenceOrigin.y + startSquareY * kScale;
		
		goal.x = referenceOrigin.x + goalSquareX * kScale;
		goal.y = referenceOrigin.y + goalSquareY * kScale;
		
		thisMaze = [
			// outer walls
			wall(0, 0, mazeWidthSquares, 0),
			wall(0, 0, 0, mazeHeightSquares),
			wall(mazeWidthSquares, 0, 0, mazeHeightSquares),
			wall(0, mazeHeightSquares, mazeWidthSquares, 0)
		];
		
		for(let line of hLines)
			thisMaze.push(
				wall(line.x, line.y, 1, 0)
			);
		
		for(let line of vLines)
			thisMaze.push(
				wall(line.x, line.y, 0, 1)
			);
		
		for(let i = 0; i < mazeWidthSquares; i++)
		{
			for(let j = 0; j < mazeHeightSquares; j++)
			{
				thisMazeDots.push(
					dot(j,
					i)
				);
			}
		}
		
		player.x = startingLine.x + .2 * kScale;
		player.y = startingLine.y + .2 * kScale;
		playerStart = new CMPoint(player.x, player.y);
		
		game.addSprites(
			thisMazeDots
		);
		
		game.addSprites(
			thisMaze
		);
		
		let mazeCodeString =
	`
		referenceOrigin.x = game.center.x - .5 * ${mazeWidthSquares} * kScale;
		referenceOrigin.y = (.5 * ${availableHeight}) - .5 * ${mazeHeightSquares} * kScale;
		
		startingLine.x = referenceOrigin.x + ${startSquareX} * kScale;
		startingLine.y = referenceOrigin.y + ${startSquareY} * kScale;
		
		goal.x = referenceOrigin.x + ${goalSquareX} * kScale;
		goal.y = referenceOrigin.y + ${goalSquareY} * kScale;
		
		thisMaze = [
			// outer walls
			wall(0, 0, ${mazeWidthSquares}, 0),
			wall(0, 0, 0, ${mazeHeightSquares}),
			wall(${mazeWidthSquares}, 0, 0, ${mazeHeightSquares}),
			wall(0, ${mazeHeightSquares}, ${mazeWidthSquares}, 0)
		];
		`;
		
		for(let line in hLines)
		{
			mazeCodeString +=
			`
			thisMaze.push(
				wall(${line.x}, ${line.y}, 1, 0)
			);
			`;
		}
		
		for(let line in vLines)
		{
			mazeCodeString +=
			`
			thisMaze.push(
				wall(${line.x}, ${line.y}, 0, 1)
			);
			`;
		}

	mazeCodeString += `
		for(let i = 0; i < ${mazeWidthSquares}; i++)
		{
			for(let j = 0; j < ${mazeHeightSquares}; j++)
			{
				thisMazeDots.push(
					dot(j,
					i)
				);
			}
		}
	`;

		if(printMode)
			console.log(mazeCodeString);
		
		return mazeCodeString;
	}
			
	// initial print to screen (blank maze)
	updateMaze();
}

/** Turns off maze editing */
function disableMazeEditor()
{
	editMode = false;
	game.onkeydown = CMGame.noop;
	game.onafterdraw = CMGame.noop;
	game.onpressstart = CMGame.noop;
}