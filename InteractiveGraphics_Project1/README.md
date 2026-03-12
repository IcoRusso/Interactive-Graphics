# 2D UAV Transformation Simulation

This repository contains a lightweight 2D interactive graphics project demonstrating the application of affine transformations and matrix multiplication in JavaScript. 

The project simulates a 2D Unmanned Aerial Vehicle (UAV) and its propellers. By implementing custom mathematical functions for 2D transformations, the UAV correctly scales, rotates, and translates in the environment, while its propellers maintain correct hierarchical transformations relative to the drone's main body.

## 🎯 Project Goals & Concepts
This project was developed to practice and demonstrate fundamental Computer Graphics concepts:
* **2D Affine Transformations:** Implementing translation, rotation, and scaling using 3x3 matrices.
* **Matrix Multiplication:** Combining multiple transformations into a single matrix.
* **Column-Major Matrix Order:** Handling 1D arrays to represent 2D matrices, a standard approach in graphics APIs like WebGL and OpenGL.
* **Hierarchical Transformations:** Applying local transformations (propellers) relative to a parent object's coordinate space (the UAV body).

## 🚀 How to Run
Since this is a vanilla HTML/JS project, no build tools are required.
1. Clone this repository to your local machine.
2. Open `project1.html` in any modern web browser.
3. Move your mouse over the screen to interact with the UAV simulation. 

*(Optional: You can use an extension like VS Code Live Server for a better development experience).*

## 🎥 Demo
You can see what the expected behavior of the simulation looks like in this [YouTube Video](https://youtu.be/BfDitONNAqw).

## ⚖️ Credits & Copyright
This project is based on an assignment from the "Introduction to Computer Graphics" course by Prof. Cem Yuksel. 

* **Base Code & HTML/CSS/JS Structure:** Authored by Prof. Cem Yuksel.
* **Mathematical Implementation (`project1.js`):** Completed by Federico Russo [ me ].
* **Assets:**
  * `ground.jpg`: Image by Giles Hodges.
  * `uav.png`, `propeller.png`, `shadow.png`: Provided as part of the original course materials.