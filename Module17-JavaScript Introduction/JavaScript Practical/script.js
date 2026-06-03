document.getElementById("btn").addEventListener("click", function () {
  alert("Button clicked!");
});

setTimeout(function () {
  document.body.style.backgroundColor = "lightblue";
}, 5000);
setInterval(function () {
  let now = new Date();

  document.getElementById("clock").innerHTML = now.toLocaleTimeString();
}, 1000);
