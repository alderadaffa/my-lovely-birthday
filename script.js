const terminalLines = [
  "loading birthday package...",
  "checking happiness modules... OK",
  "compiling hugs, kisses & warm wishes...",
  "deployment target: XELA",
  "status: deeply loved by Dera ♥"
];
const output = document.getElementById("terminalOutput");
let lineIndex = 0;
function typeTerminal(){
  if(lineIndex >= terminalLines.length) return;
  output.textContent += (lineIndex ? "\n" : "") + terminalLines[lineIndex];
  lineIndex++;
  setTimeout(typeTerminal, 650);
}
setTimeout(typeTerminal, 500);
const letterButton=document.getElementById("openLetter");
const letterReveal=document.getElementById("letterReveal");
letterButton.addEventListener("click",()=>{const opening=letterReveal.hidden;letterReveal.hidden=!opening;letterButton.innerHTML=opening?"close the letter <span>♡</span>":"unseal the letter <span>♡</span>";});

const music=document.getElementById("birthdayMusic"),musicToggle=document.getElementById("musicToggle"),musicLabel=document.getElementById("musicLabel");
musicToggle.addEventListener("click",async()=>{if(music.paused){try{await music.play();musicToggle.classList.add("playing");musicLabel.textContent="music on";}catch(e){musicLabel.textContent="add your song";alert("Add your MP3 file at assets/our-song.mp3, then try again.");}}else{music.pause();musicToggle.classList.remove("playing");musicLabel.textContent="music off";}});

function launchConfetti(){const colors=["#e99ab4","#f4c56d","#b7a0d5","#a9cdb5","#fff0f4"];for(let i=0;i<95;i++){const piece=document.createElement("i");piece.className="confetti";piece.style.left=Math.random()*100+"vw";piece.style.background=colors[Math.floor(Math.random()*colors.length)];piece.style.animationDelay=Math.random()*1.2+"s";piece.style.animationDuration=2.4+Math.random()*2+"s";piece.style.transform=`rotate(${Math.random()*360}deg)`;document.body.appendChild(piece);setTimeout(()=>piece.remove(),5000);}}
let wished=false;
document.getElementById("wishButton").addEventListener("click",()=>{const flame=document.getElementById("flame"),message=document.getElementById("wishMessage");if(!wished){flame.style.display="none";message.textContent="Wish made. May this year be gentle and beautiful to you. ♥";document.getElementById("wishButton").innerHTML="celebrate again <span>✦</span>";launchConfetti();wished=true;}else{flame.style.display="block";message.textContent="Make another wish, my Xela.";wished=false;}});

document.getElementById("secretForm").addEventListener("submit",event=>{event.preventDefault();const input=document.getElementById("secretInput"),feedback=document.getElementById("secretFeedback"),secret=document.getElementById("secretMessage");const correctCode="11062912";if(input.value.trim()===correctCode){secret.hidden=false;feedback.textContent="ACCESS GRANTED ♥";input.value="";}else{feedback.textContent="ACCESS DENIED — try another little clue.";secret.hidden=true;}});
