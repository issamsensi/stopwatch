let ms = 0;
let s = 0;
let m = 0;

function timer(){
    if(ms <= 99){
        ms += 1;
    }else{
        ms = 0;
        if(s <= 59){
            s += 1;
        }else{
            m +=1
        }
    }
    document.getElementById("clock").innerText = `${m.toString().padStart(2,0)}:${s.toString().padStart(2,0)}.${ms.toString().padStart(2,0)}`;
}


let start = document.getElementById("start");
let stop = document.getElementById("stop");
let restart = document.getElementById("restart");
let isStoped = false;
let interval;
start.addEventListener('click', () => {
    interval = setInterval(timer, 10);
    start.style.display = "none";
    stop.style.display = "inline";
    restart.style.display = "inline";
})
restart.addEventListener('click', () => {
    clearInterval(interval)
    start.style.display = "inline";
    stop.style.display = "none";
    restart.style.display = "none"; 
    stop.innerText = "STOP";
    isStoped = false; 
    m = 0;
    s = 0;
    ms = 0;
    document.getElementById("clock").innerText = `${m.toString().padStart(2,0)}:${s.toString().padStart(2,0)}.${ms.toString().padStart(2,0)}`;
})
stop.addEventListener('click', () => {
    if(isStoped){
        interval = setInterval(timer, 10);
        stop.innerText = "STOP";
        isStoped = false;
    }else{
        clearInterval(interval);
        stop.innerText = "RESUME";
        isStoped = true;
    }
    
})