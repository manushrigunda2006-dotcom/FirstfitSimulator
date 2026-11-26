function firstFit() {

    let blockInput = document.getElementById("blocks").value;
    let processInput = document.getElementById("processes").value;

    if (blockInput.trim() === "" || processInput.trim() === "") {
        alert("Please enter memory blocks and process sizes!");
        return;
    }

    let blocks = blockInput.split(",").map(Number);
    let processes = processInput.split(",").map(Number);

    if (
        blocks.some(n => !Number.isInteger(n) || n <= 0) ||
        processes.some(n => !Number.isInteger(n) || n <= 0)
    ) {
        alert("Enter valid positive whole numbers separated by commas.");
        return;
    }

    let originalBlocks = [...blocks];

    let allocation = new Array(processes.length).fill(-1);

    let resultHTML = "";

    // First Fit Algorithm
    for (let i = 0; i < processes.length; i++) {

        for (let j = 0; j < blocks.length; j++) {

            // Check whether the process fits in this block
            if (blocks[j] >= processes[i]) {

                // Allocate process to the first suitable block
                allocation[i] = j;

                // Reduce the available memory
                blocks[j] = blocks[j] - processes[i];

                break;
            }
        }
    }

    // Display allocation results
    for (let i = 0; i < processes.length; i++) {

        if (allocation[i] !== -1) {

            resultHTML += `
                <tr>
                    <td>P${i + 1}</td>
                    <td>${processes[i]} KB</td>
                    <td>Block ${allocation[i] + 1}</td>
                    <td class="success">Allocated</td>
                </tr>
            `;

        } else {

            resultHTML += `
                <tr>
                    <td>P${i + 1}</td>
                    <td>${processes[i]} KB</td>
                    <td>Not Available</td>
                    <td class="failure">Not Allocated</td>
                </tr>
            `;
        }
    }

    document.getElementById("result").innerHTML = resultHTML;

    // Display memory visualization
    let memoryHTML = "";

    for (let i = 0; i < originalBlocks.length; i++) {

        let usedMemory = originalBlocks[i] - blocks[i];

        let usedPercentage =
            (usedMemory / originalBlocks[i]) * 100;

        let freePercentage = 100 - usedPercentage;

        memoryHTML += `
            <div class="memory-block">

                <strong>Memory Block ${i + 1}</strong>
                <p>Total Size: ${originalBlocks[i]} KB</p>
                <p>Allocated: ${usedMemory} KB</p>
                <p>Free Memory: ${blocks[i]} KB</p>

                <div class="memory-bar">

                    <div class="allocated"
                         style="width:${usedPercentage}%">
                        ${usedMemory > 0 ? usedMemory + " KB" : ""}
                    </div>

                    <div class="free"
                         style="width:${freePercentage}%">
                        ${blocks[i] > 0 ? blocks[i] + " KB" : ""}
                    </div>

                </div>

            </div>
        `;
    }

    document.getElementById("memory").innerHTML = memoryHTML;

    // Calculate statistics
    let totalMemory = originalBlocks.reduce((a, b) => a + b, 0);

    let freeMemory = blocks.reduce((a, b) => a + b, 0);

    let allocatedMemory = totalMemory - freeMemory;

    let allocatedProcesses =
        allocation.filter(block => block !== -1).length;

    document.getElementById("statistics").innerHTML = `
        <p><strong>Total Memory:</strong> ${totalMemory} KB</p>
        <p><strong>Allocated Memory:</strong> ${allocatedMemory} KB</p>
        <p><strong>Free Memory:</strong> ${freeMemory} KB</p>
        <p><strong>Processes Allocated:</strong>
        ${allocatedProcesses} / ${processes.length}</p>
    `;
}

function resetSimulation() {

    document.getElementById("blocks").value = "";
    document.getElementById("processes").value = "";

    document.getElementById("memory").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("statistics").innerHTML = "";

}