async function displayMessage() {
    console.log("Message 1");
    await new Promise(resolve => setTimeout(resolve, 5000));
    console.log("Message 2");
}

console.log("app started......");
displayMessage();
console.log("app ended....");