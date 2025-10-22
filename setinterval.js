




setInterval(() => {
  console.log("Hello");
}, 1000);








let count = 0;

const timer = setInterval(() => {
  count++;
  console.log("Count:", count);

  if (count === 5) {
    clearInterval(timer); 
    console.log("Timer");
  }
}, 1000);







function showTime() {
  const now = new Date();
  console.log(now.toLocaleTimeString());
}

setInterval(showTime, 1000);
