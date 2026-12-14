async function getName() {
    return "Ari";
}

async function showName() {
    const nameElement = document.querySelector("#name");

    nameElement.textContent = "Loading...";

    try {
        const name = await getName();

        nameElement.textContent = name;
    } 
    catch (error) {
        nameElement.textContent = "Error loading name";
    } 
    finally {
        console.log("Finished loading name");
    }
}

showName();