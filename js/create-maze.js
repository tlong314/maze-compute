/**
 * Brings up a new maze. Can be
 * called with the index in the
 * order of mazes, or by calling
 * for a specific maze by name
 * (e.g., for testing).
 * @param {number|string} mazeId - A maze index or name reference
 */
function createMaze(mazeId)
{
	resetValues();
	
	const mazeNames = [
		"one up",
		"multiple up",
		"one left",
		"one right",	
		"gun right", // v<
		
		"gun right up", // v<
		"hook right", // v<
		"side z", // v<
		
		"N", // mirror
		
		// seems like a big jump...
		"platforms",
		
		"hollow walls",
		"small bends 1",
		"big middle 1", // v-move outer wall...
		"long to corner", // v- move bottom wall to top
		
		"all numbers", // v- mirror
		
		// Awarded all functions
		
		// tutorials
		"all turn around", // v-taller/shorter
		"all corner", // v-mirror
		"all go around", // v-mirror
		"all zigzag", // v-mirror
		
		// free-for-all
		"small bends 2", // put wall at h0,2, remove v4,3,move5,3 down (see 2.2)
		// "small bends 2.2",
		
		"curl out", // move bottom line to other side of goal
		
		"m 2", // mirror (move goal and start)
		
		"squiggles", // move goal?
		
		"combo 1", // turn sideways
		
		"around left", // tedious? move goal down one to the left one
		
		"M", // mirror (switch start and goal)
		
		"bull 3", // move goal and start
		
		"up down small", // mirror?
		"stairs", // move goal one to the left
		
		"fingers", // move bottom finger line right one
		
		"small bends 3", // make this variation for 1?
		
		"first custom", // move goal? maybe open wall at dip
		"too tall", // move horizontal block on third column to far right
		
		"bull", // make bull 2 = bull 1.2, put bull 3 earlier
		// "bull 2",
		
		"all complex once",
		
		"all once"
	];
	
	let mazeName;
	if(typeof mazeId === "string")
		mazeName = mazeId;
	else
		mazeName = mazeNames[mazeId];
	
	console.log("Maze name: " + mazeName);
	
	// last maze has no goal (you escape!)
	if(mazeName === "all once")
		hiddenGoal = true;
	else
		hiddenGoal = false;
	
	switch(mazeId)
	{
		case 0:
		{
			// Restarting from won game
			if(document.body.classList.contains("game-won")
			)
			{
				document.body.classList.remove("game-won");
			}
			
			$id("runMazeBtn").classList.add("blue-highlight");
			break;
		}
		case 1:
		{
			$id("programmedInstructionsSpan").classList.remove("hidden");
			$id("movesDisplay").classList.remove("hidden");
			
			$id("runMazeBtn").classList.remove("blue-highlight");
			
			setTimeout(function() {
				$id("runMazeBtn").classList.add("blue-highlight");
			}, 1000);
			break;
		}
		case 2:
		{
			$id("leftBtn").classList.remove("hidden");
			
			$id("leftBtn").classList.add("blue-highlight");
			
			$id("deleteBtn").classList.remove("hidden");
			
			$id("addMoveSpan").innerHTML = "Add move or start engine:";
			break;
		}
		case 3:
		{
			$id("leftBtn").classList.remove("blue-highlight");
			
			$id("rightBtn").classList.remove("hidden");
			
			$id("rightBtn").classList.add("blue-highlight");
			break;
		}
		case 4:
		{
			$id("rightBtn").classList.remove("blue-highlight");
			
			$id("advanceBtn").classList.remove("hidden");
			
			$id("advanceBtn").classList.add("blue-highlight");
			
			$id("stepInput").classList.remove("hidden");
			break;
		}
		case 5:
		{
			$id("advanceBtn").classList.remove("blue-highlight");
			
			$id("addMoveSpan").classList.add("hidden");
			break;
		}
		case 15:
		{
			// 10 mazes after tutorial...
			$id("fBtn").classList.add("blue-highlight");
			
			$id("fBtn").classList.add("blue-highlight-long");		
			
			$id("fBtn").classList.remove("hidden");
			break;
		}
		case 16:
		{
			$id("fBtn").classList.remove("blue-highlight");
			
			$id("fBtn").classList.remove("blue-highlight-long");
			break;
		}
	}
	
	game.removeSprites(thisMaze);
	game.removeSprites(thisMazeDots);
	
	thisMaze = [];
	thisMazeDots = [];
	
	switch(mazeName)
	{
		// For testing/designing. Not a real maze.
		case "edit":
		{
			enableMazeEditor();
			break;
		}
		
		case "all once":
		{
			referenceOrigin.x = game.center.x - .5 * 8 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 8 * kScale;
			
			startingLine.x = referenceOrigin.x + 6 * kScale;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 1 * kScale;
			
			// outside of maze!
			goal.y = referenceOrigin.y + 8 * kScale;
			
			thisMaze = [
				wall(0, 0, 8, 0),
				wall(0, 0, 0, 8),
				wall(8, 0, 0, 8),
				wall(0, 8, 1, 0),
				wall(2, 8, 6, 0),
				wall(7, 1, 1, 0),
				wall(5, 1, 1, 0),
				wall(4, 1, 1, 0),
				wall(3, 1, 1, 0),
				wall(0, 1, 1, 0),
				wall(1, 1, 1, 0),
				wall(1, 2, 1, 0),
				wall(2, 2, 1, 0),
				wall(3, 2, 1, 0),
				wall(4, 2, 1, 0),
				wall(5, 2, 1, 0),
				wall(6, 3, 1, 0),
				wall(1, 4, 1, 0),
				wall(2, 4, 1, 0),
				wall(1, 3, 1, 0),
				wall(2, 6, 1, 0),
				wall(2, 5, 1, 0),
				wall(3, 5, 1, 0),
				wall(4, 5, 1, 0),
				wall(4, 6, 1, 0),
				wall(3, 7, 1, 0),
				wall(1, 7, 1, 0),
				wall(5, 7, 1, 0),
				wall(7, 7, 1, 0),
				wall(6, 6, 1, 0),
				wall(6, 5, 1, 0),
				wall(0, 3, 1, 0),
				wall(7, 1, 0, 1),
				wall(3, 1, 0, 1),
				wall(1, 2, 0, 1),
				wall(3, 2, 0, 1),
				wall(5, 2, 0, 1),
				wall(5, 3, 0, 1),
				wall(4, 3, 0, 1),
				wall(4, 4, 0, 1),
				wall(6, 3, 0, 1),
				wall(7, 4, 0, 1),
				wall(6, 6, 0, 1),
				wall(5, 7, 0, 1),
				wall(1, 7, 0, 1),
				wall(1, 5, 0, 1),
				wall(2, 5, 0, 1),
				wall(2, 3, 0, 1),
				wall(5, 5, 0, 1),
				wall(4, 6, 0, 1),
				wall(3, 7, 0, 1),
				wall(1, 6, 0, 1),
			];

			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			break;
		}
		
		case "all numbers":
		{
			referenceOrigin.x = game.center.x - .5 * 9 * kScale;
			referenceOrigin.y = 288 - 8 * kScale - 8;
			
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 3 * kScale;
			
			goal.x = referenceOrigin.x + 8 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 9, 0),
				wall(0, 0, 0, 8),
				wall(9, 0, 0, 8),
				wall(0, 8, 9, 0),
				wall(1, 1, 1, 0),
				wall(2, 1, 1, 0),
				wall(4, 1, 1, 0),
				wall(3, 1, 1, 0),
				wall(7, 7, 1, 0),
				wall(6, 7, 1, 0),
				wall(5, 7, 1, 0),
				wall(4, 7, 1, 0),
				wall(1, 7, 1, 0),
				wall(2, 7, 1, 0),
				wall(1, 6, 1, 0),
				wall(2, 6, 1, 0),
				wall(3, 6, 1, 0),
				wall(2, 2, 1, 0),
				wall(3, 3, 1, 0),
				wall(4, 4, 1, 0),
				wall(5, 5, 1, 0),
				wall(4, 5, 1, 0),
				wall(3, 5, 1, 0),
				wall(5, 1, 1, 0),
				wall(5, 6, 1, 0),
				wall(6, 6, 1, 0),
				wall(4, 2, 1, 0),
				wall(3, 2, 1, 0),
				wall(1, 4, 1, 0),
				wall(8, 0, 0, 1),
				wall(7, 0, 0, 1),
				wall(8, 1, 0, 1),
				wall(8, 2, 0, 1),
				wall(8, 3, 0, 1),
				wall(8, 4, 0, 1),
				wall(8, 5, 0, 1),
				wall(8, 6, 0, 1),
				wall(7, 1, 0, 1),
				wall(7, 2, 0, 1),
				wall(7, 3, 0, 1),
				wall(7, 4, 0, 1),
				wall(7, 5, 0, 1),
				wall(1, 6, 0, 1),
				wall(1, 5, 0, 1),
				wall(1, 4, 0, 1),
				wall(1, 3, 0, 1),
				wall(1, 2, 0, 1),
				wall(3, 4, 0, 1),
				wall(3, 3, 0, 1),
				wall(4, 3, 0, 1),
				wall(6, 1, 0, 1),
				wall(6, 2, 0, 1),
				wall(6, 3, 0, 1),
				wall(5, 3, 0, 1),
				wall(6, 4, 0, 1),
				wall(2, 5, 0, 1),
				wall(2, 2, 0, 1),
				wall(2, 3, 0, 1),
				wall(4, 6, 0, 1),
				wall(4, 1, 0, 1),
			];

			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 9; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "bull":
		{
						
			referenceOrigin.x = game.center.x - .5 * 6 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 6 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 0 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 6, 0),
				wall(0, 0, 0, 6),
				wall(6, 0, 0, 6),
				wall(0, 6, 6, 0),
				wall(2, 1, 1, 0),
				wall(0, 2, 1, 0),
				wall(2, 3, 1, 0),
				wall(3, 3, 1, 0),
				wall(4, 1, 1, 0),
				wall(0, 5, 1, 0),
				wall(1, 5, 1, 0),
				wall(1, 4, 1, 0),
				wall(5, 3, 1, 0),
				wall(4, 4, 1, 0),
				wall(1, 0, 0, 1),
				wall(1, 2, 0, 1),
				wall(5, 0, 0, 1),
				wall(4, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(2, 1, 0, 1),
				wall(2, 2, 0, 1),
				wall(2, 4, 0, 1),
				wall(4, 4, 0, 1),
				wall(4, 5, 0, 1),
				wall(5, 4, 0, 1),
				wall(3, 3, 0, 1),
				wall(3, 4, 0, 1),
				wall(5, 2, 0, 1),
				wall(3, 1, 0, 1),
			];

			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "bull 2":
		{
			referenceOrigin.x = game.center.x - .5 * 6 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 6 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 0 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 6, 0),
				wall(0, 0, 0, 6),
				wall(6, 0, 0, 6),
				wall(0, 6, 6, 0),
				wall(2, 1, 1, 0),
				wall(0, 2, 1, 0),
				wall(2, 3, 1, 0),
				wall(3, 3, 1, 0),
				wall(4, 1, 1, 0),
				wall(0, 5, 1, 0),
				wall(1, 5, 1, 0),
				wall(1, 4, 1, 0),
				wall(5, 3, 1, 0),
				wall(1, 0, 0, 1),
				wall(1, 2, 0, 1),
				wall(5, 0, 0, 1),
				wall(4, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(2, 1, 0, 1),
				wall(2, 2, 0, 1),
				wall(2, 4, 0, 1),
				wall(4, 4, 0, 1),
				wall(4, 5, 0, 1),
				wall(5, 4, 0, 1),
				wall(3, 3, 0, 1),
				wall(3, 4, 0, 1),
				wall(5, 2, 0, 1),
				wall(3, 1, 0, 1),
			];

			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "bull 3":
		{
			referenceOrigin.x = game.center.x - .5 * 6 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 6 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 0 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 6, 0),
				wall(0, 0, 0, 6),
				wall(6, 0, 0, 6),
				wall(0, 6, 6, 0),
				wall(2, 3, 1, 0),
				wall(3, 3, 1, 0),
				wall(0, 5, 1, 0),
				wall(1, 5, 1, 0),
				wall(1, 4, 1, 0),
				wall(1, 0, 0, 1),
				wall(1, 2, 0, 1),
				wall(5, 0, 0, 1),
				wall(4, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(2, 1, 0, 1),
				wall(2, 2, 0, 1),
				wall(4, 4, 0, 1),
				wall(4, 5, 0, 1),
				wall(5, 4, 0, 1),
				wall(3, 3, 0, 1),
				wall(3, 4, 0, 1),
				wall(5, 2, 0, 1),
				wall(3, 1, 0, 1),
				wall(4, 0, 0, 1),
			];

			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "all complex once":
		{
			referenceOrigin.x = game.center.x - .5 * 5 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 6 * kScale;
			
			startingLine.x = referenceOrigin.x + 3 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 2 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMaze = [
				wall(0, 0, 5, 0),
				wall(0, 0, 0, 6),
				wall(5, 0, 0, 6),
				wall(0, 6, 5, 0),
				wall(0, 5, 1, 0),
				wall(1, 4, 1, 0),
				wall(2, 5, 1, 0),
				wall(2, 2, 1, 0),
				wall(4, 1, 1, 0),
				wall(3, 3, 1, 0),
				wall(3, 4, 1, 0),
				wall(2, 5, 0, 1),
				wall(3, 4, 0, 1),
				wall(3, 0, 0, 1),
				wall(3, 1, 0, 1),
				wall(2, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(4, 1, 0, 1),
				wall(1, 0, 0, 1),
				wall(1, 1, 0, 1),
				wall(1, 3, 0, 1),
				wall(2, 2, 0, 1),
				wall(2, 3, 0, 1),
				wall(4, 4, 0, 1),
			];

			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "m 2":
		{
			referenceOrigin.x = game.center.x - .5 * 4 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 3 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMaze = [
				wall(0, 0, 4, 0),
				wall(0, 0, 0, 3),
				wall(4, 0, 0, 3),
				wall(0, 3, 4, 0),
				wall(0, 2, 1, 0),
				wall(3, 2, 1, 0),
				wall(2, 1, 0, 1),
				wall(2, 0, 0, 1),
				wall(1, 1, 0, 1),
				wall(3, 1, 0, 1),
			];

			for(let i = 0; i < 3; i++)
			{
				for(let j = 0; j < 4; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "all turn around":
		{
			referenceOrigin.x = game.center.x - .5 * 1 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 5 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 0 * kScale;
			
			goal.x = referenceOrigin.x + 0 * kScale;
			goal.y = referenceOrigin.y + 4 * kScale;
			
			thisMaze = [
				wall(0, 0, 1, 0),
				wall(0, 0, 0, 5),
				wall(1, 0, 0, 5),
				wall(0, 5, 1, 0),
			];

			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 1; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "all corner":
		{
			referenceOrigin.x = game.center.x - .5 * 5 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 5 * kScale;
			
			startingLine.x = referenceOrigin.x + 3 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 2 * kScale;
			
			thisMaze = [
				wall(0, 0, 5, 0),
				wall(0, 0, 0, 5),
				wall(5, 0, 0, 5),
				wall(0, 5, 5, 0),
				wall(3, 1, 1, 0),
				wall(2, 1, 1, 0),
				wall(1, 1, 1, 0),
				wall(0, 2, 1, 0),
				wall(2, 3, 1, 0),
				wall(3, 3, 1, 0),
				wall(4, 4, 1, 0),
				wall(2, 4, 1, 0),
				wall(3, 4, 0, 1),
				wall(1, 3, 0, 1),
				wall(1, 2, 0, 1),
				wall(2, 2, 0, 1),
				wall(3, 2, 0, 1),
				wall(4, 2, 0, 1),
				wall(4, 1, 0, 1),
				wall(2, 0, 0, 1),
			];

			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "all zigzag":
		{
			referenceOrigin.x = game.center.x - .5 * 5 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 7 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 6 * kScale;
			
			goal.x = referenceOrigin.x + 1 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 5, 0),
				wall(0, 0, 0, 7),
				wall(5, 0, 0, 7),
				wall(0, 7, 5, 0),
				wall(0, 5, 1, 0),
				wall(0, 3, 1, 0),
				wall(1, 2, 1, 0),
				wall(2, 1, 1, 0),
				wall(4, 1, 1, 0),
				wall(3, 3, 1, 0),
				wall(2, 4, 1, 0),
				wall(2, 5, 1, 0),
				wall(3, 6, 1, 0),
				wall(4, 4, 1, 0),
				wall(1, 0, 0, 1),
				wall(1, 1, 0, 1),
				wall(2, 0, 0, 1),
				wall(3, 1, 0, 1),
				wall(3, 2, 0, 1),
				wall(4, 2, 0, 1),
				wall(3, 4, 0, 1),
				wall(2, 2, 0, 1),
				wall(2, 3, 0, 1),
				wall(1, 6, 0, 1),
				wall(2, 6, 0, 1),
				wall(4, 5, 0, 1),
				wall(4, 4, 0, 1),
				wall(1, 3, 0, 1),
			];

			for(let i = 0; i < 7; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}

			break;
		}
		
		case "all go around":
		{						
			referenceOrigin.x = game.center.x - .5 * 5 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 6 * kScale;
			
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 0 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 5, 0),
				wall(0, 0, 0, 6),
				wall(5, 0, 0, 6),
				wall(0, 6, 5, 0),
				wall(3, 6, 1, 0),
				wall(2, 6, 1, 0),
				wall(1, 6, 1, 0),
				wall(0, 6, 1, 0),
				wall(4, 6, 1, 0),
				wall(3, 3, 1, 0),
				wall(2, 3, 1, 0),
				wall(1, 3, 1, 0),
				wall(1, 2, 1, 0),
				wall(2, 1, 1, 0),
				wall(3, 2, 1, 0),
				wall(4, 5, 1, 0),
				wall(1, 0, 0, 1),
				wall(1, 1, 0, 1),
				wall(1, 2, 0, 1),
				wall(1, 3, 0, 1),
				wall(1, 4, 0, 1),
				wall(2, 0, 0, 1),
				wall(4, 1, 0, 1),
				wall(3, 2, 0, 1),
				wall(3, 3, 0, 1),
				wall(3, 4, 0, 1),
				wall(4, 4, 0, 1),
				wall(5, 5, 0, 1),
				wall(5, 4, 0, 1),
				wall(5, 2, 0, 1),
				wall(5, 3, 0, 1),
				wall(5, 1, 0, 1),
				wall(5, 0, 0, 1),
				wall(2, 5, 0, 1),
				wall(2, 4, 0, 1),
			];

			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			break;
		}
		
		case "first custom":
		{
			referenceOrigin.x = game.center.x - .5 * 8 * kScale;
			referenceOrigin.y = 284 - 8 * kScale;
			
			startingLine.x = referenceOrigin.x + 1 * kScale;
			startingLine.y = referenceOrigin.y + 7 * kScale;
			
			goal.x = referenceOrigin.x + 2 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMaze = [
				wall(0, 0, 8, 0),
				wall(0, 0, 0, 8),
				wall(8, 0, 0, 8),
				wall(0, 8, 8, 0),
				wall(3, 5, 1, 0),
				wall(5, 5, 1, 0),
				wall(6, 4, 1, 0),
				wall(5, 4, 1, 0),
				wall(4, 4, 1, 0),
				wall(6, 6, 1, 0),
				wall(5, 6, 1, 0),
				wall(6, 3, 1, 0),
				wall(6, 2, 1, 0),
				wall(5, 2, 1, 0),
				wall(5, 1, 1, 0),
				wall(6, 1, 1, 0),
				wall(7, 2, 1, 0),
				wall(3, 1, 1, 0),
				wall(2, 1, 1, 0),
				wall(2, 2, 1, 0),
				wall(1, 2, 1, 0),
				wall(2, 3, 1, 0),
				wall(1, 4, 1, 0),
				wall(0, 4, 1, 0),
				wall(0, 5, 1, 0),
				wall(2, 6, 1, 0),
				wall(3, 6, 1, 0),
				wall(1, 7, 1, 0),
				wall(2, 4, 1, 0),
				wall(7, 5, 1, 0),
				wall(2, 5, 0, 1),
				wall(2, 4, 0, 1),
				wall(1, 3, 0, 1),
				wall(3, 2, 0, 1),
				wall(5, 2, 0, 1),
				wall(4, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(4, 3, 0, 1),
				wall(4, 7, 0, 1),
				wall(3, 6, 0, 1),
				wall(5, 7, 0, 1),
				wall(6, 6, 0, 1),
				wall(7, 5, 0, 1),
				wall(1, 1, 0, 1),
				wall(1, 0, 0, 1),
				wall(7, 7, 0, 1),
				wall(1, 6, 0, 1),
				wall(3, 4, 0, 1),
				wall(4, 4, 0, 1),
			];

			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			break;
		}
		
		case "up down small":
		{
			referenceOrigin.x = game.center.x - 1.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 5 * kScale;
			
			goal.x = referenceOrigin.x;
			goal.y = referenceOrigin.y + 3 * kScale;
			
			thisMaze = [
				wall(0,
					0,
					3,
					0),
				
				wall(0,
					0,
					0,
					6),
				
				wall(3,
					0,
					0,
					6),
					
				wall(0,
					6,
					3,
					0),
				
				wall(0, 1, 1, 0),
				wall(2, 1, 0, 1),
				wall(2, 3, 1, 0),
				wall(0, 2, 0, 1),
				wall(1, 2, 1, 0),
				wall(1, 2, 0, 3),
				wall(0, 4, 1, 0),
				wall(2, 3, 0, 1),
				wall(2, 5, 0, 1),
				wall(1, 5, 1, 0),
			];
			
			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 3; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		
		case "one up":
		{
			referenceOrigin.x = game.center.x - .5 * kScale;
			referenceOrigin.y = 4 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x;
			goal.y = referenceOrigin.y;
			
			thisMaze = [
				wall(0,
					0,
					1,
					0),
				
				wall(0,
					0,
					0,
					2),
				
				wall(1,
					0,
					0,
					2),
					
				wall(0,
					2,
					1,
					0)
			];
			
			break;
		}
		case "multiple up":
		{
			referenceOrigin.x = game.center.x - .5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 3 * kScale;
			
			goal.x = referenceOrigin.x;
			goal.y = referenceOrigin.y;
			
			thisMaze = [
				wall(0,
					0,
					1,
					0),
				
				wall(0,
					0,
					0,
					4),
				
				wall(1,
					0,
					0,
					4),
				
				wall(0,
					4,
					1,
					0),
			];
			
			thisMazeDots = [
				dot(0,
					1),
				dot(0,
					2)
			];
			
			break;
		}
		case "one left":
		{
			referenceOrigin.x = game.center.x - 1 * kScale;
			referenceOrigin.y = 3 * kScale;
			
			startingLine.x = referenceOrigin.x + 1 * kScale;
			startingLine.y = referenceOrigin.y;
			
			goal.x = referenceOrigin.x;
			goal.y = referenceOrigin.y;
			
			thisMaze = [
				wall(0,
					0,
					0,
					1),
			
				wall(0,
					0,
					2,
					0),
				
				wall(0,
					1,
					2,
					0),
				
				wall(2,
					0,
					0,
					1),
			];
			
			break;
		}
		case "one right":
		{
			referenceOrigin.x = game.center.x - 1 * kScale;
			referenceOrigin.y = 3 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y;
			
			goal.x = referenceOrigin.x + 1 * kScale;
			goal.y = referenceOrigin.y;
			
			thisMaze = [
				wall(0,
					0,
					0,
					1),
			
				wall(0,
					0,
					2,
					0),
				
				wall(0,
					1,
					2,
					0),
				
				wall(2,
					0,
					0,
					1),
			];
			
			break;
		}
		
		case "gun right":
		{
			referenceOrigin.x = game.center.x - 2 * kScale;
			referenceOrigin.y = 2.5 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 2 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [
				dot(0,
					0),
				dot(0,
					1),
				dot(1,
					0),
				dot(2,
					0)
			];
			
			thisMaze = [
				wall(0,
					0,
					4,
					0),
				
				wall(0,
					0,
					0,
					3),
				
				wall(0,
					3,
					1,
					0),
				
				wall(1,
					1,
					0,
					2),
				
				wall(1,
					1,
					3,
					0),
				
				wall(4,
					0,
					0,
					1)
			];
			break;
		}
		
		case "gun right up":
		{
			referenceOrigin.x = 3.5 * kScale;
			referenceOrigin.y = 3 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y - 1 * kScale;
			
			thisMaze = [
				wall(0,
					1,
					0,
					1),
			
				wall(0,
					1,
					3,
					0),

				wall(3,
					-1,
					1,
					0),

				wall(3,
					-1,
					0,
					2),
				
				wall(3,
					0,
					0,
					1),
				
				wall(0,
					2,
					4,
					0),
				
				wall(0,
					2,
					4,
					0),
				
				wall(4,
					-1,
					0,
					3)
			];
			
			thisMazeDots = [
				dot(1,
					1),
				dot(2,
					1),
				dot(3,
					1),
				dot(3,
					0)
			];
			break;
		}
		case "hook right":
		{
			referenceOrigin.x = game.center.x - 1.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 2 * kScale;
			
			goal.x = referenceOrigin.x + 2 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMazeDots = [
				dot(0,
					0),
				dot(0,
					1),
				dot(1,
					0),
				dot(2,
					0)
			];
			
			thisMaze = [
				wall(0,
					0,
					3,
					0),
				
				wall(0,
					0,
					0,
					3),
				
				wall(0,
					3,
					1,
					0),
				
				wall(1,
					1,
					0,
					2),
				
				wall(1,
					1,
					1,
					0),
				
				wall(2,
					1,
					0,
					1),
				
				wall(3,
					0,
					0,
					2),
				
				wall(2,
					2,
					1,
					0),
			];
			
			break;
		}
		
		case "side z":
		{
			referenceOrigin.x = game.center.x - 1 * kScale;
			referenceOrigin.y = 1.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 6 * kScale;
			
			goal.x = referenceOrigin.x + 1 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [
				dot(1, 1),
				dot(1, 2),
				dot(1, 3),
				
				dot(0, 3),
				dot(0, 4),
				dot(0, 5)
			];
			
			thisMaze = [
				wall(1, 0, 0, 3),
				wall(1, 0, 1, 0),
				wall(2, 0, 0, 4),
				wall(1, 4, 1, 0),
				
				wall(0, 3, 1, 0),
				wall(1, 4, 0, 3),
				wall(0, 7, 1, 0),
				wall(0, 3, 0, 4)
			];
			
			break;
		}
		case "M":
		{
			referenceOrigin.x = game.center.x - 2 * kScale;
			referenceOrigin.y = 2.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 4 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 4; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0, 0, 4, 0),
				wall(0, 0, 0, 5),
				wall(0, 5, 4, 0),
				wall(4, 0, 0, 5),
				
				wall(1, 1, 0, 4),
				wall(2, 0, 0, 4),
				wall(3, 1, 0, 4),
			];
			
			break;
		}
		case "N":
		{
			referenceOrigin.x = game.center.x - 1.5 * kScale;
			referenceOrigin.y = 2.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 0 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 2 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 3; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0, 0, 3, 0),
				wall(0, 0, 0, 5),
				wall(0, 5, 3, 0),
				wall(3, 0, 0, 5),
				
				wall(1, 1, 0, 4),
				wall(2, 0, 0, 4)
			];
			
			break;
		}
		case "curl out":
		{
			referenceOrigin.x = game.center.x - 3.5 * kScale;
			referenceOrigin.y = 1.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 3 * kScale;
			startingLine.y = referenceOrigin.y + 3 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 6 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 7; i++)
			{
				for(let j = 0; j < 7; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					7,
					0),
				
				wall(0,
					0,
					0,
					7),
				
				wall(0,
					7,
					7,
					0),
				
				wall(7,
					0,
					0,
					7),
				
				wall(1,
					1,
					4,
					0),
				
				wall(4,
					0,
					0,
					1),
				
				wall(1,
					2,
					0,
					4),
				
				wall(1,
					6,
					5,
					0),
				
				wall(4,
					6,
					0,
					1),
				
				wall(2,
					2,
					2,
					0),
				
				wall(7,
					1,
					0,
					1),
				
				wall(5,
					2,
					0,
					2),
				
				wall(5,
					2,
					1,
					0),
				
				wall(5,
					4,
					1,
					0),
				
				wall(6,
					3,
					0,
					1),
				
				wall(6,
					1,
					0,
					1),
				
				wall(2,
					2,
					0,
					3),
				
				wall(4,
					2,
					0,
					2),
				
				wall(3,
					3,
					0,
					1),
				
				wall(3,
					4,
					1,
					0),
				
				wall(2,
					5,
					5,
					0)
			];
			
			break;
		}
		case "squiggles":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.25 * kScale;
			
			// origially, 3, 4
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 7 * kScale;
			goal.y = referenceOrigin.y + 2 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					8,
					0),
				
				wall(8,
					0,
					0,
					8),
				
				wall(1,
					1,
					3,
					0),
				
				wall(5,
					1,
					2,
					0),
				
				wall(0,
					2,
					3,
					0),
				
				wall(4,
					2,
					1,
					0),
				
				wall(6,
					2,
					2,
					0),
				
				wall(2,
					4,
					1,
					0),
				
				wall(4,
					4,
					1,
					0),
				
				wall(6,
					4,
					1,
					0),
				
				wall(1,
					5,
					2,
					0),
				
				wall(4,
					5,
					2,
					0),
				
				wall(1,
					6,
					2,
					0),
				
				wall(4,
					6,
					2,
					0),
				
				wall(2,
					7,
					3,
					0),
				
				wall(6,
					7,
					1,
					0),
				
				//
				
				wall(3,
					1,
					0,
					1),
				
				wall(5,
					1,
					0,
					2),
				
				wall(7,
					1,
					0,
					1),
				
				wall(2,
					2,
					0,
					2),
				
				wall(1,
					3,
					0,
					2),
				
				wall(3,
					3,
					0,
					1),
				
				wall(4,
					2,
					0,
					2),
				
				wall(6,
					2,
					0,
					3),
				
				wall(7,
					4,
					0,
					1),
					
				wall(7,
					6,
					0,
					1),
				
				wall(7,
					6,
					1,
					0),
				
				wall(7,
					3,
					1,
					0),
				
				wall(3,
					5,
					0,
					1),
				
				wall(4,
					5,
					0,
					1),
				
				wall(1,
					6,
					0,
					1),
				
				wall(3,
					7,
					0,
					1),
			];
			
			break;
		}
		case "platforms":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 7 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					5),
				
				wall(0,
					5,
					8,
					0),
				
				wall(8,
					0,
					0,
					5),
				
				wall(1,
					3,
					3,
					0),
				
				wall(1,
					3,
					3,
					0),
				
				wall(5,
					3,
					2,
					0),
				
				wall(0,
					4,
					3,
					0),
				
				wall(4,
					4,
					1,
					0),
				
				wall(6,
					4,
					1,
					0),
				
				wall(1,
					2,
					5,
					0),
				
				wall(0,
					1,
					1,
					0),
				
				wall(7,
					1,
					0,
					2),
				
				wall(6,
					1,
					1,
					0),
				
				wall(2,
					1,
					2,
					0),
				
				wall(4,
					1,
					0,
					1),
				
				wall(5,
					0,
					0,
					0),
				
				wall(7,
					1,
					1,
					0),
				
				wall(4,
					1,
					1,
					0)
			];
			
			break;
		}
		case "around left":
		{
			referenceOrigin.x = game.center.x - 3 * kScale;
			referenceOrigin.y = 1.25 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 7 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					6,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					6,
					0),
				
				wall(6,
					0,
					0,
					8),
				
				wall(1, 1, 2, 0),
				wall(5, 0, 0, 5),
				wall(2, 1, 0, 1),
				wall(1, 2, 1, 0),
				
				wall(3, 1, 0, 6),
				wall(4, 1, 0, 4),
				
				wall(1, 7, 1, 0),
				wall(3, 7, 3, 0),
				wall(4, 5, 1, 0),
				
				wall(1, 2, 0, 3),
				wall(0, 6, 2, 0),
				
				wall(2, 3, 0, 3),
				
				wall(4, 6, 2, 0),
			];
			break;
		}
		case "hollow walls":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.25 * kScale;
			
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 7 * kScale;
			
			goal.x = referenceOrigin.x + 7 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					8,
					0),
				
				wall(8,
					0,
					0,
					8),
				
				rect(0, 0, 1, 1),
				// rect(1, 1, 1, 1),
				rect(2, 1, 1, 1),
				
				rect(3, 0, 2, 1),
				rect(4, 1, 1, 1),
				
				rect(1, 4, 1, 2),
				// rect(2, 3, 2, 1),
				rect(3, 3, 2, 1),
				
				rect(6, 1, 1, 3),
				
				rect(7, 2, 1, 1),
				// rect(5, 3, 1, 1),
				rect(5, 4, 1, 1),
				
				// rect(4, 4, 1, 1),
				rect(1, 2, 1, 1),
					// rect(0, 3, 1, 1),
				
				rect(3, 5, 2, 1),
				
				rect(6, 5, 1, 1),
				
				rect(1, 7, 1, 1),
				rect(3, 7, 1, 1),
				rect(5, 7, 1, 1),
				rect(7, 7, 1, 1),
			];
			break;
		}
		case "stairs":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.25 * kScale;
			
			startingLine.x = referenceOrigin.x + 4 * kScale;
			startingLine.y = referenceOrigin.y + 7 * kScale;
			
			goal.x = referenceOrigin.x + 7 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					8,
					0),
				
				wall(8,
					0,
					0,
					8),
			];
			
			for(let row = 0; row < 7; row++)
			{
				for(let col = row % 2; col < 8; col += 2)
				{
					if(col < 7)
						thisMaze.push(
							wall(col + 1, row, 1, 0)
						);
					
					thisMaze.push(
						wall(col + 1, row, 0, 1)
					);
				}
			}
			break;
		}
		
		case "small bends 1":
		{
			referenceOrigin.x = game.center.x - 2.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 5 * kScale;
			
			goal.x = referenceOrigin.x + 3 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					5,
					0),
				
				wall(0,
					0,
					0,
					6),
				
				wall(0,
					6,
					5,
					0),
				
				wall(5,
					0,
					0,
					6),
				
				wall(2, 0, 0, 2),
				wall(4, 0, 0, 2),
				wall(3, 1, 1, 0),
				wall(1, 1, 0, 1),
				wall(1, 2, 2, 0),
				wall(3, 2, 0, 1),
				wall(4, 3, 1, 0),
				wall(1, 3, 1, 0),
				wall(0, 4, 1, 0),
				
				wall(2, 3, 0, 1),
				wall(2, 4, 2, 0),
				
				wall(1, 4, 0, 1),
				wall(2, 5, 2, 0),
				
				wall(4, 3, 0, 2),
			];
			
			break;
		}
		
		case "small bends 2":
		{
			referenceOrigin.x = game.center.x - 2.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 5 * kScale;
			
			goal.x = referenceOrigin.x + 4 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					5,
					0),
				
				wall(0,
					0,
					0,
					6),
				
				wall(0,
					6,
					5,
					0),
				
				wall(5,
					0,
					0,
					6),
				
				wall(2, 0, 0, 1),
				wall(4, 0, 0, 2),
				wall(3, 1, 1, 0),
				wall(1, 1, 0, 1),
				wall(1, 2, 2, 0),
				wall(3, 2, 0, 1),
				wall(3, 3, 2, 0),
				wall(1, 3, 1, 0),
				wall(0, 4, 1, 0),
				
				wall(2, 3, 0, 1),
				wall(2, 4, 2, 0),
				
				wall(1, 4, 0, 1),
				wall(2, 5, 2, 0),
				
				wall(4, 3, 0, 2),
			];
			
			break;
		}
		
		case "small bends 2.2":
		{
			referenceOrigin.x = game.center.x - 2.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 5 * kScale;
			
			goal.x = referenceOrigin.x + 4 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					5,
					0),
				
				wall(0,
					0,
					0,
					6),
				
				wall(0,
					6,
					5,
					0),
				
				wall(5,
					0,
					0,
					6),
				
				wall(2, 0, 0, 1),
				wall(4, 1, 1, 0),
				wall(4, 1, 0, 1),
				wall(3, 1, 1, 0),
				wall(1, 1, 0, 1),
				wall(1, 2, 2, 0),
				
				wall(0, 2, 1, 0),
				
				wall(3, 2, 0, 1),
				wall(3, 3, 1, 0),
				wall(1, 3, 1, 0),
				wall(0, 4, 1, 0),
				
				wall(2, 3, 0, 1),
				wall(2, 4, 3, 0),
				
				wall(1, 4, 0, 1),
				wall(2, 5, 2, 0),
				
				wall(4, 4, 0, 1),
			];
			
			break;
		}
		
		case "small bends 3":
		{
			referenceOrigin.x = game.center.x - 2.5 * kScale;
			referenceOrigin.y = 2 * kScale;
			
			startingLine.x = referenceOrigin.x + 2 * kScale;
			startingLine.y = referenceOrigin.y + 5 * kScale;
			
			goal.x = referenceOrigin.x + 4 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 6; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					5,
					0),
				
				wall(0,
					0,
					0,
					6),
				
				wall(0,
					6,
					5,
					0),
				
				wall(5,
					0,
					0,
					6),
				
				wall(2, 0, 0, 2),
				wall(4, 1, 0, 1),
				wall(3, 1, 1, 0),
				wall(1, 1, 0, 1),
				wall(1, 2, 1, 0),
				//wall(3, 2, 1, 0),
				wall(4, 2, 1, 0),
				wall(1, 3, 2, 0),
				wall(0, 4, 1, 0),
				
				wall(2, 3, 0, 1),
				wall(2, 4, 2, 0),
				
				wall(1, 4, 0, 1),
				wall(2, 5, 2, 0),
				
				wall(4, 3, 0, 1),
				
				wall(3, 1, 0, 2),
				
				wall(3, 4, 0, 1),
			];
			
			break;
		}
		
		case "big middle 1":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 3 * kScale;
			startingLine.y = referenceOrigin.y + 7 * kScale;
			
			goal.x = referenceOrigin.x + 4 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					8,
					0),
				
				wall(8,
					0,
					0,
					8),
				
				wall(1, 1, 6, 0),
				wall(1, 1, 0, 5),
				wall(7, 1, 0, 6),
				
				wall(2, 2, 1, 0),
				wall(2, 2, 0, 1),
				
				wall(5, 3, 2, 0),
				wall(5, 3, 0, 3),
				wall(5, 8, 1, 0),
				wall(6, 4, 0, 1),
				
				wall(5, 6, 1, 0),
				
				wall(0, 7, 3, 0),
				wall(2, 4, 0, 3),
				wall(3, 4, 0, 3),
				
				wall(4, 7, 3, 0),
				
				wall(6, 0, 0, 1),
				
				wall(4, 1, 0, 1),
				wall(6, 2, 1, 0)
			];
			
			break;
		}
		case "long to corner":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.5 * kScale;
			
			startingLine.x = referenceOrigin.x + 3 * kScale;
			startingLine.y = referenceOrigin.y + 4 * kScale;
			
			goal.x = referenceOrigin.x + 7 * kScale;
			goal.y = referenceOrigin.y + 0 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 8; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					8),
				
				wall(0,
					8,
					8,
					0),
				
				wall(8,
					0,
					0,
					8),
				
				wall(1, 1, 6, 0),
				wall(1, 1, 0, 5),
				wall(7, 1, 0, 6),
				
				wall(2, 2, 1, 0),
				wall(2, 2, 0, 1),
				
				wall(4, 2, 2, 0),
				wall(4, 2, 0, 2),
				wall(5, 3, 2, 0),
				wall(5, 3, 0, 1),
				
				wall(5, 5, 0, 1),
				wall(4, 6, 0, 2),
				
				wall(3, 5, 2, 0),
				
				wall(5, 8, 1, 0),
				wall(6, 4, 0, 1),
				
				wall(5, 6, 1, 0),
				
				wall(0, 7, 3, 0),
				wall(2, 4, 0, 3),
				wall(3, 4, 0, 3),
				
				wall(4, 7, 3, 0),
			];
			
			break;
		}
		case "fingers":
		{
			referenceOrigin.x = game.center.x - 4 * kScale;
			referenceOrigin.y = 1.5 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 6 * kScale;
			
			goal.x = referenceOrigin.x;
			goal.y = referenceOrigin.y;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 7; i++)
			{
				for(let j = 0; j < 8; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					8,
					0),
				
				wall(0,
					0,
					0,
					7),
				
				wall(8,
					0,
					0,
					7),
				
				wall(0,
					7,
					8,
					0),
				
				wall(1,
					0,
					0,
					3),
				
				wall(1,
					4,
					0,
					1),
				
				wall(1,
					2,
					1,
					0),
				
				wall(2,
					1,
					0,
					1),
				
				wall(2,
					1,
					4,
					0),
				
				wall(1,
					2,
					1,
					0),
				
				wall(1,
					6,
					6,
					0),
				
				wall(0,
					5,
					2,
					0),
				
				wall(6,
					2,
					1,
					0),
				
				wall(7,
					2,
					0,
					3),
				
				wall(6,
					1,
					0,
					4),
				
				wall(5,
					2,
					0,
					4),
				
				wall(4,
					2,
					0,
					3),
				
				wall(3,
					2,
					0,
					3),
				
				wall(2,
					3,
					0,
					2),
				
				wall(2,
					3,
					1,
					0),
				
				wall(3,
					2,
					2,
					0),
				
				wall(7,
					0,
					0,
					1)
			];
			
			break;
		}
		case "too tall deprecated":
		{
			referenceOrigin.x = game.center.x - 3 * kScale;
			referenceOrigin.y = .25 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 10; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					6,
					0),
				wall(0,
					0,
					0,
					10),
				wall(6,
					0,
					0,
					10),
				wall(0,
					10,
					6,
					0),
				wall(0,
					1,
					1,
					0),
				
				wall(1,
					1,
					0,
					3),
				
				wall(1,
					5,
					0,
					1),
				
				wall(1,
					6,
					2,
					0),
				
				wall(2,
					5,
					1,
					0),
				
				wall(2,
					0,
					0,
					5),
				
				wall(3,
					1,
					0,
					1),
				
				wall(2,
					2,
					2,
					0),
				
				wall(4,
					2,
					0,
					1),
				
				wall(3,
					3,
					2,
					0),
				
				wall(4,
					1,
					1,
					0),
				
				wall(5,
					1,
					0,
					1),
				
				wall(5,
					2,
					1,
					0),
				
				wall(5,
					3,
					0,
					4),
				
				wall(5,
					8,
					0,
					1),
				
				wall(1,
					9,
					4,
					0),
				
				wall(0,
					8,
					1,
					0),
				
				wall(3,
					4,
					1,
					0),
				
				wall(4,
					4,
					0,
					2),
				
				wall(4,
					7,
					0,
					1),
				
				wall(1,
					7,
					1,
					0),
				
				wall(3,
					7,
					1,
					0),
				
				wall(2,
					7,
					0,
					1),
				
				wall(2,
					8,
					1,
					0)
			];
			
			break;
		}
		case "too tall":
		{
			referenceOrigin.x = game.center.x - 3 * kScale;
			referenceOrigin.y = .25 * kScale;
			
			startingLine.x = referenceOrigin.x;
			startingLine.y = referenceOrigin.y + 1 * kScale;
			
			goal.x = referenceOrigin.x + 5 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMazeDots = [];
			
			for(let i = 0; i < 9; i++)
			{
				for(let j = 0; j < 6; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			thisMaze = [
				wall(0,
					0,
					6,
					0),
				wall(0,
					0,
					0,
					9),
				wall(6,
					0,
					0,
					9),
				wall(0,
					9,
					6,
					0),
				wall(0,
					1,
					1,
					0),
				
				wall(1,
					1,
					0,
					3),
				
				wall(1,
					5,
					0,
					1),
				
				wall(1,
					6,
					2,
					0),
				
				wall(2,
					5,
					1,
					0),
				
				wall(2,
					0,
					0,
					5),
				
				wall(3,
					1,
					0,
					1),
				
				wall(2,
					2,
					2,
					0),
				
				wall(4,
					2,
					0,
					1),
				
				wall(3,
					3,
					2,
					0),
				
				wall(4,
					1,
					1,
					0),
				
				wall(5,
					1,
					0,
					1),
				
				wall(5,
					2,
					1,
					0),
				
				wall(5,
					3,
					0,
					4),
				
				wall(5,
					8,
					0,
					1),
				
				wall(0,
					8,
					1,
					0),
				
				wall(3,
					4,
					1,
					0),
				
				wall(4,
					4,
					0,
					2),
				
				wall(4,
					7,
					0,
					1),
				
				wall(1,
					7,
					1,
					0),
				
				wall(3,
					7,
					1,
					0),
				
				wall(2,
					7,
					0,
					1),
				
				wall(2,
					8,
					1,
					0)
			];
			
			break;
		}
		case "combo 1":
		{
			referenceOrigin.x = game.center.x - .5 * 5 * kScale;
			referenceOrigin.y = (.5 * 288) - .5 * 5 * kScale;
			
			startingLine.x = referenceOrigin.x + 1 * kScale;
			startingLine.y = referenceOrigin.y + 3 * kScale;
			
			goal.x = referenceOrigin.x + 4 * kScale;
			goal.y = referenceOrigin.y + 1 * kScale;
			
			thisMaze = [
				wall(0, 0, 5, 0),
				wall(0, 0, 0, 5),
				wall(5, 0, 0, 5),
				wall(0, 5, 5, 0),
				wall(1, 4, 1, 0),
				wall(1, 2, 1, 0),
				wall(2, 2, 1, 0),
				wall(4, 1, 1, 0),
				wall(4, 4, 1, 0),
				wall(1, 0, 0, 1),
				wall(3, 0, 0, 1),
				wall(4, 1, 0, 1),
				wall(4, 2, 0, 1),
				wall(3, 4, 0, 1),
				wall(3, 3, 0, 1),
				wall(3, 2, 0, 1),
				wall(1, 2, 0, 1),
				wall(1, 3, 0, 1),
				wall(2, 3, 0, 1),
				wall(2, 1, 0, 1),
			];

			for(let i = 0; i < 5; i++)
			{
				for(let j = 0; j < 5; j++)
				{
					thisMazeDots.push(
						dot(j,
						i)
					);
				}
			}
			
			break;
		}
		default:
		{
			if(!gameWon)
			{
				gameWon = true;
				document.body.classList.add("game-won");
				
				game.alert(`<b>You win!</b>
					<br>
					<br>
					Great
					job moving the robotic
					tank through all
					the mazes. Maybe you
					will be a programmer???`);
			}
			
			let fullWidthSquares = Math.ceil( game.width / kScale );
			
			let fullHeightSquares = Math.ceil( game.width / kScale );
			
			referenceOrigin.x = game.center.x - .5 * fullWidthSquares * kScale;
			referenceOrigin.y = 0;
			
			startingLine.x = referenceOrigin.x + CMRandom.range(0, fullWidthSquares) * kScale;
			startingLine.y = referenceOrigin.y + CMRandom.range(0, fullWidthSquares) * kScale;
			
			do
			{
				goal.x = referenceOrigin.x + CMRandom.range(0, fullWidthSquares) * kScale;
				goal.y = referenceOrigin.y + CMRandom.range(0, fullWidthSquares) * kScale;
			}
			while(startingLine.x === goal.x || startingLine.y === goal.y)
			
			thisMazeDots = [];
			
			// Note: start/goal are kept in square,
			// but you CAN go all over the screen
			thisMaze = [
				wall(0, 0, fullWidthSquares, 0),
				wall(0, 0, 0, fullHeightSquares),
				wall(0, fullHeightSquares, fullWidthSquares, 0),
				wall(fullWidthSquares, 0, 0, fullHeightSquares),
			];
			
			break;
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
}