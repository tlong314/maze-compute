/**
 * Allows user to edit a new
 * rectangular maze.
 * Use keys to choose what is
 * being edited.
 * "w" - maze width (follow with a number)
 * "h" - maze height (follow with a number)
 * "s" - starting square (then click)
 * "g" - goal (then click)
 * "h" - horizontal lines (click to toggle)
 * "v" - vertical lines (click to toggle)
 * "p" - toggle print mode (prints updates to console)
 * "t" - Show pop-up textarea with current maze code
 *
 * Note: the content in this file is
 * only used to design new mazes.
 * Nothing in this file is necessary
 * for normal gameplay.
 *
 * @param {string} [queryString=""] - A query to build out a starting maze
 * @param {boolean} [printCurrent=false] - just print current maze details to console
 */
function enableMazeEditor(queryString="", printCurrent=false)
{
	// Note: 288 is y-position of instructions area
	let availableHeight = 288;
	
	// whether to print each code update to the console
	let printMode = false;
	
	let mw = 8;
	let mh = 8;
	let msx = 0;
	let msy = 0;
	let mgx = 2;
	let mgy = 0;
	let mhLines = "";
	let mvLines = "";
	let mhArr = [];
	let mvArr = [];
	
	let offsetX = game.center.x - .5 * mw * kScale;
	let offsetY = .5 * availableHeight - .5 * mh * kScale;
	let vMode = "s";
	
	if( printCurrent )
	{
		console.log( getCurrentMazeData() );
		return;
	}
	
	editMode = true;

	game.onkeydown = function(evt) {
		if(evt.key === "p")
		{
			printMode = !printMode;
			updateMaze();
		}
		else
		if(evt.key === "t")
		{
			let mazeText = updateMaze();

			game.alert(`
				<textarea name="mazeCode">
				${mazeText}
				</textarea>
				`);
		}
		else
		if(["1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(evt.key))
		{
			if(vMode === "w")
			{
				mw = parseInt(evt.key);
				updateMaze();
			}
			else
			if(vMode === "h")
			{
				mh = parseInt(evt.key);
				updateMaze();
			}
		}
		else
			vMode = evt.key;
	};
	
	game.onafterdraw = function(ctx) {
		ctx.fillStyle = "orange";
		ctx.fillText(vMode, 20, 200);
	};

	game.onpressstart = function(point) {
		let x = CMGame.clamp(Math.round((point.x - offsetX) / kScale), 0, mw - 1);
		let y = CMGame.clamp(Math.round((point.y - offsetY) / kScale), 0, mh - 1);
		
		if(vMode === "v" || vMode === "g" || vMode === "s")
		{
			y = CMGame.clamp(Math.floor((point.y - offsetY) / kScale), 0, mh - 1);
		}
		
		if(vMode === "h" || vMode === "g" || vMode === "s")
		{
			x = CMGame.clamp(Math.floor((point.x - offsetX) / kScale), 0, mw - 1);
		}
		
		let proposedPoint = new CMPoint(x, y);
		
		switch(vMode)
		{
			case "v":
			{
				let canAddV = true;
				for(let i = 0; i < mvArr.length; i++)
				{
					let existingPoint = mvArr[i];
					if(existingPoint.isPoint(proposedPoint))
					{
						CMGame.pluckFrom(mvArr, existingPoint);
						updateMaze();
						return;
					}
				}
				
				if(mvLines === "")
					mvLines += "" + x + ", " + y;
				else
					mvLines += ", " + x + ", " + y;
				
				mvArr.push(new CMPoint(x, y));
				break;
			}

			case "h":
			{
				let canAddH = true;
				for(let i = 0; i < mhArr.length; i++)
				{
					let existingPoint = mhArr[i];
					if(existingPoint.isPoint(proposedPoint))
					{
						CMGame.pluckFrom(mhArr, existingPoint);
						updateMaze();
						return;
					}
				}
				
				if(mhLines === "")
					mhLines += "" + x + ", " + y;
				else
					mhLines += ", " + x + ", " + y;
				
				mhArr.push(new CMPoint(x, y));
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
			
			hs: mhLines,
			vs: mvLines,
			
			ha: mhArr,
			va: mvArr
		};
		
		offsetX = game.center.x - .5 * mw * kScale;
		offsetY = .5 * availableHeight - .5 * mh * kScale;
		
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
	 * @param {object|string} query - A direct query to use instead of URL search string
	 * @returns {string}
	 */
	function buildMazeFromQuery(query)
	{
		/*
			example URL query string: "mygame.url?w=3&h=5&sx=0&sy=0&gx=0&gy=0&h=0,1,2,2,4,4,5,5&v=3,2,0,0,4,8,9,1";
			
			example query object:
			{
				w:3,
				h:5,
				sx:0,
				sy:0,
				gx:0,
				gy:0,
				hs: "0,1,2,2,4,4,5,5",
				vs: "3,2,0,0,4,8,9,1",
				ha: [{x:0, y:1}, {x:2, y:2} .. etc.]
				va: [{x:3, y:2}, {x:0, y:0}.. etc.]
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
		let vLines = [];
		
		let hA = params.get("ha");
		if(hA && hA.length > 0)
		{
			hLines = [];
			for(let i = 0; i < hA.length; i++)
			{
				hLines.push(new CMPoint(hA[i].x, hA[i].y));
			}
		}
		else
		{
			let hString = params.get("hs") || "";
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
		}
		
		let vA = params.get("va");
		if(vA && vA.length > 0)
		{
			vLines = [];
			for(let i = 0; i < vA.length; i++)
			{
				vLines.push(new CMPoint(vA[i].x, vA[i].y));
			}
		}
		else
		{
			let vString = params.get("vs") || "";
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
		
		for(let i = 0; i < mazeHeightSquares; i++)
		{
			for(let j = 0; j < mazeWidthSquares; j++)
			{
				thisMazeDots.push(
					dot(j, i)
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
				wall(0, 0, ${mazeWidthSquares}, 0),
				wall(0, 0, 0, ${mazeHeightSquares}),
				wall(${mazeWidthSquares}, 0, 0, ${mazeHeightSquares}),
				wall(0, ${mazeHeightSquares}, ${mazeWidthSquares}, 0),
`;
		
		for(let line of hLines)
		{
				mazeCodeString +=
`				wall(${line.x}, ${line.y}, 1, 0),
`;
		}
		
		for(let line of vLines)
		{
				mazeCodeString +=
`				wall(${line.x}, ${line.y}, 0, 1),
`;
		}

		mazeCodeString +=
`			];
`;

		mazeCodeString += `
			for(let i = 0; i < ${mazeHeightSquares}; i++)
			{
				for(let j = 0; j < ${mazeWidthSquares}; j++)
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
	
	/**
	 * Gets all key details about the
	 * currently displayed maze.
	 * Mainly used for editing an existing
	 * maze to create a new one. The
	 * returned object has keys in these
	 * definitions, using a maze square as
	 * the main metric:
	 * w - width of maze (in squares)
	 * h - height of maze
	 * sx - starting square from left of maze
	 * sy - starting square from top of maze
	 * gx - goal square from left of maze
	 * gy - goal square from top of maze
	 * hs - string of horizontal point values
	 * vs - string of vertical point values 
	 * ox - top left x on screen
	 * oy - top left y on screen
	 *
	 * @returns {object}
	 */
	function getCurrentMazeData()
	{
		let hString = "",
			vString = "",
			hA = [],
			vA = [],
			maxWidth = 1,
			maxHeight = 1;
		
		for(let i = 0; i < thisMaze.length; i++)
		{
			let edge = thisMaze[i];
			
			let edgeX = Math.floor((edge.x - referenceOrigin.x) / kScale );
			let edgeY = Math.floor((edge.y - referenceOrigin.y) / kScale );
			
			let edgeWidth = Math.floor( edge.width / kScale );
			let edgeHeight = Math.floor( edge.height / kScale );
			
			if( edge.height <= 5) // horizontal
			{
				hA.push( edgeX );
				hA.push( edgeY );
				
				maxWidth = Math.max(maxWidth, edgeX + edgeWidth);
			}
			else // vertical
			{
				vA.push( edgeX );
				vA.push( edgeY );
				
				maxHeight = Math.max(maxHeight, edgeY + edgeHeight);
			}
		}
		
		let query = {
			w: maxWidth,
			h: maxHeight,
			sx: Math.floor((startingLine.x - referenceOrigin.x ) / kScale ),
			sy: Math.floor((startingLine.y - referenceOrigin.y ) / kScale ),
			gx: Math.floor((goal.x - referenceOrigin.x ) / kScale ),
			gy: Math.floor((goal.y - referenceOrigin.y ) / kScale ),
			hs: hA.join(","),
			vs: vA.join(","),
			ox: referenceOrigin.x,
			oy: referenceOrigin.y,
			url: ""
		};
		
		let search = `w=${query.w}&h=${query.h}` +
			`&sx=${query.sx}&sy=${query.sy}` +
			`&gx=${query.gx}&gy=${query.gy}` +
			`&ox=${query.ox}&oy=${query.oy}` +
			`&hs=${query.hs}&vs=${query.vs}`;
		
		query.url = "https://collegemathgames/games/maze-compute/index.html?" + search;
		
		return query;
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
	game.onrightclick = CMGame.noop;
}