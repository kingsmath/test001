// script.js - 묵(rock), 빠(paper), 찌(scissors)

// 내부 순서는 [묵, 빠, 찌] -> [rock, paper, scissors]
const choices = ['묵','빠','찌'];
const emojis = {'묵':'✊','빠':'✋','찌':'✌️'};
const nameToIndex = {'묵':0,'빠':1,'찌':2};

const buttons = document.querySelectorAll('.choice');
const computerEl = document.getElementById('computer');
const outcomeEl = document.getElementById('outcome');
const resetBtn = document.getElementById('reset');

function play(playerName){
  const playerIndex = nameToIndex[playerName];
  const compIndex = Math.floor(Math.random()*3);
  const compName = choices[compIndex];

  computerEl.textContent = `컴퓨터: ${emojis[compName]} ${compName}`;

  // 판정: (player - comp + 3) % 3 -> 0:비김, 1:플레이어 승, 2:플레이어 패
  const diff = (playerIndex - compIndex + 3) % 3;
  if(diff === 0){
    outcomeEl.textContent = '결과: 비겼습니다.';
    outcomeEl.style.color = 'orange';
  } else if(diff === 1){
    outcomeEl.textContent = '결과: 이겼습니다!';
    outcomeEl.style.color = '#22c55e';
  } else {
    outcomeEl.textContent = '결과: 졌습니다.';
    outcomeEl.style.color = '#ef4444';
  }
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const choice = btn.dataset.choice;
    play(choice);
  });
  // 터치 최적화: 터치시 클릭과 동일하게 동작
  btn.addEventListener('touchstart', (e)=>{
    e.preventDefault();
    btn.classList.add('active');
  }, {passive:false});
  btn.addEventListener('touchend', (e)=>{
    e.preventDefault();
    btn.classList.remove('active');
    const choice = btn.dataset.choice;
    play(choice);
  });
});

resetBtn.addEventListener('click', ()=>{
  computerEl.textContent = '컴퓨터: —';
  outcomeEl.textContent = '결과: —';
  outcomeEl.style.color = '';
});
