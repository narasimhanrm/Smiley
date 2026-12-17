const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

ctx.beginPath();
ctx.arc(170, 155, 95, 0, Math.PI * 2);
ctx.fillStyle = "dodgerblue";
ctx.fill();
ctx.strokeStyle = "navy";
ctx.lineWidth = 4;
ctx.stroke();

ctx.beginPath();
ctx.arc(135, 125, 10, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

ctx.beginPath();
ctx.arc(205, 125, 10, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(170, 155, 5, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(170, 165, 48, 0.15 * Math.PI, 0.85 * Math.PI);
ctx.strokeStyle = "white";
ctx.lineWidth = 5;
ctx.stroke();

ctx.font = "18px Arial";
ctx.fillStyle = "dodgerblue";
ctx.textAlign = "center";
ctx.fillText("NARASIMHAN RM - (26019371)", 170, 395);
