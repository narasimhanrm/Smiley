# Ex07 Smiley Drawing using HTML5 Canvas

## Date: 16-12-2026

## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
smiley.html

<html>
<head>
    <title>SMILEY</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h2>SMILEY</h2>
    <canvas id="myCanvas" width="340" height="470"></canvas>
    <script src="script.js"></script>
</body>
</html>


style.css

body {
    height: 100vh;
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: #0f172a;
}

h2 {
    color: dodgerblue;
}

canvas {
    background: white;
    border: 3px solid dodgerblue;
    border-radius: 10px;
}


script.js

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

```

## OUTPUT

![alt text](<Screenshot (48).png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
