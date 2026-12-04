 let score = JSON.parse(localStorage.getItem
    ('score')) ||{
        wins: 0,
        losses: 0,
        ties: 0
    };
    updateScoreElement();

    
    
/*
    if(!score){ 
        score = {
            wins: 0,
            losses: 0,
            ties: 0
        };
    }
*/
    function playGame(playerMove){
        const ComputerMove = pickComputerMove();

        let result = '';
        if(playerMove === 'scissors' ){
            if(ComputerMove === 'rock'){
            result='you lose';
            }
            else if (ComputerMove === 'paper'){
                result='you win';
            }
            else if(ComputerMove === 'scissors'){
                result='tie';
            }  

    }   
    else if(playerMove ==='paper'){
            if (ComputerMove === 'rock'){  
                result='you win';
            }else if (ComputerMove === 'paper'){
                result='tie';
            }else if(ComputerMove === 'scissors'){
                result='you lose';
            }  
                
      }

      else if (playerMove === 'rock'){
        if(ComputerMove === 'rock'){
            result='tie';
        }
        else if (ComputerMove === 'paper'){
            result = 'you lose';
        }
        else if(ComputerMove === 'scissors'){
            result = 'you win';
        }
        }
        if (result === 'you win'){
            score.wins += 1;
        }
        else if (result === 'you lose'){
            score.losses += 1;
        }
        else if (result === 'tie'){
            score.ties += 1;
        }

        localStorage.setItem('score', JSON.stringify
        (score));


       updateScoreElement();

       document.querySelector('.js-result').
       innerHTML = result;

       document.querySelector('.js-moves').innerHTML 
       = `You
    <img src="images/${playerMove}-emoji.png" class="move-icon">
    <img src="images/${ComputerMove}-emoji.png"
    class="move-icon">
    Computer`;

       }
     
    function updateScoreElement(){
      document.querySelector('.js-score')
    .innerHTML = ` Wins: ${score.wins}, losses: ${score.losses},tie: ${score.ties}`;
    
    }

   
    function pickComputerMove(){
        const randomNumber = Math.random();

        let ComputerMove= '';
        if (randomNumber>=0 && randomNumber<1/3){
            ComputerMove='rock';
        }
        else if( randomNumber >=1/3 && randomNumber<2/3){
            ComputerMove='paper';
        }
        else if(randomNumber>=2/3 &&
            randomNumber<1){
            ComputerMove='scissors';   
        } 
        return ComputerMove;
}
