# First Fit Memory Allocation Simulator

A web-based simulation of the **First Fit Memory Allocation Algorithm** developed using HTML, CSS, and JavaScript. This project demonstrates how an operating system allocates memory blocks to processes using the First Fit memory management technique.

## 📌 Project Overview

First Fit is a contiguous memory allocation technique in which the operating system searches for the first available memory block that is large enough to accommodate a process.

This simulator provides a visual and interactive way to understand how memory allocation works and how free memory blocks are managed.

## ✨ Features

- **Interactive Memory Allocation:** Allocate memory to processes using the First Fit algorithm.
- **Memory Visualization:** View memory blocks and their allocation status.
- **Process Management:** Enter process sizes and memory block sizes.
- **Allocation Status:** Identify successfully allocated and unallocated processes.
- **Memory Utilization:** Understand how available memory is utilized.
- **Simple User Interface:** Easy-to-use interface for learning and experimentation.

## 🛠️ Technologies Used

- **HTML5** – Structure of the website.
- **CSS3** – Styling and user interface design.
- **JavaScript** – Implementation of the First Fit algorithm and interactive functionality.

## ⚙️ How First Fit Works

1. The system maintains a list of available memory blocks.
2. A process requests a specific amount of memory.
3. The algorithm starts searching from the beginning of the memory block list.
4. It selects the first block that is large enough for the process.
5. Memory is allocated to the process.
6. The remaining memory in that block is updated.
7. If no suitable block is found, the process remains unallocated.

## 🚀 How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/manushrigunda2006-dotcom/first-fit-simulator.git
   ```

2. Open the project folder.

3. Locate the `index.html` file.

4. Open `index.html` in any modern web browser.

5. Start entering memory block sizes and process sizes to test the algorithm.

## 📂 Project Structure

```text
first-fit-simulator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🎯 Learning Objectives

- Understand contiguous memory allocation.
- Learn how the First Fit memory allocation algorithm works.
- Understand the relationship between processes and memory blocks.
- Explore memory fragmentation and memory utilization.
- Apply Operating System concepts through practical implementation.

## 📚 Subject

**Operating Systems (OS)**

**Topic:** Memory Management – First Fit Allocation Algorithm

## 👩‍💻 Developed By

Created as an academic project to demonstrate the working of the First Fit Memory Allocation Algorithm using web technologies.
