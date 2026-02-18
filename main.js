let startGameButton = document.querySelector(".control-buttons span");
let Name = document.querySelector(".name span");
let blockontainer = document.querySelector(".memory-game-block"); // get array of blocks

startGameButton.onclick = function () {
    let yourName = prompt("Enter your Name");
    // console.log(yourName) ;

    if (yourName == null || yourName == "") {
        Name.innerHTML = 'Unknown';
    }
    else {
        Name.innerHTML = yourName;
    }
    document.querySelector(".control-buttons").remove();

}

// add the duration of the game
let duration = 1000;
// shuffle the blocks



let blocks = Array.from(blockontainer.children); // create range of keys
//  console.log(blocks) ; // test 
// make range key 
// use {array(no of block).keys()} to create range of keys and use ... (spread operator) to convert it to array
let orderRange = [...Array(blocks.length).keys()];
// other way to make order range 
// let orderRange = Array.from(Array(blocks.length).keys()) ; // same result 
// console.log(orderRange) ; // test 

// add css order property to blocks 
// add style = order to each block
// test lest array of blocks
//  let testorderRange = [11,9,5,8,3,6,2,4,7,4,1,0 ] ;  // use this array to test the order of blocks after shuffle
// console.log(orderRange) ; // test the order range before shuffle
orderRange = shuffle(orderRange); // shuffle the order range before assign it to blocks
// console.log(orderRange) ; // test the order range after shuffle
blocks.forEach((block, index) => {
    // block.style.order = testorderRange[index] ; 
    block.style.order = orderRange[index];
    //  console.log(block) ; // test
    // add click event to block
    block.addEventListener("click", function () {
        // console.log(block); // test the click event
        flipBlock(block);
    });
});


// add no clicking class to the blocks container
function stopClicking() {
 blockontainer.classList.add("no-clicking");
   // set timeout to remove the no clicking class after the duration of the game
         setTimeout(() => {
            blockontainer.classList.remove("no-clicking"); // remove the no clicking class after the duration of the game
        }, duration); 
}
// shuffle the blocks
function shuffle(array) {
    let current = array.length,
        temp,
        random;
    while (current > 0) {
        random = Math.floor(Math.random() * current); // get random number where current  to prevent the random number to be more than the length of the array
        current--; // decrease the current by 1
        // swap the elements
        // [1] store the current element in temp variable
        temp = array[current];
        // [2] assign the random element to the current element
        array[current] = array[random];
        // [3] assign the temp variable to the random element
        array[random] = temp;
        // console.log(array) ; // test the shuffle function
    }
    return array; // return the shuffled array
}

//  add flip block function
function flipBlock(selectedBlock) {
    selectedBlock.classList.add("is-flibbed");
    // console.log(selectedBlock) ; // test the flip block function
    let allFlibedBlocks = blocks.filter(f_block => f_block.classList.contains("is-flibbed"));
    // console.log(allFlibedBlocks) ; // test the all flibed blocks
    if (allFlibedBlocks.length === 2) {
        // console.log("two blocks are flibed") ; // test the condition of two blocks are flibed
        // stop clicking function to prevent the user from clicking on more than two blocks
        // match function  to check if the two blocks are matched or not

        stopClicking(); // stop clicking on the blocks container

        matchBlocks(allFlibedBlocks[0], allFlibedBlocks[1]); // pass the two flibed blocks to the match function
      

    }
}


// add match function
function matchBlocks(firstBlock, secondBlock) {
    // get span tries element to increase it by 1 if the blocks are not matched
     let triesElement = document.querySelector(".Tries span");
     // incase of data-phtot is the same for both blocks (data-phtot is the attribute that we added to the blocks to identify them) they are matched
     
    if (firstBlock.dataset.phtot === secondBlock.dataset.phtot) {
        // if they are matched, remove the is-flipped class from both blocks
        firstBlock.classList.remove("is-flibbed");
        secondBlock.classList.remove("is-flibbed");
        // add matched class to both blocks
        firstBlock.classList.add("matched");
        secondBlock.classList.add("matched");
        // play success audio
        document.getElementById("success-audio").play();
    }
    else {
        // if they are not matched, increase the tries by 1
        // console.log(triesElement)
        triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;
        // console.log(triesElement) ; // test the tries element
        // remove the is-flipped class from both blocks after the duration of the game
        // but we should use set timeout to remove the is-flipped class after the duration of the game to give the user time to see the blocks before they are flipped back
        setTimeout(() => {
            
            
            firstBlock.classList.remove("is-flibbed");
            secondBlock.classList.remove("is-flibbed");
        }, duration); // to wait 1000 milliseconds before removing the is-flipped class from both blocks
        // firstBlock.classList.remove("is-flibbed");
        // secondBlock.classList.remove("is-flibbed");
        // play failure audio
        document.getElementById("fail-audio").play();


    }
}



