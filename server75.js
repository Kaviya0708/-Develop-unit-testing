// Function to Test
function add(a, b) {
    return a + b;
}

// Simple Unit Test Function
function testAdd() {

    let passed = 0;
    let failed = 0;

    // Test Case 1
    if (add(2, 3) === 5) {
        passed++;
    } else {
        failed++;
    }

    // Test Case 2
    if (add(10, 20) === 30) {
        passed++;
    } else {
        failed++;
    }

    // Test Case 3
    if (add(-5, 5) === 0) {
        passed++;
    } else {
        failed++;
    }

    return {
        passed,
        failed
    };
}

function runTests() {

    const result = testAdd();

    document.getElementById("result").innerHTML = `
        <h3>Test Results</h3>
        <p>Passed: ${result.passed}</p>
        <p>Failed: ${result.failed}</p>
    `;
}